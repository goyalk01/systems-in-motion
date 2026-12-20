"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Send, TriangleAlert } from "lucide-react";
import { profile } from "@/content/profile";
import { cx } from "@/lib/utils";

type FieldName = "name" | "email" | "subject" | "message";
type Errors = Partial<Record<FieldName, string>>;

const FIELD_ORDER: FieldName[] = ["name", "email", "subject", "message"];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Status = "idle" | "submitting" | "success" | "error";
type Draft = { subject: string; body: string };

const initialValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

/**
 * Contact form backed by the Resend-powered `/api/contact` route.
 *
 * Client validation is a fast first pass; the route re-validates every field,
 * applies honeypot/timing/rate-limit checks and keeps the API key server-side.
 * If delivery is unavailable, the visitor gets the direct email address, a
 * prefilled mailto draft and a copyable message instead of a dead end.
 */
export function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState("");
  const [sentTo, setSentTo] = useState<{ name: string; email: string } | null>(
    null,
  );
  const [copied, setCopied] = useState(false);
  const startedAt = useRef<number | null>(null);
  const copyTimer = useRef<number | null>(null);
  const refs = useRef<
    Partial<
      Record<FieldName, HTMLInputElement | HTMLTextAreaElement | null>
    >
  >({});

  useEffect(() => {
    startedAt.current = Date.now();
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    };
  }, []);

  const draft = useMemo<Draft>(() => {
    const name = values.name.trim();
    const email = values.email.trim();
    const subject = values.subject.trim() || "Hello Krish — from your portfolio";
    const body = [
      "Hi Krish,",
      "",
      values.message.trim(),
      "",
      "—",
      name,
      email,
    ]
      .join("\n")
      .trimEnd();
    return { subject, body };
  }, [values]);

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    draft.subject,
  )}&body=${encodeURIComponent(draft.body)}`;

  function update(key: keyof typeof values, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (key !== "website" && errors[key as FieldName]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (status === "error") {
      setStatus("idle");
      setFormError("");
    }
    if (copied) setCopied(false);
  }

  function validate(): Errors {
    const next: Errors = {};
    if (!values.name.trim()) next.name = "Please add your name.";
    else if (values.name.trim().length > 100)
      next.name = "Keep your name under 100 characters.";

    const email = values.email.trim();
    if (!email) next.email = "Please add an email address so I can reply.";
    else if (email.length > 254 || !EMAIL_PATTERN.test(email))
      next.email = "That email address doesn’t look complete — check for typos.";

    const subject = values.subject.trim();
    if (!subject) next.subject = "Please add a short subject.";
    else if (subject.length > 150)
      next.subject = "Keep the subject under 150 characters.";

    const message = values.message.trim();
    if (!message) next.message = "Please write a message.";
    else if (message.length < 10)
      next.message = "Tell me a little more (at least 10 characters).";
    else if (message.length > 5000)
      next.message = "Keep the message under 5,000 characters.";

    return next;
  }

  function focusFirstError(next: Errors) {
    const first = FIELD_ORDER.find((key) => next[key]);
    if (first) refs.current[first]?.focus();
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const next = validate();
    setErrors(next);
    if (FIELD_ORDER.some((key) => next[key])) {
      focusFirstError(next);
      return;
    }

    setStatus("submitting");
    setFormError("");
    setCopied(false);

    const submitted = { name: values.name.trim(), email: values.email.trim() };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: submitted.name,
          email: submitted.email,
          subject: values.subject.trim(),
          message: values.message.trim(),
          website: values.website,
          startedAt: startedAt.current ?? Date.now(),
        }),
      });

      let payload: {
        ok?: boolean;
        message?: string;
        fields?: Record<string, string>;
      } = {};
      try {
        payload = await response.json();
      } catch {
        payload = {};
      }

      if (response.ok && payload.ok) {
        setSentTo(submitted);
        setStatus("success");
        setValues(initialValues);
        setErrors({});
        startedAt.current = Date.now();
        return;
      }

      if (response.status === 400 && payload.fields) {
        const serverErrors: Errors = {};
        for (const key of FIELD_ORDER) {
          if (payload.fields[key]) serverErrors[key] = payload.fields[key];
        }
        setErrors(serverErrors);
        focusFirstError(serverErrors);
      }

      setStatus("error");
      setFormError(
        payload.message ||
          "The message could not be sent right now. Please email me directly instead.",
      );
    } catch {
      setStatus("error");
      setFormError(
        "The message could not be sent — check your connection or email me directly instead.",
      );
    }
  }

  async function copyDraft() {
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    const text = `To: ${profile.email}\nSubject: ${draft.subject}\n\n${draft.body}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
    copyTimer.current = window.setTimeout(() => setCopied(false), 2400);
  }

  if (status === "success" && sentTo) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="status-in rounded-[var(--radius-card)] border border-signal/40 bg-signal/[0.06] p-6 md:p-7"
      >
        <span className="flex size-10 items-center justify-center rounded-full border border-signal/40 bg-signal/10 text-signal">
          <CheckCircle2 className="size-5" aria-hidden="true" />
        </span>
        <h3 className="mt-4 font-display text-2xl font-medium tracking-tight text-ink">
          Message sent.
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-2">
          Thanks, {sentTo.name.split(" ")[0]}. Your message is on its way to{" "}
          {profile.name} — replies go to{" "}
          <span className="text-signal">{sentTo.email}</span>.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setSentTo(null);
              setStatus("idle");
              setFormError("");
            }}
            className="btn btn-ghost !min-h-11 !px-4 !text-sm"
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  const submitting = status === "submitting";
  const messageLength = values.message.trim().length;

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-busy={submitting}
      className="grid gap-5"
    >
      {/* Honeypot: hidden from assistive tech and keyboard navigation. */}
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => update("website", event.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="label label-strong">
            Name <span className="text-signal">*</span>
          </label>
          <input
            ref={(node) => {
              refs.current.name = node;
            }}
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder="Your name"
            className="field mt-2"
          />
          {errors.name ? (
            <p
              id="contact-name-error"
              role="alert"
              className="mt-2 text-[0.82rem] text-danger"
            >
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-email" className="label label-strong">
            Email <span className="text-signal">*</span>
          </label>
          <input
            ref={(node) => {
              refs.current.email = node;
            }}
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            placeholder="you@example.com"
            className="field mt-2"
          />
          {errors.email ? (
            <p
              id="contact-email-error"
              role="alert"
              className="mt-2 text-[0.82rem] text-danger"
            >
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="label label-strong">
          Subject <span className="text-signal">*</span>
        </label>
        <input
          ref={(node) => {
            refs.current.subject = node;
          }}
          id="contact-subject"
          name="subject"
          type="text"
          autoComplete="off"
          required
          value={values.subject}
          onChange={(event) => update("subject", event.target.value)}
          aria-invalid={errors.subject ? true : undefined}
          aria-describedby={
            errors.subject ? "contact-subject-error" : undefined
          }
          placeholder="Role, collaboration or question"
          className="field mt-2"
        />
        {errors.subject ? (
          <p
            id="contact-subject-error"
            role="alert"
            className="mt-2 text-[0.82rem] text-danger"
          >
            {errors.subject}
          </p>
        ) : null}
      </div>

      <div>
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor="contact-message" className="label label-strong">
            Message <span className="text-signal">*</span>
          </label>
          <span
            id="contact-message-hint"
            className="font-mono text-[10px] tracking-[0.06em] text-muted"
          >
            {messageLength} / 5000
          </span>
        </div>
        <textarea
          ref={(node) => {
            refs.current.message = node;
          }}
          id="contact-message"
          name="message"
          rows={6}
          required
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={
            errors.message
              ? "contact-message-hint contact-message-error"
              : "contact-message-hint"
          }
          placeholder="The role or problem, the team or context, and anything that helps me reply usefully."
          className="field mt-2 resize-y leading-relaxed"
        />
        {errors.message ? (
          <p
            id="contact-message-error"
            role="alert"
            className="mt-2 text-[0.82rem] text-danger"
          >
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitting}
          className="btn btn-primary w-full sm:w-auto"
        >
          {submitting ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="size-4" aria-hidden="true" />
          )}
          {submitting ? "Sending…" : "Send message"}
        </button>
        <p className="max-w-sm text-xs leading-relaxed text-muted">
          Your details are used only to reply to this message. Prefer email?{" "}
          <a
            href={`mailto:${profile.email}`}
            className="text-ink-2 underline underline-offset-4 transition-colors hover:text-signal"
          >
            {profile.email}
          </a>
        </p>
      </div>

      <div role="alert" aria-live="assertive">
        {status === "error" && formError ? (
          <div className="status-in rounded-[var(--radius-card)] border border-warm/40 bg-warm/[0.06] p-5">
            <div className="flex gap-3">
              <TriangleAlert
                className="mt-0.5 size-4 shrink-0 text-warm"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink">
                  Message not sent
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-2">
                  {formError}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a href={mailtoHref} className="btn btn-primary !min-h-11 !px-4 !text-sm">
                    Email me directly
                  </a>
                  <button
                    type="button"
                    onClick={copyDraft}
                    className="btn btn-ghost !min-h-11 !px-4 !text-sm"
                  >
                    {copied ? "Draft copied" : "Copy my message"}
                  </button>
                  <span
                    role="status"
                    aria-live="polite"
                    className={cx("text-xs text-muted", !copied && "sr-only")}
                  >
                    {copied
                      ? "Draft copied to clipboard."
                      : ""}
                  </span>
                </div>
                <p className="mt-3 break-all text-xs leading-relaxed text-muted">
                  Direct address:{" "}
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-signal underline underline-offset-4"
                  >
                    {profile.email}
                  </a>
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </form>
  );
}
