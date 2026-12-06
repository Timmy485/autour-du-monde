// Run with: npm test (Node 22.6+ strips the TypeScript types natively).
import test from "node:test";
import assert from "node:assert/strict";
import {
  validateContact,
  buildContactEmail,
  escapeHtml,
  isHoneypotFilled,
  createRateLimiter,
} from "../server/utils/contactForm.ts";
const evil = '<a href="https://evil.example">x</a><script>alert(1)</script>';
const good = { fullName: "Ama Mensah", email: "ama@example.com", phone: "+233 24 123 4567", service: "Legal Assistance", message: "Hello\nI need help." };

test("AC1 email HTML escapes name and message", () => {
  const r = validateContact({ ...good, fullName: evil, message: evil });
  assert.ok(r.ok);
  const e = buildContactEmail(r.data, new Date("2026-12-06T10:00:00Z"));
  assert.ok(!e.html.includes("<script"), "no live script");
  assert.ok(!e.html.includes('href="https://evil.example"'), "no live link");
  assert.ok(e.html.includes("&lt;a href=&quot;https://evil.example&quot;&gt;x&lt;/a&gt;&lt;script&gt;alert(1)&lt;/script&gt;"));
  assert.equal((e.html.match(/&lt;script&gt;/g) || []).length, 2, "both fields escaped");
});
test("AC1 subject/replyTo have no line breaks", () => {
  const r = validateContact({ ...good, fullName: "A\r\nBcc: x@y.z" });
  assert.ok(r.ok);
  assert.ok(!/[\r\n]/.test(buildContactEmail(r.data, new Date()).subject));
});
test("AC2 rejects missing, bad email, too long", () => {
  for (const k of ["fullName", "email", "service", "message"]) assert.equal(validateContact({ ...good, [k]: "  " }).ok, false, k);
  for (const bad of ["abc", "a@b", "a b@c.com", "<x>@y.com"]) assert.equal(validateContact({ ...good, email: bad }).ok, false, bad);
  assert.equal(validateContact({ ...good, fullName: "x".repeat(101) }).ok, false);
  assert.equal(validateContact({ ...good, phone: "1".repeat(31) }).ok, false);
  assert.equal(validateContact({ ...good, message: "x".repeat(3001) }).ok, false);
  assert.equal(validateContact({ ...good, phone: "<b>" }).ok, false);
  assert.equal(validateContact({ ...good, fullName: { a: 1 } }).ok, false);
  assert.equal(validateContact(null).ok, false);
  assert.equal(validateContact([1]).ok, false);
  assert.ok(validateContact({ ...good, fullName: "x".repeat(100), message: "x".repeat(3000), phone: "" }).ok, "limits inclusive, phone optional");
});
test("AC3 honeypot detection", () => {
  assert.equal(isHoneypotFilled({ ...good, website: "http://spam" }), true);
  assert.equal(isHoneypotFilled({ ...good, website: "" }), false);
  assert.equal(isHoneypotFilled(good), false);
});
test("AC4 limiter: 5 per 10 min per key", () => {
  const l = createRateLimiter(5, 600000);
  for (let i = 0; i < 5; i++) assert.ok(l.allow("1.1.1.1", 1000 + i));
  assert.equal(l.allow("1.1.1.1", 2000), false);
  assert.ok(l.allow("2.2.2.2", 2000), "other IP unaffected");
  assert.ok(l.allow("1.1.1.1", 1000 + 600001), "window expires");
});
test("AC6 every field present in HTML and text", () => {
  const r = validateContact(good); assert.ok(r.ok);
  const e = buildContactEmail(r.data, new Date());
  for (const v of ["Ama Mensah", "ama@example.com", "+233 24 123 4567", "Legal Assistance", "I need help."]) { assert.ok(e.html.includes(v), v); assert.ok(e.text.includes(v), v); }
  assert.ok(e.html.includes('href="tel:+233241234567"'));
  assert.equal(escapeHtml(`&<>"'`), "&amp;&lt;&gt;&quot;&#39;");
});
