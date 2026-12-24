"use client";

import { FormEvent, useState } from "react";
import { Field, inputClass } from "@/components/FormFields";
import { site } from "@/lib/site";
import type { FieldErrors } from "@/lib/validation";

const initial = {
  name: "",
  company: "",
  email: "",
  phone: "",
  message: "",
  website: "",
};

export function ContactForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [notice, setNotice] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setNotice("");
    setErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as {
        ok: boolean;
        message?: string;
        errors?: FieldErrors;
      };

      if (!response.ok || !data.ok) {
        setErrors(data.errors ?? {});
        setStatus("error");
        setNotice(data.message ?? "Please correct the highlighted fields and try again.");
        return;
      }

      setStatus("success");
      setNotice(data.message ?? site.formNotice);
      setValues(initial);
    } catch {
      setStatus("error");
      setNotice("The form could not be checked. Please try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-3xl border border-line bg-white p-6 shadow-sm" noValidate>
      <p className="rounded-2xl bg-mist px-4 py-3 text-sm leading-6 text-muted">{site.formNotice}</p>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => setValues((current) => ({ ...current, website: event.target.value }))}
        />
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <Field id="contact-name" label="Full name" error={errors.name}>
          <input
            id="contact-name"
            className={inputClass}
            value={values.name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            onChange={(event) => setValues((current) => ({ ...current, name: event.target.value }))}
          />
        </Field>
        <Field id="contact-company" label="Company name" error={errors.company}>
          <input
            id="contact-company"
            className={inputClass}
            value={values.company}
            onChange={(event) => setValues((current) => ({ ...current, company: event.target.value }))}
          />
        </Field>
        <Field id="contact-email" label="Email address" error={errors.email}>
          <input
            id="contact-email"
            type="email"
            className={inputClass}
            value={values.email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            onChange={(event) => setValues((current) => ({ ...current, email: event.target.value }))}
          />
        </Field>
        <Field id="contact-phone" label="Phone number" error={errors.phone}>
          <input
            id="contact-phone"
            className={inputClass}
            value={values.phone}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
            onChange={(event) => setValues((current) => ({ ...current, phone: event.target.value }))}
          />
        </Field>
      </div>
      <Field id="contact-message" label="Message" error={errors.message}>
        <textarea
          id="contact-message"
          rows={5}
          className={`${inputClass} py-3`}
          value={values.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          onChange={(event) => setValues((current) => ({ ...current, message: event.target.value }))}
        />
      </Field>
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex min-h-12 items-center justify-center rounded-full bg-corporate px-6 text-sm font-semibold text-white hover:bg-electric hover:text-navy disabled:opacity-70"
      >
        {status === "loading" ? "Checking details..." : "Send message"}
      </button>
      {notice ? (
        <p
          className={`rounded-2xl px-4 py-3 text-sm ${
            status === "success" ? "bg-emerald-50 text-success" : "bg-red-50 text-danger"
          }`}
          role="status"
        >
          {notice}
        </p>
      ) : null}
    </form>
  );
}
