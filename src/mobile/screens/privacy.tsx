import { useMemo, useState } from "react";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { IS_HUAWEI } from "../config";
import { HUAWEI_PRIVACY, HUAWEI_PRIVACY_URL } from "../privacy-huawei";
import { QR_PRIVACY, QR_PRIVACY_URL, QR_PRIVACY_URL_ZH } from "../privacy-text";
import { openUrl } from "../links";
import { PolicyLangSwitch, defaultPolicyLang, type PolicyLang } from "../policy-lang";
import { ScreenTitle } from "../ui";
import { useM } from "../use-m";

/**
 * Bundled privacy policy: works offline. AZ, EN, or 简体中文 (required by AppGallery).
 * Huawei build: the AppGallery policy (src/mobile/privacy-huawei.ts), identical to
 * the hosted store/huawei/privacy-policy.html.
 */
export function PrivacyScreen() {
  const { lang, t } = useI18n();
  const m = useM();
  const [view, setView] = useState<PolicyLang>(() => defaultPolicyLang(lang));
  const policy = useMemo(() => (IS_HUAWEI ? HUAWEI_PRIVACY[view] : QR_PRIVACY[view]), [view]);
  const webUrl = IS_HUAWEI ? `${HUAWEI_PRIVACY_URL}#${view}` : view === "zh" ? QR_PRIVACY_URL_ZH : QR_PRIVACY_URL;
  const title = view === "zh" ? "隐私政策" : t.legal.privacy;
  const webLabel = view === "zh" ? "在网站上查看" : m.privacyWeb;

  return (
    <div className="space-y-3 px-4 py-4" dir="ltr" lang={view === "zh" ? "zh-CN" : view}>
      <ScreenTitle>{title}</ScreenTitle>
      <PolicyLangSwitch value={view} onChange={setView} />
      <h2 className="font-display text-lg font-bold">{policy.title}</h2>
      <p className="text-xs text-subtle">{policy.updated}</p>
      {policy.paragraphs.map((p) =>
        /^\d+\.\s/.test(p) ? (
          <h2 key={p} className="pt-2 font-display text-base font-semibold">
            {p}
          </h2>
        ) : (
          <p
            key={p}
            className={cn(
              "text-[15px] leading-relaxed",
              p.startsWith("!") ? "font-bold text-fg" : "text-muted",
              p.startsWith("• ") && "ps-3",
            )}
          >
            {p.replace(/^!/, "")}
          </p>
        ),
      )}
      <Button variant="outline" className="mt-2 w-full gap-2" onClick={() => void openUrl(webUrl)}>
        <ExternalLink className="size-4" /> {webLabel}
      </Button>
    </div>
  );
}
