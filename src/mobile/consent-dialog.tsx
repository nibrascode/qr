import { useState } from "react";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useConsent } from "./consent";
import { PrivacyScreen } from "./screens/privacy";
import { TermsScreen } from "./screens/terms";
import { useConsentM } from "./strings-compliance";

/**
 * Privacy-policy pop-up (first launch, and again when a basic-mode user wants
 * sign-in / Pro / cloud). Explicit "Agree" / "Disagree"; nothing is pre-selected
 * and no data is processed before "Agree" (AppGallery 7.5, privacy FAQ 1.6–1.8).
 * The full policy and terms open inside the dialog (bundled, work offline).
 */
export function ConsentDialog({ dismissible = false }: { dismissible?: boolean }) {
  const c = useConsentM();
  const { agree, decline, dismiss } = useConsent();
  const [view, setView] = useState<"summary" | "declined" | "policy" | "terms">("summary");

  if (view === "policy" || view === "terms") {
    return (
      <div className="fixed inset-0 z-[90] overflow-y-auto bg-bg pt-[env(safe-area-inset-top)] pb-[calc(env(safe-area-inset-bottom)+5.5rem)]">
        <button type="button" onClick={() => setView("summary")} className="mx-4 mt-3 flex items-center gap-1 text-sm text-muted">
          <ArrowLeft className="size-4 rtl:rotate-180" /> {c.back}
        </button>
        <div className="mx-auto max-w-xl">{view === "policy" ? <PrivacyScreen /> : <TermsScreen />}</div>
        <div className="fixed inset-x-0 bottom-0 grid grid-cols-2 gap-2 border-t border-border bg-bg px-4 pt-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)]">
          <Button variant="outline" className="h-12 rounded-xl" onClick={() => setView("declined")}>
            {c.disagree}
          </Button>
          <Button className="h-12 rounded-xl" onClick={() => void agree()}>
            {c.agree}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consent-title"
      className="fixed inset-0 z-[90] flex items-end justify-center bg-black/60 p-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] sm:items-center"
      lang={c.zh ? "zh-CN" : undefined}
    >
      <div className="flex max-h-[88dvh] w-full max-w-md flex-col rounded-3xl bg-bg-elevated p-5 shadow-2xl">
        {view === "summary" ? (
          <>
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-primary/15 text-primary">
                <ShieldCheck className="size-5" />
              </span>
              <h2 id="consent-title" className="font-display text-xl font-bold">
                {c.title}
              </h2>
            </div>
            <div className="mt-3 flex-1 space-y-2 overflow-y-auto text-[15px] leading-relaxed text-fg">
              <p>{c.intro}</p>
              <ul className="list-disc space-y-1.5 ps-5">
                {c.bullets.map((b, i) => (
                  <li key={b} className={i === 0 || i === 1 ? "font-semibold" : undefined}>
                    {b}
                  </li>
                ))}
              </ul>
              <p>{c.outro}</p>
              <p className="flex flex-wrap gap-x-4 gap-y-1 pt-1">
                <button type="button" className="font-semibold text-primary underline" onClick={() => setView("policy")}>
                  {c.readPolicy}
                </button>
                <button type="button" className="font-semibold text-primary underline" onClick={() => setView("terms")}>
                  {c.readTerms}
                </button>
              </p>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button variant="outline" className="h-12 rounded-xl" onClick={() => setView("declined")}>
                {c.disagree}
              </Button>
              <Button className="h-12 rounded-xl" onClick={() => void agree()}>
                {c.agree}
              </Button>
            </div>
          </>
        ) : (
          <>
            <h2 id="consent-title" className="font-display text-xl font-bold">
              {c.declinedTitle}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{c.declinedBody}</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button variant="outline" className="h-12 rounded-xl" onClick={() => setView("summary")}>
                {c.back}
              </Button>
              <Button
                variant="secondary"
                className="h-12 rounded-xl"
                onClick={() => {
                  if (dismissible) dismiss();
                  else void decline();
                }}
              >
                {c.useBasic}
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
