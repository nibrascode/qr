import { test } from "node:test";
import assert from "node:assert/strict";
import { emailErrorKind, parseAuthCallback, retryAfterSeconds } from "./email-otp.ts";

const R = "com.nibras.qr://auth-callback";

test("Supabase rate-limit errors are recognised (AppGallery review: 'Email sending limit exceeded')", () => {
  assert.equal(emailErrorKind({ message: "Email rate limit exceeded", status: 429 }), "rateLimit");
  assert.equal(emailErrorKind({ message: "Email sending limit exceeded" }), "rateLimit");
  assert.equal(emailErrorKind({ message: "Email sending limit exceeded", code: "over_email_send_rate_limit" }), "rateLimit");
  assert.equal(emailErrorKind({ message: "For security purposes, you can only request this after 42 seconds.", status: 429 }), "rateLimit");
  assert.equal(retryAfterSeconds({ message: "you can only request this after 42 seconds." }), 42);
  assert.equal(retryAfterSeconds({ message: "nope" }), null);
});

test("other email errors", () => {
  assert.equal(emailErrorKind({ message: "Token has expired or is invalid", code: "otp_expired" }), "invalidCode");
  assert.equal(emailErrorKind(new TypeError("Failed to fetch")), "offline");
  assert.equal(emailErrorKind({ message: "Signups not allowed" }), "other");
});

test("auth deep link parsing", () => {
  assert.deepEqual(parseAuthCallback(`${R}?code=abc`, R), { kind: "code", code: "abc" });
  assert.deepEqual(parseAuthCallback(`${R}?token_hash=th&type=magiclink`, R), { kind: "tokenHash", tokenHash: "th", type: "magiclink" });
  assert.deepEqual(parseAuthCallback(`${R}#error=access_denied&error_description=Email+link+is+invalid+or+has+expired`, R), {
    kind: "error",
    message: "Email link is invalid or has expired",
  });
  assert.deepEqual(parseAuthCallback("https://example.com/?code=x", R), { kind: "none" });
  assert.deepEqual(parseAuthCallback(R, R), { kind: "none" });
});
