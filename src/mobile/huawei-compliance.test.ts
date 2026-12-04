import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { iapErrorKind } from "./huawei-pro.ts";
import { HUAWEI_PRIVACY, HUAWEI_POLICY_APP, HUAWEI_POLICY_DEVELOPER } from "./privacy-huawei.ts";

// AppGallery review 2026-12-04, rule 7.1 / privacy FAQ 1.5: the policy must name
// the app ("Nibras QR") and the developer exactly as in AppGallery Connect.
test("Huawei privacy policy names the app and the AGC developer in every language", () => {
  assert.equal(HUAWEI_POLICY_APP, "Nibras QR");
  assert.equal(HUAWEI_POLICY_DEVELOPER, "Mahir Aliyev");
  for (const [lang, p] of Object.entries(HUAWEI_PRIVACY)) {
    const text = [p.title, p.updated, ...p.paragraphs].join("\n");
    assert.ok(text.includes("Nibras QR"), `${lang}: app name`);
    assert.ok(text.includes("Mahir Aliyev"), `${lang}: developer name`);
    assert.ok(text.includes("nibrascode@gmail.com"), `${lang}: contact`);
    // Every SDK in the Huawei APK is disclosed.
    for (const sdk of ["com.huawei.hms:iap", "com.huawei.hms:appservice", "com.google.mlkit:barcode-scanning", "Supabase"]) {
      assert.ok(text.includes(sdk), `${lang}: SDK ${sdk}`);
    }
    // No Google Play / RevenueCat wording in the AppGallery policy.
    assert.ok(!/Google Play Billing|RevenueCat/.test(text), `${lang}: no Play billing wording`);
  }
});

test("Huawei policy languages have the same structure (12 sections)", () => {
  const heads = (lang: "en" | "az" | "zh") => HUAWEI_PRIVACY[lang].paragraphs.filter((p) => /^\d+\.\s/.test(p)).length;
  assert.equal(heads("en"), 12);
  assert.equal(heads("az"), 12);
  assert.equal(heads("zh"), 12);
  assert.equal(HUAWEI_PRIVACY.en.paragraphs.length, HUAWEI_PRIVACY.az.paragraphs.length);
  assert.equal(HUAWEI_PRIVACY.en.paragraphs.length, HUAWEI_PRIVACY.zh.paragraphs.length);
});

test("hosted privacy-policy.html is identical to the in-app text", () => {
  execFileSync(process.execPath, ["--experimental-strip-types", "scripts/build-huawei-privacy.mjs", "--check"], { stdio: "pipe" });
});

test("HMS IAP codes map to friendly messages (never the raw 'No checkout screen')", () => {
  assert.equal(iapErrorKind(-9001), "noCheckout");
  assert.equal(iapErrorKind("60050"), "notLoggedIn");
  assert.equal(iapErrorKind(60000), "cancelled");
  assert.equal(iapErrorKind(60051), "owned");
  assert.equal(iapErrorKind(60002), "notActivated");
  assert.equal(iapErrorKind(60003), "notActivated");
  assert.equal(iapErrorKind(60054), "area");
  assert.equal(iapErrorKind(60055), "agreement");
  assert.equal(iapErrorKind(907135003), "hmsCore");
  assert.equal(iapErrorKind(-1), "generic");
  assert.equal(iapErrorKind(null), "generic");
  assert.equal(iapErrorKind("BUSY"), "generic");
});
