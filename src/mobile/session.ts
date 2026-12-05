import { create } from "zustand";
import { Preferences } from "@capacitor/preferences";
import { toast } from "sonner";
import type { Plan } from "@/lib/qr/types";
import {
  completeAuthDeepLink,
  currentSession,
  signInWithGoogle,
  signOut as backendSignOut,
  deleteAccount as backendDeleteAccount,
  supabase,
  toMobileUser,
  verifyEntitlement,
  type MobileUser,
} from "./backend";
import { backendConfigured, IS_HUAWEI } from "./config";
import {
  configurePurchases,
  getProInfo,
  identify,
  resetIdentity,
  type ProInfo,
} from "./purchases";
import { LIMITS } from "./storage";
import { syncCodes } from "./sync";

const SERVER_PRO_KEY = "qr.server-pro";

type SessionState = {
  user: MobileUser | null;
  /** Pro from RevenueCat (store purchase, cached by the SDK, works offline). */
  storePro: ProInfo | null;
  /** Pro as last confirmed by our server (RevenueCat REST v2), cached locally. */
  serverPro: boolean;
  ready: boolean;
  busy: boolean;
  syncing: boolean;
  lastSync: number | null;
  init: () => Promise<void>;
  /** Google by default; pass another sign-in (e.g. email code) to reuse the same post-sign-in steps. */
  signIn: (via?: () => Promise<MobileUser>) => Promise<void>;
  /** Huawei build: completes sign-in from the email link deep link. */
  signInWithLink: (url: string) => Promise<void>;
  signOut: () => Promise<void>;
  /** Deletes the account on the server, then signs out locally. */
  deleteAccount: () => Promise<void>;
  setStorePro: (p: ProInfo) => void;
  refreshServerPro: () => Promise<void>;
  sync: () => Promise<void>;
};

let initOnce: Promise<void> | null = null;

class LinkIgnored extends Error {}

async function listenForEmailLinks(onUrl: (url: string) => void): Promise<void> {
  try {
    const { App } = await import("@capacitor/app");
    await App.addListener("appUrlOpen", ({ url }) => onUrl(url));
    const launch = await App.getLaunchUrl();
    if (launch?.url) onUrl(launch.url);
  } catch {
    /* web preview: no deep links */
  }
}

export const useSession = create<SessionState>((set, get) => ({
  user: null,
  storePro: null,
  serverPro: false,
  ready: false,
  busy: false,
  syncing: false,
  lastSync: null,

  init: () => {
    initOnce ??= (async () => {
      const cachedServerPro = (await Preferences.get({ key: SERVER_PRO_KEY })).value === "1";
      const session = backendConfigured ? await currentSession() : null;
      const user = session?.user ? toMobileUser(session.user) : null;
      set({ user, serverPro: user ? cachedServerPro : false, ready: true });

      if (backendConfigured) {
        supabase().auth.onAuthStateChange((event, s) => {
          if (event === "SIGNED_OUT") set({ user: null, serverPro: false });
          else if (s?.user) set({ user: toMobileUser(s.user) });
        });
      }

      // Huawei build: the link in the sign-in email opens the app through
      // com.nibras.qr://auth-callback (custom scheme, works without Google Play services).
      if (backendConfigured && IS_HUAWEI) void listenForEmailLinks((url) => get().signInWithLink(url));

      const ok = await configurePurchases(user?.id ?? null, (p) => get().setStorePro(p));
      if (ok) {
        try {
          get().setStorePro(await getProInfo());
        } catch {
          /* offline before the first fetch */
        }
      }
      if (user) {
        void get().refreshServerPro().then(() => get().sync());
      }
    })();
    return initOnce;
  },

  setStorePro: (p) => set({ storePro: p }),

  refreshServerPro: async () => {
    if (!get().user) return;
    const res = await verifyEntitlement();
    if (!res) return; // offline: keep cache
    set({ serverPro: res.pro });
    await Preferences.set({ key: SERVER_PRO_KEY, value: res.pro ? "1" : "0" });
  },

  sync: async () => {
    const { user, syncing } = get();
    if (!user || syncing || !isPro(get())) return;
    set({ syncing: true });
    try {
      await syncCodes(user.id);
      set({ lastSync: Date.now() });
    } catch (err) {
      console.warn("sync failed", err);
    } finally {
      set({ syncing: false });
    }
  },

  signInWithLink: async (url) => {
    if (get().busy) return;
    try {
      await get().signIn(async () => {
        const u = await completeAuthDeepLink(url);
        if (!u) throw new LinkIgnored();
        return u;
      });
    } catch (err) {
      if (err instanceof LinkIgnored) return;
      console.warn("email link sign-in failed", err);
      toast.error(err instanceof Error ? err.message : String(err));
    }
  },

  signIn: async (via) => {
    set({ busy: true });
    try {
      const user = await (via ?? signInWithGoogle)();
      set({ user });
      try {
        get().setStorePro(await identify(user.id));
      } catch {
        /* RevenueCat unavailable */
      }
      await get().refreshServerPro();
      void get().sync();
    } finally {
      set({ busy: false });
    }
  },

  signOut: async () => {
    set({ busy: true });
    try {
      await backendSignOut();
      try {
        get().setStorePro(await resetIdentity());
      } catch {
        set({ storePro: null });
      }
      await Preferences.remove({ key: SERVER_PRO_KEY });
      set({ user: null, serverPro: false });
    } finally {
      set({ busy: false });
    }
  },

  deleteAccount: async () => {
    set({ busy: true });
    try {
      await backendDeleteAccount();
    } finally {
      set({ busy: false });
    }
    await get().signOut();
  },
}));

function isPro(s: Pick<SessionState, "storePro" | "serverPro">): boolean {
  return Boolean(s.storePro?.pro) || s.serverPro;
}

export const useIsPro = () => useSession(isPro);

/** The app has one paid level: RevenueCat `nibras_qr_pro` → "premium" limits. */
export function usePlan(): Plan {
  return useIsPro() ? "premium" : "free";
}

export function useLimits() {
  return useIsPro() ? LIMITS.pro : LIMITS.free;
}
