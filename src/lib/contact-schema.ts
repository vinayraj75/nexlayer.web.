/** Shared between the contact form (client) and the API route (server). */

export const topics = [
  "Project enquiry",
  "Partnership",
  "Careers",
  "General",
] as const;

export type Topic = (typeof topics)[number];

export type ContactPayload = {
  name: string;
  email: string;
  company: string;
  topic: Topic;
  message: string;
  /** Honeypot — real users never fill this in. */
  website: string;
};

export type FieldErrors = Partial<Record<keyof ContactPayload, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(input: Partial<Record<keyof ContactPayload, unknown>>): {
  ok: boolean;
  errors: FieldErrors;
  data: ContactPayload;
} {
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const data: ContactPayload = {
    name: str(input.name),
    email: str(input.email),
    company: str(input.company),
    topic: (topics as readonly string[]).includes(str(input.topic)) ? (str(input.topic) as Topic) : "General",
    message: str(input.message),
    website: str(input.website),
  };

  const errors: FieldErrors = {};
  if (data.name.length < 2) errors.name = "Please enter your name.";
  else if (data.name.length > 120) errors.name = "Name is too long.";
  if (!EMAIL_RE.test(data.email) || data.email.length > 200) errors.email = "Please enter a valid email address.";
  if (data.company.length > 160) errors.company = "Company name is too long.";
  if (data.message.length < 10) errors.message = "Please tell us a little more (at least 10 characters).";
  else if (data.message.length > 5000) errors.message = "Message is too long (5000 characters maximum).";

  return { ok: Object.keys(errors).length === 0, errors, data };
}
