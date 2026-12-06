import nodemailer from "nodemailer";
import {
  buildContactEmail,
  createRateLimiter,
  isHoneypotFilled,
  validateContact,
} from "../utils/contactForm";

// 5 emails per client IP per 10 minutes. In-memory, so on Netlify the limit
// applies per function instance (see createRateLimiter).
const limiter = createRateLimiter(5, 10 * 60 * 1000);

const clientIp = (event: Parameters<typeof getRequestIP>[0]) =>
  getRequestHeader(event, "x-nf-client-connection-ip") ||
  getRequestIP(event, { xForwardedFor: true }) ||
  "unknown";

export default defineEventHandler(async (event) => {
  const body = await readBody(event).catch(() => null);

  // Bots that fill the hidden field get a fake success and no email.
  if (isHoneypotFilled(body)) {
    return { success: true, message: "Email sent successfully" };
  }

  const result = validateContact(body);
  if (!result.ok) {
    throw createError({ statusCode: 400, statusMessage: result.error });
  }

  if (!limiter.allow(clientIp(event))) {
    throw createError({
      statusCode: 429,
      statusMessage: "Too many messages. Please try again later.",
    });
  }

  const email = buildContactEmail(result.data, new Date());

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
      : undefined,
  });

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: "autourdumondeconsult@gmail.com",
      replyTo: email.replyTo,
      subject: email.subject,
      text: email.text,
      html: email.html,
    });

    return { success: true, message: "Email sent successfully" };
  } catch (error) {
    console.error("Email sending error:", error);
    throw createError({
      statusCode: 500,
      statusMessage: "Failed to send email. Please try again later.",
    });
  }
});
