import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Languages used on the in-app privacy / subscription-terms screens. */
export type PolicyLang = "az" | "en" | "zh";

const OPTIONS: { id: PolicyLang; label: string }[] = [
  { id: "az", label: "AZ" },
  { id: "en", label: "EN" },
  { id: "zh", label: "简体中文" },
];

/** Prefer Simplified Chinese when the device is set to Chinese (AppGallery review). */
export function defaultPolicyLang(appLang: Lang): PolicyLang {
  try {
    const nav = typeof navigator !== "undefined" ? navigator.language || "" : "";
    if (/^zh\b/i.test(nav)) return "zh";
  } catch {
    /* ignore */
  }
  return appLang === "az" ? "az" : "en";
}

export function PolicyLangSwitch({
  value,
  onChange,
}: {
  value: PolicyLang;
  onChange: (lang: PolicyLang) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5" role="group" aria-label="Language">
      {OPTIONS.map((o) => (
        <button
          key={o.id}
          type="button"
          lang={o.id === "zh" ? "zh-CN" : o.id}
          onClick={() => onChange(o.id)}
          className={cn(
            "rounded-full px-2.5 py-1 text-xs font-medium",
            value === o.id ? "bg-primary text-white" : "bg-bg-subtle text-muted",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
