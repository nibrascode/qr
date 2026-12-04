import type { CapacitorConfig } from "@capacitor/cli";

/**
 * Nibras QR native app (Android; iOS later).
 *
 * The whole UI is BUNDLED in the app: `npm run build:mobile` builds the
 * client-only mobile app (`src/mobile`, `vite.mobile.config.ts`) into
 * `mobile/dist`, which Capacitor copies into the APK/AAB. Create, design,
 * templates, scanning (ML Kit, offline), saved codes and export work without a
 * network. A backend is only used for sign-in / plan (see `src/mobile/api.ts`,
 * `VITE_API_BASE_URL`). No `server.url`: the app never loads a remote site.
 */
/**
 * HUAWEI AppGallery build (`VITE_STORE=huawei npx cap sync android`): leave the
 * Google-only native plugins out of the APK. RevenueCat brings Google Play
 * Billing + Amazon IAP and social-login brings Google Play services sign-in
 * (plus USE_CREDENTIALS / USE_BIOMETRIC / USE_FINGERPRINT permissions). The
 * Huawei build uses HMS IAP and browser sign-in instead, so these are dead code
 * there and only add permissions/SDKs reviewers must check (AppGallery 7.9 / 7.16).
 * The Play build (default) syncs every plugin, as before.
 */
const HUAWEI_PLUGINS = [
  "@capacitor-mlkit/barcode-scanning",
  "@capacitor/app",
  "@capacitor/browser",
  "@capacitor/filesystem",
  "@capacitor/haptics",
  "@capacitor/preferences",
  "@capacitor/share",
];
const isHuaweiSync = (process.env.VITE_STORE ?? "").trim() === "huawei";

const config: CapacitorConfig = {
  appId: "com.nibras.qr",
  appName: "Nibras QR",
  webDir: "mobile/dist",
  // Matches the app's dark theme so no white flash shows behind the WebView.
  backgroundColor: "#000000",
  server: {
    // Local origin https://localhost (secure context: clipboard, camera, etc.).
    androidScheme: "https",
  },
  android: {
    // Debug only: lets chrome://inspect attach to the WebView.
    webContentsDebuggingEnabled: process.env.CAP_DEBUG === "1",
    ...(isHuaweiSync ? { includePlugins: HUAWEI_PLUGINS } : {}),
  },
  plugins: {
    SystemBars: {
      style: "DARK",
      insetsHandling: "css",
    },
    SocialLogin: {
      // Only Google is used; keep Facebook/Apple/Twitter SDKs out of the app.
      providers: { google: true, facebook: false, apple: false, twitter: false },
    },
  },
};

export default config;
