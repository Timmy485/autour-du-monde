// Pure helpers for the contact form API: validation, escaping, email building
// and rate limiting. No Nuxt/h3 imports, so they can be unit-tested directly.

export const LIMITS = {
  fullName: 100,
  email: 254,
  phone: 30,
  service: 100,
  message: 3000,
} as const;

/** Name of the hidden honeypot field. Real visitors never fill it in. */
export const HONEYPOT_FIELD = "website";

export interface ContactSubmission {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export type ValidationResult =
  | { ok: true; data: ContactSubmission }
  | { ok: false; error: string };

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
const PHONE_RE = /^[0-9+().\s-]*$/;

const asText = (value: unknown): string | null =>
  typeof value === "string" ? value.trim() : value == null ? "" : null;

/** True when the honeypot field has any content (a bot filled it in). */
export function isHoneypotFilled(body: unknown): boolean {
  if (!body || typeof body !== "object") return false;
  const value = (body as Record<string, unknown>)[HONEYPOT_FIELD];
  return typeof value === "string" ? value.trim() !== "" : value != null;
}

export function validateContact(body: unknown): ValidationResult {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { ok: false, error: "Invalid request body" };
  }
  const raw = body as Record<string, unknown>;
  const data = {} as Record<keyof ContactSubmission, string>;

  for (const key of Object.keys(LIMITS) as (keyof typeof LIMITS)[]) {
    const value = asText(raw[key]);
    if (value === null) return { ok: false, error: `Invalid ${key}` };
    if (value.length > LIMITS[key]) return { ok: false, error: `${key} is too long` };
    data[key] = value;
  }

  for (const key of ["fullName", "email", "service", "message"] as const) {
    if (!data[key]) return { ok: false, error: "Missing required fields" };
  }
  if (!EMAIL_RE.test(data.email)) return { ok: false, error: "Invalid email" };
  if (!PHONE_RE.test(data.phone)) return { ok: false, error: "Invalid phone" };

  return { ok: true, data };
}

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => HTML_ESCAPES[ch]!);
}

/** Removes line breaks so a value can't add email headers. */
const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ");

export function buildContactEmail(data: ContactSubmission, submittedAt: Date) {
  const e = {
    fullName: escapeHtml(data.fullName),
    email: escapeHtml(data.email),
    phone: escapeHtml(data.phone),
    service: escapeHtml(data.service),
    message: escapeHtml(data.message),
  };
  const when = submittedAt.toLocaleString("en-GB", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Europe/Paris",
  });
  // Phone was validated to digits, spaces and + ( ) . - only.
  const telHref = data.phone.replace(/[^0-9+]/g, "");

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #1e40af; border-bottom: 2px solid #1e40af; padding-bottom: 10px;">
        New Contact Form Submission
      </h2>

      <div style="margin: 20px 0;">
        <h3 style="color: #334155; margin-bottom: 5px;">Contact Information</h3>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569; width: 150px;">Full Name:</td>
            <td style="padding: 8px 0; color: #1e293b;">${e.fullName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569;">Email:</td>
            <td style="padding: 8px 0; color: #1e293b;">
              <a href="mailto:${e.email}" style="color: #2563eb;">${e.email}</a>
            </td>
          </tr>
          ${
            data.phone
              ? `
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569;">Phone:</td>
            <td style="padding: 8px 0; color: #1e293b;">
              <a href="tel:${telHref}" style="color: #2563eb;">${e.phone}</a>
            </td>
          </tr>`
              : ""
          }
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569;">Service:</td>
            <td style="padding: 8px 0; color: #1e293b;">${e.service}</td>
          </tr>
        </table>
      </div>

      <div style="margin: 20px 0;">
        <h3 style="color: #334155; margin-bottom: 10px;">Message</h3>
        <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px; border-left: 4px solid #1e40af;">
          <p style="margin: 0; color: #1e293b; line-height: 1.6; white-space: pre-wrap;">${e.message}</p>
        </div>
      </div>

      <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e2e8f0; color: #64748b; font-size: 12px;">
        <p>This email was sent from the Autour du Monde contact form.</p>
        <p>Submitted on: ${escapeHtml(when)} (Paris time)</p>
      </div>
    </div>
  `;

  const text = [
    "New Contact Form Submission",
    "",
    "Contact Information:",
    `- Full Name: ${data.fullName}`,
    `- Email: ${data.email}`,
    ...(data.phone ? [`- Phone: ${data.phone}`] : []),
    `- Service: ${data.service}`,
    "",
    "Message:",
    data.message,
    "",
    "---",
    "This email was sent from the Autour du Monde contact form.",
    `Submitted on: ${when} (Paris time)`,
  ].join("\n");

  return {
    subject: `New Contact Form Submission from ${oneLine(data.fullName)}`,
    replyTo: oneLine(data.email),
    text,
    html,
  };
}

/**
 * Fixed-window-per-request limiter kept in memory.
 * On Netlify each function instance has its own memory, so the limit is
 * per instance: a determined sender hitting several cold instances can get a
 * few more through. It still stops simple floods from one client.
 */
export function createRateLimiter(max: number, windowMs: number) {
  const hits = new Map<string, number[]>();
  return {
    /** Records a hit and returns false when the key is over the limit. */
    allow(key: string, now = Date.now()): boolean {
      const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
      if (recent.length >= max) {
        hits.set(key, recent);
        return false;
      }
      recent.push(now);
      hits.set(key, recent);
      // Keep memory bounded on long-lived instances.
      if (hits.size > 5000) {
        for (const [k, times] of hits) {
          if (times.every((t) => now - t >= windowMs)) hits.delete(k);
        }
      }
      return true;
    },
  };
}
