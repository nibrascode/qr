import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IS_HUAWEI } from "../config";
import { openUrl } from "../links";
import { useSubsM } from "../strings-store";
import { ScreenTitle } from "../ui";

/** Bundled subscription terms (works offline), linked from the paywall. */
export function TermsScreen() {
  const s = useSubsM(IS_HUAWEI);
  return (
    <div className="space-y-3 px-4 py-4">
      <ScreenTitle>{s.terms}</ScreenTitle>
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
      <Button variant="outline" className="mt-2 w-full gap-2" onClick={() => void openUrl("https://www.nibrascode.com/terms")}>
        <ExternalLink className="size-4" /> nibrascode.com/terms
      </Button>
    </div>
  );
}
