/**
 * Huawei build, email sign-in helpers (pure, no Capacitor imports, unit-tested
 * in email-otp.test.ts).
 *
 * AppGallery review 2026-12-05 (v1.1.2, HMS devices): "the link received in
 * the email cannot be opened" and "Email sending limit exceeded" on a second
 * attempt. The app signs in with the code from the email (no Google Play
 * services involved); the link in the same email opens the app through the
 * custom scheme com.nibras.qr://auth-callback (no App Links / Firebase).
 */

/** Seconds before another code can be requested (Supabase's own per-email limit is 60 s). */
export const RESEND_COOLDOWN_S = 60;

/** Supabase email OTP length is configurable (6–10 digits). */
export const MIN_CODE = 6;
export const MAX_CODE = 10;

export type EmailErrorKind = "rateLimit" | "invalidCode" | "offline" | "other";

/** Classifies a Supabase Auth error so the UI can show a friendly message. */
export function emailErrorKind(err: unknown): EmailErrorKind {
  const e = (err ?? {}) as { message?: unknown; status?: unknown; code?: unknown };
  const msg = typeof e.message === "string" ? e.message : String(err);
  const code = typeof e.code === "string" ? e.code : "";
  if (e.status === 429 || /rate.?limit|limit exceeded|too many|only request this after|security purposes/i.test(msg) || /rate_limit/.test(code)) {
    return "rateLimit";
  }
  if (/otp_expired|invalid.*(otp|token|code)|token.*(expired|invalid)|expired/i.test(`${code} ${msg}`)) return "invalidCode";
  if (/network|timeout|connect|fetch|offline/i.test(msg)) return "offline";
  return "other";
}

/** Seconds Supabase asks us to wait ("…only request this after 42 seconds"), if it says so. */
export function retryAfterSeconds(err: unknown): number | null {
  const msg = String((err as { message?: unknown })?.message ?? err ?? "");
  const m = /after (\d+) seconds?/i.exec(msg);
  return m ? Number(m[1]) : null;
}

export type AuthCallback =
  | { kind: "code"; code: string }
  | { kind: "tokenHash"; tokenHash: string; type: string }
  | { kind: "error"; message: string }
  | { kind: "none" };

/** Parses com.nibras.qr://auth-callback?code=… (PKCE) / #error_description=… / ?token_hash=…&type=… */
export function parseAuthCallback(url: string, redirect: string): AuthCallback {
  if (!url.startsWith(redirect)) return { kind: "none" };
  const q = url.indexOf("?");
  const h = url.indexOf("#");
  const query = q >= 0 ? url.slice(q + 1, h > q ? h : undefined) : "";
  const hash = h >= 0 ? url.slice(h + 1) : "";
  const params = new URLSearchParams(query);
  new URLSearchParams(hash).forEach((v, k) => params.set(k, v));
  const error = params.get("error_description") ?? params.get("error");
  if (error) return { kind: "error", message: error };
  const code = params.get("code");
  if (code) return { kind: "code", code };
  const tokenHash = params.get("token_hash");
  if (tokenHash) return { kind: "tokenHash", tokenHash, type: params.get("type") ?? "email" };
  return { kind: "none" };
}
