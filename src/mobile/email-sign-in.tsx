import { useEffect, useState } from "react";
import { Mail } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { sendEmailCode, verifyEmailCode } from "./backend";
import { emailErrorKind, MAX_CODE, MIN_CODE, RESEND_COOLDOWN_S, retryAfterSeconds } from "./email-otp";
import { haptic } from "./haptics";
import { useSession } from "./session";
import { fmt } from "./strings";
import { useAuthM } from "./strings-store";
import { useM } from "./use-m";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Huawei build only: sign in with the one-time code sent by Supabase Auth
 * (fallback for users who don't want Google in the browser). Works without
 * Google Play services; the link in the same email also opens the app
 * (see completeAuthDeepLink). Resending is limited to once per 60 s.
 */
export function EmailSignIn({ canStart }: { canStart: () => boolean }) {
  const a = useAuthM();
  const m = useM();
  const { busy, signIn } = useSession();
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [working, setWorking] = useState(false);
  /** Epoch ms until which "send code" is disabled (one request per minute). */
  const [cooldownUntil, setCooldownUntil] = useState(0);
  const [now, setNow] = useState(() => Date.now());
  const wait = Math.max(0, Math.ceil((cooldownUntil - now) / 1000));

  useEffect(() => {
    if (cooldownUntil <= Date.now()) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [cooldownUntil]);

  const startCooldown = (s: number) => {
    setNow(Date.now());
    setCooldownUntil(Date.now() + s * 1000);
  };

  const fail = (err: unknown) => {
    haptic("error");
    const kind = emailErrorKind(err);
    if (kind === "rateLimit") {
      startCooldown(Math.max(RESEND_COOLDOWN_S, retryAfterSeconds(err) ?? 0));
      return toast.error(a.rateLimited);
    }
    if (kind === "invalidCode") return toast.error(a.invalidCode);
    if (kind === "offline") return toast.error(m.offline);
    toast.error(err instanceof Error ? err.message : String(err));
  };

  const send = async () => {
    if (!canStart() || wait > 0) return;
    if (!EMAIL.test(email.trim())) return toast.error(a.invalidEmail);
    setWorking(true);
    try {
      await sendEmailCode(email);
      setSentTo(email.trim());
      setCode("");
      startCooldown(RESEND_COOLDOWN_S);
    } catch (err) {
      fail(err);
    } finally {
      setWorking(false);
    }
  };

  const verify = async () => {
    if (!sentTo || !canStart()) return;
    setWorking(true);
    try {
      await signIn(() => verifyEmailCode(sentTo, code));
      haptic("success");
    } catch (err) {
      fail(err);
    } finally {
      setWorking(false);
    }
  };

  if (!open) {
    return (
      <Button variant="outline" className="h-12 w-full gap-2.5 rounded-xl" disabled={busy} onClick={() => canStart() && setOpen(true)}>
        <Mail className="size-4" />
        {a.emailSignIn}
      </Button>
    );
  }

  return (
    <div className="space-y-2 rounded-xl bg-bg-subtle p-3">
      {!sentTo ? (
        <>
          <Input
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder={a.emailPlaceholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && void send()}
          />
          <Button className="w-full" disabled={working || busy || !email.trim() || wait > 0} onClick={() => void send()}>
            {wait > 0 ? fmt(a.resendIn, { s: wait }) : a.sendCode}
          </Button>
        </>
      ) : (
        <>
          <p className="text-xs text-muted">{fmt(a.codeSent, { email: sentTo })}</p>
          <Input
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={MAX_CODE}
            placeholder={a.codePlaceholder}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
            onKeyDown={(e) => e.key === "Enter" && void verify()}
          />
          <Button className="w-full" disabled={working || busy || code.length < MIN_CODE || code.length > MAX_CODE} onClick={() => void verify()}>
            {a.verifyCode}
          </Button>
          <p className="text-[11px] text-subtle">{a.linkHint}</p>
          <button
            type="button"
            className="block w-full text-center text-[11px] text-subtle underline disabled:no-underline disabled:opacity-60"
            disabled={working || busy || wait > 0}
            onClick={() => void send()}
          >
            {wait > 0 ? fmt(a.resendIn, { s: wait }) : a.resend}
          </button>
          <button type="button" className="block w-full text-center text-[11px] text-subtle underline" onClick={() => setSentTo(null)}>
            {a.changeEmail}
          </button>
        </>
      )}
    </div>
  );
}
