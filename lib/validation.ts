import { quoteServices, type QuoteService } from "@/lib/site";

export type FieldErrors = Record<string, string>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function required(value: unknown, label: string) {
  if (typeof value !== "string" || value.trim().length === 0) {
    if (label === "Project details") return "Project details are required.";
    if (label === "Service required") return "Select a service.";
    return `${label} is required.`;
  }
  return "";
}

function emailError(value: unknown) {
  const missing = required(value, "Email address");
  if (missing) return missing;
  if (!emailPattern.test(String(value).trim())) {
    return "Enter a valid email address.";
  }
  return "";
}

function phoneError(value: unknown) {
  const missing = required(value, "Phone number");
  if (missing) return missing;
  const digits = String(value).replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) {
    return "Enter a phone number with 7 to 15 digits.";
  }
  return "";
}

export function validateContact(payload: Record<string, unknown>) {
  const errors: FieldErrors = {};
  const name = required(payload.name, "Full name");
  const email = emailError(payload.email);
  const phone = phoneError(payload.phone);
  const message = required(payload.message, "Message");

  if (name) errors.name = name;
  if (typeof payload.company === "string" && payload.company.trim().length > 120) {
    errors.company = "Company name is too long.";
  }
  if (email) errors.email = email;
  if (phone) errors.phone = phone;
  if (message) errors.message = message;
  if (typeof payload.message === "string" && payload.message.trim().length > 4000) {
    errors.message = "Message is too long.";
  }

  return errors;
}

export function validateQuote(payload: Record<string, unknown>) {
  const errors: FieldErrors = {};
  const name = required(payload.fullName, "Full name");
  const company = required(payload.companyName, "Company name");
  const email = emailError(payload.email);
  const phone = phoneError(payload.phone);
  const location = required(payload.projectLocation, "Project location");
  const details = required(payload.projectDetails, "Project details");
  const service = required(payload.serviceRequired, "Service required");

  if (name) errors.fullName = name;
  if (company) errors.companyName = company;
  if (email) errors.email = email;
  if (phone) errors.phone = phone;
  if (location) errors.projectLocation = location;
  if (details) errors.projectDetails = details;
  if (service) {
    errors.serviceRequired = service;
  } else if (!quoteServices.includes(payload.serviceRequired as QuoteService)) {
    errors.serviceRequired = "Select a service from the list.";
  }
  if (
    typeof payload.additionalMessage === "string" &&
    payload.additionalMessage.trim().length > 4000
  ) {
    errors.additionalMessage = "Additional message is too long.";
  }

  return errors;
}

export function honeypotTriggered(payload: Record<string, unknown>) {
  return typeof payload.website === "string" && payload.website.trim().length > 0;
}
