import type { ReactNode } from "react";
import { cx } from "@/lib/utils";

export function Eyebrow({
  children,
  className,
  index,
}: {
  children: ReactNode;
  className?: string;
  index?: string;
}) {
  return (
    <p className={cx("label flex items-center gap-3", className)}>
      {index ? (
        <span className="inline-flex items-center gap-2 text-signal">
          <span className="h-px w-6 bg-signal/60" aria-hidden="true" />
          {index}
        </span>
      ) : (
        <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
      )}
      <span>{children}</span>
    </p>
  );
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  action,
  className,
}: {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className="max-w-3xl">
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
        <h2 className="section-title mt-5">{title}</h2>
        {description ? (
          <p className="prose-editorial mt-4 text-base">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function Panel({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "section" | "li";
}) {
  return <Tag className={cx("panel", className)}>{children}</Tag>;
}

export function StatusPill({
  status,
  note,
}: {
  status: "prototype" | "merged-contribution";
  note?: string;
}) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-2">
      <span
        aria-hidden="true"
        className={cx(
          "size-1.5 rounded-full",
          status === "merged-contribution" ? "bg-aurora" : "bg-signal",
        )}
      />
      {status === "merged-contribution" ? "Merged contribution" : "Independent build"}
      {note ? <span className="sr-only"> — {note}</span> : null}
    </span>
  );
}

export function Divider({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cx("h-px w-full bg-line", className)} />;
}
