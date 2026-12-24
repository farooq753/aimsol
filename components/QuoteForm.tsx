"use client";

import { FormEvent, useState } from "react";
import { Field, inputClass } from "@/components/FormFields";
import { quoteServices, site } from "@/lib/site";
import type { FieldErrors } from "@/lib/validation";

const initial = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  serviceRequired: "",
  projectLocation: "",
  projectDetails: "",
  additionalMessage: "",
  website: "",
};

export function QuoteForm() {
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
      const response = await fetch("/api/quote", {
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
        <label htmlFor="quote-website">Website</label>
        <input
          id="quote-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => setValues((current) => ({ ...current, website: event.target.value }))}
        />
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <Field id="quote-name" label="Full Name" error={errors.fullName}>
          <input
            id="quote-name"
            className={inputClass}
            value={values.fullName}
            aria-invalid={Boolean(errors.fullName)}
            onChange={(event) => setValues((current) => ({ ...current, fullName: event.target.value }))}
          />
        </Field>
        <Field id="quote-company" label="Company Name" error={errors.companyName}>
          <input
            id="quote-company"
            className={inputClass}
            value={values.companyName}
            aria-invalid={Boolean(errors.companyName)}
            onChange={(event) => setValues((current) => ({ ...current, companyName: event.target.value }))}
          />
        </Field>
        <Field id="quote-email" label="Email Address" error={errors.email}>
          <input
            id="quote-email"
            type="email"
            className={inputClass}
            value={values.email}
            aria-invalid={Boolean(errors.email)}
            onChange={(event) => setValues((current) => ({ ...current, email: event.target.value }))}
          />
        </Field>
        <Field id="quote-phone" label="Phone Number" error={errors.phone}>
          <input
            id="quote-phone"
            className={inputClass}
            value={values.phone}
            aria-invalid={Boolean(errors.phone)}
            onChange={(event) => setValues((current) => ({ ...current, phone: event.target.value }))}
          />
        </Field>
        <Field id="quote-service" label="Service Required" error={errors.serviceRequired}>
          <select
            id="quote-service"
            className={inputClass}
            value={values.serviceRequired}
            aria-invalid={Boolean(errors.serviceRequired)}
            onChange={(event) =>
              setValues((current) => ({ ...current, serviceRequired: event.target.value }))
            }
          >
            <option value="">Select a service</option>
            {quoteServices.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </Field>
        <Field id="quote-location" label="Project Location" error={errors.projectLocation}>
          <input
            id="quote-location"
            className={inputClass}
            value={values.projectLocation}
            aria-invalid={Boolean(errors.projectLocation)}
            onChange={(event) =>
              setValues((current) => ({ ...current, projectLocation: event.target.value }))
            }
          />
        </Field>
      </div>
      <Field id="quote-details" label="Project Details" error={errors.projectDetails}>
        <textarea
          id="quote-details"
          rows={5}
          className={`${inputClass} py-3`}
          value={values.projectDetails}
          aria-invalid={Boolean(errors.projectDetails)}
          onChange={(event) =>
            setValues((current) => ({ ...current, projectDetails: event.target.value }))
          }
        />
      </Field>
      <Field id="quote-message" label="Additional Message" error={errors.additionalMessage}>
        <textarea
          id="quote-message"
          rows={4}
          className={`${inputClass} py-3`}
          value={values.additionalMessage}
          onChange={(event) =>
            setValues((current) => ({ ...current, additionalMessage: event.target.value }))
          }
        />
      </Field>
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex min-h-12 items-center justify-center rounded-full bg-corporate px-6 text-sm font-semibold text-white hover:bg-electric hover:text-navy disabled:opacity-70"
      >
        {status === "loading" ? "Checking details..." : "Submit quote request"}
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
