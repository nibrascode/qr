import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { IS_HUAWEI } from "../config";
import { openUrl } from "../links";
import { PolicyLangSwitch, defaultPolicyLang, type PolicyLang } from "../policy-lang";
import { useSubsM } from "../strings-store";
import { useComplianceM } from "../strings-compliance";
import { ScreenTitle } from "../ui";

/** Bundled subscription terms (works offline), linked from the paywall. */
export function TermsScreen() {
  const { lang } = useI18n();
  const [view, setView] = useState<PolicyLang>(() => defaultPolicyLang(lang));
  const s = useSubsM(IS_HUAWEI, view);
  const c = useComplianceM();
  return (
    <div className="space-y-3 px-4 py-4" dir="ltr" lang={view === "zh" ? "zh-CN" : view}>
      <ScreenTitle>{s.terms}</ScreenTitle>
      <PolicyLangSwitch value={view} onChange={setView} />
      <p className="text-xs text-subtle">{s.termsUpdated}</p>
      {s.termsBody.map((p) =>
        /^\d+\.\s/.test(p) ? (
          <h2 key={p} className="pt-2 font-display text-base font-semibold">
            {p}
          </h2>
        ) : (
          <p key={p} className="text-sm leading-relaxed text-muted">
            {p}
          </p>
        ),
      )}
      <p className="text-sm leading-relaxed text-muted">{s.cancel}</p>
      <p className="text-sm leading-relaxed text-muted">{view === "zh" ? "开发者：Mahir Aliyev" : c.developer} · nibrascode@gmail.com</p>
      <Button variant="outline" className="mt-2 w-full gap-2" onClick={() => void openUrl("https://www.nibrascode.com/terms")}>
        <ExternalLink className="size-4" /> nibrascode.com/terms
      </Button>
    </div>
  );
}
