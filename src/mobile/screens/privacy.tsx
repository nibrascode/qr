import { useMemo, useState } from "react";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { IS_HUAWEI } from "../config";
import { huaweiPolicy, QR_PRIVACY, QR_PRIVACY_URL, QR_PRIVACY_URL_ZH } from "../privacy-text";
import { openUrl } from "../links";
import { PolicyLangSwitch, defaultPolicyLang, type PolicyLang } from "../policy-lang";
import { ScreenTitle } from "../ui";
import { useM } from "../use-m";

/** Bundled privacy policy: works offline. AZ, EN, or 简体中文 (required by AppGallery). */
export function PrivacyScreen() {
  const { lang, t } = useI18n();
  const m = useM();
  const [view, setView] = useState<PolicyLang>(() => defaultPolicyLang(lang));
  const policy = useMemo(() => {
    const base = QR_PRIVACY[view];
    return IS_HUAWEI ? huaweiPolicy(base, view) : base;
  }, [view]);
  const webUrl = view === "zh" ? QR_PRIVACY_URL_ZH : QR_PRIVACY_URL;
  const title = view === "zh" ? "隐私政策" : t.legal.privacy;
  const webLabel = view === "zh" ? "在网站上查看" : m.privacyWeb;

  return (
    <div className="space-y-3 px-4 py-4" dir="ltr" lang={view === "zh" ? "zh-CN" : view}>
      <ScreenTitle>{title}</ScreenTitle>
      <PolicyLangSwitch value={view} onChange={setView} />
      <p className="text-xs text-subtle">{policy.updated}</p>
      {policy.paragraphs.map((p) =>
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
      <Button variant="outline" className="mt-2 w-full gap-2" onClick={() => void openUrl(webUrl)}>
        <ExternalLink className="size-4" /> {webLabel}
      </Button>
    </div>
  );
}
