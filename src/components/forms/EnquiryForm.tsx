"use client";

import { useId, useRef, useState } from "react";
import { CircleCheck, LoaderCircle, TriangleAlert } from "lucide-react";
import { topics, validateContact, type FieldErrors, type Topic } from "@/lib/contact-schema";
import { cn } from "@/lib/cn";

type Status = "idle" | "submitting" | "success" | "error";

type Props = {
  defaultTopic?: Topic;
  /** Optional context (e.g. which service or product the visitor came from). */
  reference?: string;
  /** Hide the topic picker (used on Careers). */
  lockTopic?: boolean;
  submitLabel?: string;
  messageLabel?: string;
  messagePlaceholder?: string;
};

const fieldBase =
  "mt-2 w-full rounded-xl border border-line-strong bg-card px-4 py-3.5 text-base text-fg placeholder:text-subtle transition-colors focus:border-fg focus:outline-none focus:ring-2 focus:ring-fg/15 aria-[invalid=true]:border-danger";

export function EnquiryForm({
  defaultTopic = "Project enquiry",
  reference,
  lockTopic,
  submitLabel = "Send message",
  messageLabel = "How can we help?",
  messagePlaceholder = "Tell us about your project, idea, or question.",
}: Props) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState("");

  const id = (n: string) => `${uid}-${n}`;
  const err = (n: keyof FieldErrors) => errors[n];

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;

    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries(fd.entries());
    const baseMessage = String(raw.message ?? "");
    const payload = {
      ...raw,
      topic: lockTopic ? defaultTopic : raw.topic,
      message: reference ? `[Regarding: ${reference}]\n\n${baseMessage}` : baseMessage,
    };

    const check = validateContact(payload);
    // Validate the visible message separately so the 10-character rule applies to what the user typed.
    if (baseMessage.trim().length < 10) check.errors.message = "Please tell us a little more (at least 10 characters).";
    if (!check.ok || check.errors.message) {
      setErrors(check.errors);
      setStatus("idle");
      const first = Object.keys(check.errors)[0];
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setErrors({});
    setServerError("");
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        errors?: FieldErrors;
      };
      if (res.ok && json.ok) {
        setStatus("success");
        formRef.current?.reset();
        requestAnimationFrame(() => statusRef.current?.focus());
        return;
      }
      if (json.errors) setErrors(json.errors);
      setServerError(json.error ?? "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setServerError("We couldn't reach the server. Check your connection and try again.");
      setStatus("error");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  if (status === "success") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="rounded-2xl border border-line-strong bg-card p-8 outline-none sm:p-10"
      >
        <CircleCheck aria-hidden className="size-9 text-ok" strokeWidth={1.5} />
        <h3 className="h-section mt-5 !text-3xl">Message sent.</h3>
        <p className="mt-3 max-w-md leading-relaxed text-muted">
          Thank you for reaching out. We&apos;ll review your message and get back to you.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="btn btn-secondary mt-7">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-6" aria-describedby={id("status")}>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={id("name")} className="text-sm font-semibold">
            Full name <span aria-hidden className="text-subtle">*</span>
          </label>
          <input
            id={id("name")}
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={120}
            aria-invalid={Boolean(err("name"))}
            aria-describedby={err("name") ? id("name-err") : undefined}
            className={fieldBase}
          />
          {err("name") ? (
            <p id={id("name-err")} className="mt-2 text-sm text-danger">
              {err("name")}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor={id("email")} className="text-sm font-semibold">
            Email <span aria-hidden className="text-subtle">*</span>
          </label>
          <input
            id={id("email")}
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            aria-invalid={Boolean(err("email"))}
            aria-describedby={err("email") ? id("email-err") : undefined}
            className={fieldBase}
          />
          {err("email") ? (
            <p id={id("email-err")} className="mt-2 text-sm text-danger">
              {err("email")}
            </p>
          ) : null}
        </div>
      </div>

      <div className={cn("grid gap-6", !lockTopic && "sm:grid-cols-2")}>
        <div>
          <label htmlFor={id("company")} className="text-sm font-semibold">
            Company <span className="font-normal text-subtle">(optional)</span>
          </label>
          <input
            id={id("company")}
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={160}
            className={fieldBase}
          />
        </div>
        {!lockTopic ? (
          <div>
            <label htmlFor={id("topic")} className="text-sm font-semibold">
              Topic
            </label>
            <select id={id("topic")} name="topic" defaultValue={defaultTopic} className={fieldBase}>
              {topics.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        ) : null}
      </div>

      <div>
        <label htmlFor={id("message")} className="text-sm font-semibold">
          {messageLabel} <span aria-hidden className="text-subtle">*</span>
        </label>
        <textarea
          id={id("message")}
          name="message"
          rows={6}
          required
          maxLength={5000}
          placeholder={messagePlaceholder}
          aria-invalid={Boolean(err("message"))}
          aria-describedby={err("message") ? id("message-err") : undefined}
          className={cn(fieldBase, "resize-y")}
        />
        {err("message") ? (
          <p id={id("message-err")} className="mt-2 text-sm text-danger">
            {err("message")}
          </p>
        ) : null}
      </div>

      {/* Honeypot — hidden from people and assistive tech */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this field empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div id={id("status")} ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
        {status === "error" && serverError ? (
          <p
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-sm"
          >
            <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-danger" />
            <span>{serverError}</span>
          </p>
        ) : null}
      </div>

      <button type="submit" disabled={status === "submitting"} className="btn btn-primary btn-lg">
        {status === "submitting" ? (
          <>
            <LoaderCircle aria-hidden className="size-4 animate-spin" />
            Sending…
          </>
        ) : (
          submitLabel
        )}
      </button>
    </form>
  );
}
