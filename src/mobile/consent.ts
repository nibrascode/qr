/**
 * Privacy-policy consent (AppGallery guidelines 7.5 / 7.6, privacy FAQ 1.6–1.8).
 *
 * - First launch: a pop-up with the policy link and explicit Agree / Disagree
 *   (nothing pre-selected). Until the user agrees, the app does NOT start any
 *   personal-data processing: no Supabase session restore, no HMS IAP / RevenueCat,
 *   no AppGallery update check (the native side no longer runs it in onCreate).
 * - Disagree → basic offline mode (create / design / scan on the device), so the
 *   core service is not refused (7.16). Sign-in, Pro and cloud features ask again.
 * - Withdraw at any time in Account › Privacy (7.6).
 *
 * Bump POLICY_VERSION when the privacy policy changes materially: everyone is asked again.
 */
import { create } from "zustand";
import { Capacitor } from "@capacitor/core";
import { Preferences } from "@capacitor/preferences";
import { IS_HUAWEI } from "./config";

export const POLICY_VERSION = "2026-12-04";
const KEY = "qr.privacy-consent";

export type ConsentStatus = "unknown" | "agreed" | "declined";

type ConsentState = {
  loaded: boolean;
  status: ConsentStatus;
  /** Consent dialog requested again (e.g. from sign-in / paywall in basic mode). */
  prompt: boolean;
  load: () => Promise<void>;
  agree: () => Promise<void>;
  decline: () => Promise<void>;
  withdraw: () => Promise<void>;
  ask: () => void;
  dismiss: () => void;
};

let afterAgree: (() => void) | null = null;

/** Called once when consent becomes "agreed" (app start or later). Set by the app shell. */
export function onConsentAgreed(fn: () => void) {
  afterAgree = fn;
}

async function save(status: ConsentStatus) {
  await Preferences.set({ key: KEY, value: JSON.stringify({ status, version: POLICY_VERSION, at: new Date().toISOString() }) });
}

export const useConsent = create<ConsentState>((set, get) => ({
  loaded: false,
  status: "unknown",
  prompt: false,
  load: async () => {
    let status: ConsentStatus = "unknown";
    try {
      const raw = (await Preferences.get({ key: KEY })).value;
      const v = raw ? (JSON.parse(raw) as { status?: string; version?: string }) : null;
      if (v && v.version === POLICY_VERSION && (v.status === "agreed" || v.status === "declined")) status = v.status;
    } catch {
      /* treat as unknown */
    }
    set({ status, loaded: true });
    if (status === "agreed") afterAgree?.();
  },
  agree: async () => {
    const was = get().status;
    set({ status: "agreed", prompt: false });
    await save("agreed");
    if (was !== "agreed") afterAgree?.();
  },
  decline: async () => {
    set({ status: "declined", prompt: false });
    await save("declined");
  },
  withdraw: async () => {
    set({ status: "declined", prompt: false });
    await save("declined");
  },
  ask: () => set({ prompt: true }),
  dismiss: () => set({ prompt: false }),
}));

export const hasConsent = () => useConsent.getState().status === "agreed";

/** Huawei build: AppGallery Kit update check, only after consent, once per launch. */
export async function checkAppUpdateAfterConsent(): Promise<void> {
  if (!IS_HUAWEI || Capacitor.getPlatform() !== "android") return;
  try {
    const { HuaweiIap } = await import("./huawei-iap");
    await HuaweiIap.checkAppUpdate();
  } catch {
    /* no HMS Core / offline: never block the app */
  }
}
