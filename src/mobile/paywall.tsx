import { useEffect, useMemo, useState } from "react";
import {
  BarChart3,
  Barcode,
  Check,
  Cloud,
  Crown,
  FileDown,
  Layers,
  Palette,
  RefreshCcw,
  Sparkles,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { IS_HUAWEI } from "./config";
import { haptic } from "./haptics";
import { useConsent } from "./consent";
import { buy, getPackages, manageSubscriptions, purchasesAvailable, restore, type StorePackage } from "./purchases";
import { purchaseErrorMessage } from "./purchase-errors";
import { useComplianceM } from "./strings-compliance";
import { useNav } from "./nav";
import { useIsPro, useSession } from "./session";
import { LIMITS } from "./storage";
import { fmt } from "./strings";
import { usePlanLabels, useSubsM } from "./strings-store";
import { usePaywall } from "./ui";
import { useM } from "./use-m";

// WEEKLY only exists in the Huawei build (Play order unchanged).
const ORDER: Record<string, number> = { ANNUAL: 0, MONTHLY: 1, WEEKLY: 2, LIFETIME: 3 };

export function Paywall() {
  const m = useM();
  const plans = usePlanLabels();
  const subs = useSubsM(IS_HUAWEI);
  const { open, hide } = usePaywall();
  const { t } = useI18n();
  const isPro = useIsPro();
  const { user, setStorePro, refreshServerPro } = useSession();
  const [pkgs, setPkgs] = useState<StorePackage[] | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [loadError, setLoadError] = useState<string | null>(null);
  const [loadCode, setLoadCode] = useState<string | number | null>(null);
  const [attempt, setAttempt] = useState(0);
  const c = useComplianceM();
  const consent = useConsent((st) => st.status);
  const askConsent = useConsent((st) => st.ask);
  // Explicit consent to automatic renewal, never pre-ticked (AppGallery 6.2).
  const [renewOk, setRenewOk] = useState(false);
  const [renewHint, setRenewHint] = useState(false);

  // Load on every open (and on retry) — never keep an empty result forever.
  // Store SDKs are only used after the privacy policy was accepted.
  useEffect(() => {
    if (!open) return;
    setRenewOk(false);
    setRenewHint(false);
    if (consent !== "agreed") return;
    let alive = true;
    setPkgs(null);
    setLoadError(null);
    setLoadCode(null);
    void getPackages().then(({ packages, error, errorCode }) => {
      if (!alive) return;
      const sorted = [...packages].sort((a, b) => (ORDER[a.packageType] ?? 9) - (ORDER[b.packageType] ?? 9));
      setPkgs(sorted);
      setLoadError(sorted.length ? null : error);
      setLoadCode(sorted.length ? null : (errorCode ?? null));
      setSelected(sorted.find((p) => p.packageType === "ANNUAL")?.identifier ?? sorted[0]?.identifier ?? null);
    });
    return () => {
      alive = false;
    };
  }, [open, attempt, consent]);

  const monthly = pkgs?.find((p) => p.packageType === "MONTHLY");
  const savings = useMemo(() => {
    const y = pkgs?.find((p) => p.packageType === "ANNUAL");
    if (!y || !monthly || !monthly.product.price) return null;
    const pct = Math.round((1 - y.product.price / (monthly.product.price * 12)) * 100);
    return pct > 0 ? pct : null;
  }, [pkgs, monthly]);

  if (!open) return null;

  const features = [
    { icon: Sparkles, text: m.rDynamic },
    { icon: BarChart3, text: m.rStats },
    { icon: Palette, text: m.rDesign },
    { icon: Layers, text: m.rBatch },
    { icon: Barcode, text: m.rBarcode },
    { icon: Cloud, text: m.rCloud },
    { icon: FileDown, text: m.rExport },
  ];
  const rows: [string, string | boolean, string | boolean][] = [
    [m.rSaved, String(LIMITS.free.saved), m.unlimited],
    [m.rHistory, String(LIMITS.free.history), m.unlimited],
    [m.rDynamic, false, true],
    [m.rStats, false, true],
    [m.rDesign, false, true],
    [m.rTemplates, false, true],
    [m.rBatch, false, true],
    [m.rBarcode, false, true],
    [m.rBatchScan, false, true],
    [m.rCloud, false, true],
    [m.rExport, false, true],
  ];

  const label = (p: StorePackage) =>
    p.packageType === "ANNUAL"
      ? m.yearly
      : p.packageType === "MONTHLY"
        ? m.monthly
        : p.packageType === "LIFETIME"
          ? m.lifetime
          : p.packageType === "WEEKLY"
            ? plans.weekly
            : p.product.title.replace(/\s*\(.*\)\s*$/, "") || p.identifier;

  const purchase = async () => {
    const pkg = pkgs?.find((p) => p.identifier === selected);
    if (!pkg) return;
    if (!renewOk) {
      haptic("error");
      setRenewHint(true);
      toast.error(c.renewMustAgree);
      return;
    }
    setBusy(true);
    try {
      const res = await buy(pkg);
      if (res === "cancelled") return;
      setStorePro(res);
      if (res.pro) {
        haptic("success");
        toast.success(m.purchaseDone);
        void refreshServerPro();
        hide();
      }
    } catch (err) {
      const msg = purchaseErrorMessage(err, c);
      if (!msg) return;
      haptic("error");
      toast.error(msg);
    } finally {
      setBusy(false);
    }
  };

  const doRestore = async () => {
    setBusy(true);
    try {
      const res = await restore();
      setStorePro(res);
      if (res.pro) {
        haptic("success");
        toast.success(m.restored);
        hide();
      } else toast.message(m.nothingToRestore);
    } catch (err) {
      const msg = purchaseErrorMessage(err, c);
      if (msg) toast.error(msg);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto bg-bg animate-in fade-in slide-in-from-bottom-6 duration-300">
      <div className="hero-gradient relative overflow-hidden px-5 pt-[calc(env(safe-area-inset-top)+1rem)] pb-8 text-white">
        <button
          type="button"
          onClick={hide}
          aria-label={m.close}
          className="absolute end-4 top-[calc(env(safe-area-inset-top)+0.75rem)] grid size-9 place-items-center rounded-full bg-white/15 backdrop-blur"
        >
          <X className="size-5" />
        </button>
        <div className="float-slow mx-auto mt-6 grid size-20 place-items-center rounded-3xl pro-gradient shadow-2xl shadow-fuchsia-500/40">
          <Crown className="size-10" />
        </div>
        <h2 className="mt-5 text-center font-display text-3xl font-extrabold">{m.pwTitle}</h2>
        <p className="mx-auto mt-2 max-w-sm text-center text-sm text-white/80">{m.pwSubtitle}</p>
      </div>

      <div className="mx-auto max-w-xl space-y-6 px-5 pt-5 pb-[calc(env(safe-area-inset-bottom)+2rem)]">
        <ul className="grid grid-cols-1 gap-2.5">
          {features.map((f, i) => (
            <li
              key={f.text}
              className="flex items-center gap-3 animate-in fade-in slide-in-from-left-4 fill-mode-both"
              style={{ animationDelay: `${80 + i * 60}ms`, animationDuration: "400ms" }}
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary">
                <f.icon className="size-5" />
              </span>
              <span className="text-sm font-medium">{f.text}</span>
            </li>
          ))}
        </ul>

        {isPro ? (
          <div className="rounded-2xl pro-gradient p-4 text-center font-semibold text-white">{m.proActive} ✓</div>
        ) : consent !== "agreed" ? (
          <div className="space-y-3 rounded-2xl bg-bg-subtle p-4 text-sm">
            <p>{c.needConsent}</p>
            <Button className="w-full" onClick={askConsent}>
              {c.giveConsent}
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {pkgs === null && <div className="h-40 animate-pulse rounded-2xl bg-bg-subtle" />}
            {pkgs?.length === 0 && (
              <div className="space-y-3 rounded-2xl bg-bg-subtle p-4 text-sm text-muted">
                <p>
                  {!purchasesAvailable()
                    ? m.storeUnavailable
                    : IS_HUAWEI && loadCode !== null
                      ? purchaseErrorMessage({ code: loadCode }, c) || m.noPackages
                      : m.noPackages}
                </p>
                {purchasesAvailable() && (
                  <Button size="sm" variant="secondary" onClick={() => setAttempt((n) => n + 1)}>
                    <RefreshCcw /> {m.retry}
                  </Button>
                )}
                {loadError && loadError !== "store-unavailable" && (
                  <p className="font-mono text-[10px] break-all text-subtle">{IS_HUAWEI ? "IAP" : "RC"}: {loadError}</p>
                )}
              </div>
            )}
            {pkgs?.map((p) => {
              const isYear = p.packageType === "ANNUAL";
              const active = selected === p.identifier;
              return (
                <button
                  key={p.identifier}
                  type="button"
                  onClick={() => {
                    haptic("tap");
                    setSelected(p.identifier);
                  }}
                  className={cn(
                    "press relative w-full rounded-2xl p-4 text-start transition-all",
                    active ? "bg-primary/10 ring-2 ring-primary" : "bg-bg-elevated shadow-[var(--shadow-border)]",
                  )}
                >
                  {isYear && (
                    <span className="shimmer absolute -top-2.5 end-4 rounded-full pro-gradient px-2.5 py-0.5 text-[10px] font-bold text-white uppercase">
                      {m.bestValue}
                      {savings ? ` · −${savings}%` : ""}
                    </span>
                  )}
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold">{label(p)}</p>
                      <p className="text-xs text-muted">
                        {p.packageType === "LIFETIME"
                          ? m.oneTime
                          : isYear
                            ? [p.product.pricePerMonthString ? fmt(m.perMonthApprox, { price: p.product.pricePerMonthString }) : null, c.perYearRenew]
                                .filter(Boolean)
                                .join(" · ")
                            : p.packageType === "MONTHLY"
                              ? c.perMonthRenew
                              : ""}
                      </p>
                    </div>
                    <p className="font-display text-lg font-bold tabular-nums">{p.product.priceString}</p>
                  </div>
                </button>
              );
            })}
            {!user && pkgs && pkgs.length > 0 && <p className="text-xs text-subtle">{m.signInTip}</p>}
            {pkgs && pkgs.length > 0 && (
              <>
                {/* Auto-renewal disclosure shown BEFORE the buy button (AppGallery 6.2 / 6.3). */}
                <p className="text-[12px] leading-relaxed text-muted">
                  {subs.autoRenew} {subs.cancel}
                </p>
                <label
                  className={cn(
                    "flex items-start gap-3 rounded-xl p-3 text-[13px] leading-snug",
                    renewHint && !renewOk ? "bg-red-500/10 ring-1 ring-red-500/60" : "bg-bg-subtle",
                  )}
                >
                  <input
                    type="checkbox"
                    className="mt-0.5 size-5 shrink-0 accent-[var(--color-primary)]"
                    checked={renewOk}
                    onChange={(e) => {
                      setRenewOk(e.target.checked);
                      if (e.target.checked) setRenewHint(false);
                    }}
                  />
                  <span>
                    {c.renewAgree}{" "}
                    <button
                      type="button"
                      className="font-semibold text-primary underline"
                      onClick={(e) => {
                        e.preventDefault();
                        hide();
                        useNav.getState().open("terms");
                      }}
                    >
                      {subs.terms}
                    </button>
                  </span>
                </label>
              </>
            )}
            <Button
              className="shimmer h-13 w-full rounded-2xl pro-gradient text-base font-bold text-white"
              disabled={busy || !selected}
              onClick={() => void purchase()}
            >
              {m.continue}
            </Button>
            <div className="flex items-center justify-center gap-4">
              <Button variant="ghost" size="sm" disabled={busy || !purchasesAvailable()} onClick={() => void doRestore()}>
                <RefreshCcw /> {m.restore}
              </Button>
              {IS_HUAWEI && purchasesAvailable() && (
                <Button
                  variant="ghost"
                  size="sm"
                  disabled={busy}
                  onClick={() =>
                    void manageSubscriptions().catch((err) => {
                      const msg = purchaseErrorMessage(err, c);
                      if (msg) toast.error(msg);
                    })
                  }
                >
                  {c.manage}
                </Button>
              )}
            </div>
            <p className="text-center text-[11px] leading-relaxed text-subtle">{m.legal}</p>
            <div className="flex items-center justify-center gap-4 text-[11px] text-subtle">
              <button
                type="button"
                className="underline"
                onClick={() => {
                  hide();
                  useNav.getState().open("terms");
                }}
              >
                {subs.terms}
              </button>
              <span aria-hidden>·</span>
              <button
                type="button"
                className="underline"
                onClick={() => {
                  hide();
                  useNav.getState().open("privacy");
                }}
              >
                {t.legal.privacy}
              </button>
            </div>
          </div>
        )}

        <section>
          <h3 className="mb-2 font-display text-base font-semibold">{m.compare}</h3>
          <div className="overflow-hidden rounded-2xl bg-bg-elevated shadow-[var(--shadow-border)]">
            <div className="grid grid-cols-[1fr_4.5rem_4.5rem] bg-bg-subtle px-4 py-2 text-xs font-semibold">
              <span />
              <span className="text-center text-muted">{m.free}</span>
              <span className="pro-text text-center">{m.pro}</span>
            </div>
            {rows.map(([name, free, pro]) => (
              <div key={name} className="grid grid-cols-[1fr_4.5rem_4.5rem] items-center border-t border-border px-4 py-2.5 text-sm">
                <span className="pe-2">{name}</span>
                <Cell v={free} />
                <Cell v={pro} pro />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function Cell({ v, pro }: { v: string | boolean; pro?: boolean }) {
  if (typeof v === "string") return <span className={cn("text-center text-xs font-semibold", pro && "text-primary")}>{v}</span>;
  return v ? (
    <Check className={cn("mx-auto size-4", pro ? "text-primary" : "text-muted")} />
  ) : (
    <span className="text-center text-subtle">—</span>
  );
}
