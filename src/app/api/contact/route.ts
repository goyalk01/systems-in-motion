import { Resend } from "resend";
import { profile } from "@/content/profile";

/**
 * POST /api/contact — delivers a portfolio enquiry through Resend.
 *
 * Spam protection is layered and best-effort on serverless:
 *  - hidden honeypot + minimum fill time (silently accepted, never sent)
 *  - bounded in-memory per-IP rate limit (per warm instance)
 *  - strict server-side validation and body-size limit
 *
 * The Resend API key stays server-side only. When delivery is not configured
 * or fails, the route returns a clear error so the client can offer the public
 * email address and a copyable draft instead.
 */

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const MIN_FILL_MS = 750;
const MAX_BODY_BYTES = 16 * 1024;

const DEFAULT_TO = profile.email;
const DEFAULT_FROM = "Portfolio Contact <onboarding@resend.dev>";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface RateBucket {
  count: number;
  resetAt: number;
}

const globalForRateLimit = globalThis as typeof globalThis & {
  __contactRateBuckets?: Map<string, RateBucket>;
};
const rateBuckets =
  globalForRateLimit.__contactRateBuckets ??
  (globalForRateLimit.__contactRateBuckets = new Map<string, RateBucket>());

function json(
  body: unknown,
  status = 200,
  headers?: Record<string, string>,
): Response {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", ...headers },
  });
}

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(key: string): { allowed: boolean; retryAfter: number } {
  const now = Date.now();

  // Keep the map bounded on long-lived instances.
  if (rateBuckets.size > 4000) {
    for (const [bucketKey, bucket] of rateBuckets) {
      if (bucket.resetAt <= now) rateBuckets.delete(bucketKey);
    }
    if (rateBuckets.size > 4000) rateBuckets.clear();
  }

  const existing = rateBuckets.get(key);
  if (!existing || existing.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return { allowed: true, retryAfter: 0 };
  }

  existing.count += 1;
  if (existing.count > RATE_MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfter: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }
  return { allowed: true, retryAfter: 0 };
}

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request): Promise<Response> {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return json(
      {
        ok: false,
        error: "unsupported_media_type",
        message: "Send the form as JSON.",
      },
      415,
    );
  }

  const limit = checkRateLimit(clientKey(request));
  if (!limit.allowed) {
    return json(
      {
        ok: false,
        error: "rate_limited",
        message:
          "Too many messages in a short time. Please wait a few minutes or email me directly.",
      },
      429,
      { "Retry-After": String(limit.retryAfter) },
    );
  }

  const raw = await request.text();
  if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) {
    return json(
      {
        ok: false,
        error: "payload_too_large",
        message: "That message is too long to send. Please shorten it.",
      },
      413,
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return json(
      { ok: false, error: "invalid_json", message: "The request could not be read." },
      400,
    );
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return json(
      { ok: false, error: "invalid_body", message: "The request could not be read." },
      400,
    );
  }

  const data = parsed as Record<string, unknown>;

  // Honeypot: real visitors never fill this off-screen field.
  if (asString(data.website).length > 0) {
    return json({ ok: true }, 200);
  }

  // Bots submit almost immediately after the form mounts.
  const startedAt = Number(data.startedAt);
  if (Number.isFinite(startedAt) && startedAt > 0) {
    const elapsed = Date.now() - startedAt;
    if (elapsed >= 0 && elapsed < MIN_FILL_MS) {
      return json({ ok: true }, 200);
    }
  }

  const name = asString(data.name);
  const email = asString(data.email);
  const subject = asString(data.subject);
  const message = asString(data.message);

  const fields: Record<string, string> = {};
  if (!name) fields.name = "Please add your name.";
  else if (name.length > 100) fields.name = "Keep your name under 100 characters.";

  if (!email) fields.email = "Please add an email address so I can reply.";
  else if (email.length > 254 || !EMAIL_PATTERN.test(email))
    fields.email = "That email address doesn’t look complete — check for typos.";

  if (!subject) fields.subject = "Please add a short subject.";
  else if (subject.length > 150)
    fields.subject = "Keep the subject under 150 characters.";
  else if (/[\r\n]/.test(subject))
    fields.subject = "The subject must be a single line.";

  if (!message) fields.message = "Please write a message.";
  else if (message.length < 10)
    fields.message = "Tell me a little more (at least 10 characters).";
  else if (message.length > 5000)
    fields.message = "Keep the message under 5,000 characters.";

  if (Object.keys(fields).length > 0) {
    return json(
      {
        ok: false,
        error: "validation_error",
        fields,
        message: "Check the highlighted fields and try again.",
      },
      400,
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set; skipping delivery.");
    return json(
      {
        ok: false,
        error: "email_unavailable",
        message:
          "Email delivery is not configured right now. You can email me directly instead.",
      },
      503,
    );
  }

  const from = process.env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_FROM;
  const to = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO;

  const textBody = [
    `New portfolio message from ${name}`,
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
    "",
    message,
    "",
    "—",
    `Sent via the contact form on ${profile.name}’s portfolio.`,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; color: #18181b; line-height: 1.6;">
      <h2 style="margin: 0 0 16px; font-size: 18px; color: #be123c;">New portfolio message</h2>
      <table style="border-collapse: collapse; font-size: 14px;">
        <tr><td style="padding: 2px 12px 2px 0; color: #71717a;">Name</td><td>${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 2px 12px 2px 0; color: #71717a;">Email</td><td>${escapeHtml(email)}</td></tr>
        <tr><td style="padding: 2px 12px 2px 0; color: #71717a;">Subject</td><td>${escapeHtml(subject)}</td></tr>
      </table>
      <hr style="border: 0; border-top: 1px solid #e4e4e7; margin: 16px 0;" />
      <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(message)}</p>
      <p style="margin: 20px 0 0; font-size: 12px; color: #71717a;">
        Reply directly to this email to answer ${escapeHtml(name)}.
      </p>
    </div>
  `.trim();

  try {
    const resend = new Resend(apiKey);
    const { data: sent, error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: `Portfolio enquiry — ${subject}`,
      text: textBody,
      html: htmlBody,
    });

    if (error) {
      console.error(
        "[contact] Resend rejected the message:",
        error.name,
        error.message,
      );
      return json(
        {
          ok: false,
          error: "send_failed",
          message:
            "The message could not be sent right now. Please email me directly instead.",
        },
        502,
      );
    }

    return json({ ok: true, id: sent?.id ?? null }, 200);
  } catch (error) {
    console.error(
      "[contact] Unexpected delivery error:",
      error instanceof Error ? error.message : "unknown",
    );
    return json(
      {
        ok: false,
        error: "send_failed",
        message:
          "The message could not be sent right now. Please email me directly instead.",
      },
      502,
    );
  }
}
