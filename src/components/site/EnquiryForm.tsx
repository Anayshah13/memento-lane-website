"use client";

import { useId, useState, type FormEvent } from "react";
import { getInquiryWhatsAppUrl, inquirySchema, type InquiryValues } from "../../lib/inquiry";
import { WhatsAppIcon } from "./Icons";

type FieldErrors = Partial<Record<keyof InquiryValues, string>>;

const FIELD =
  "mt-1.5 w-full rounded-2xl border border-dusty-rose/50 bg-white px-4 py-3 text-base text-graphite placeholder:text-graphite-muted/75 outline-none transition-colors focus:border-dusty-rose-dark focus:ring-3 focus:ring-dusty-rose/25 aria-invalid:border-terracotta-dark";

export function EnquiryForm({ initialIdea = "" }: { initialIdea?: string }) {
  const id = useId();
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const parsed = inquirySchema.safeParse(Object.fromEntries(new FormData(form)));

    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof InquiryValues;
        next[field] ??= issue.message;
      }
      setErrors(next);
      form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }

    setErrors({});
    const url = getInquiryWhatsAppUrl(parsed.data);
    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
  }

  if (sentUrl) {
    return (
      <div role="status">
        <p className="font-display text-[1.7rem] font-semibold leading-tight">One Last Tap</p>
        <p className="mt-2 text-[15px] leading-relaxed text-graphite-soft">
          Your details are filled in on WhatsApp. Press send there and we&apos;ll get back to you.
        </p>
        <a
          href={sentUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-press mt-6 flex w-full items-center justify-center gap-2.5 rounded-full bg-deep-teal px-6 py-3.5 text-[15px] font-semibold text-white hover:bg-deep-teal-hover"
        >
          <WhatsAppIcon className="h-5 w-5" />
          Open WhatsApp again
        </a>
        <button
          type="button"
          onClick={() => setSentUrl(null)}
          className="mt-4 w-full py-2 text-[14px] font-medium text-graphite-soft underline underline-offset-4"
        >
          Start over
        </button>
      </div>
    );
  }

  const error = (field: keyof InquiryValues) =>
    errors[field] ? (
      <p id={`${id}-${field}-error`} className="mt-1.5 text-[13px] font-medium text-terracotta-dark">
        {errors[field]}
      </p>
    ) : null;

  const field = (name: keyof InquiryValues) => ({
    id: `${id}-${name}`,
    name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
    className: FIELD,
  });

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor={`${id}-name`} className="text-[14px] font-semibold">Your name</label>
        <input {...field("name")} type="text" autoComplete="name" placeholder="Riya Mehta" />
        {error("name")}
      </div>
      <div>
        <label htmlFor={`${id}-phone`} className="text-[14px] font-semibold">Phone number</label>
        <input {...field("phone")} type="tel" autoComplete="tel" placeholder="98XXX XXXXX" />
        {error("phone")}
      </div>
      <div>
        <label htmlFor={`${id}-message`} className="text-[14px] font-semibold">What would you like?</label>
        <textarea
          {...field("message")}
          rows={4}
          defaultValue={initialIdea}
          placeholder="A cake topper for my son's 5th birthday, he loves dinosaurs"
          className={`${FIELD} resize-none leading-relaxed`}
        />
        {error("message")}
      </div>
      <button
        type="submit"
        className="btn-press flex w-full items-center justify-center gap-2.5 rounded-full bg-graphite px-6 py-3.5 text-[15px] font-semibold text-white hover:bg-graphite-soft"
      >
        <WhatsAppIcon className="h-5 w-5" />
        Send on WhatsApp
      </button>
    </form>
  );
}
