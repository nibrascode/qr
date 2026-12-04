import { IS_HUAWEI } from "./config";
import { iapErrorKind } from "./huawei-pro";
import type { complianceDict } from "./strings-compliance";

type Dict = ReturnType<typeof complianceDict>;

/** Numeric/string store error code carried by an error (HuaweiIap rejects use `code`). */
export function errorCode(err: unknown): string | number | null {
  const c = (err as { code?: unknown } | null)?.code;
  return typeof c === "number" || typeof c === "string" ? c : null;
}

/**
 * User-facing purchase / restore error. Huawei build: a clear, localised
 * message per HMS IAP code (never a raw SDK string). Play build: the store text.
 */
export function purchaseErrorMessage(err: unknown, c: Dict): string {
  if (IS_HUAWEI) {
    const code = errorCode(err);
    const kind = iapErrorKind(code);
    if (kind === "cancelled" || kind === "owned") return "";
    return c.iap[kind].replace("{code}", code === null ? "?" : String(code));
  }
  return err instanceof Error ? err.message : String(err);
}
