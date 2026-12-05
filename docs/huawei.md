# Nibras QR — HUAWEI AppGallery versiyası

Bu sənəd Nibras QR-ın AppGallery (Huawei) versiyasının necə qurulduğunu və
buraxılış üçün nələrin edilməli olduğunu izah edir. Google Play versiyası
olduğu kimi qalır.

## Necə işləyir

| | Google Play (`play`) | HUAWEI AppGallery (`huawei`) |
|---|---|---|
| Android flavor | `play` | `huawei` |
| Veb bundle | `npm run build:mobile` | `VITE_STORE=huawei npm run build:mobile` |
| Ödəniş | RevenueCat + Google Play Billing | HMS In-App Purchases (`HuaweiIap` plaqini) |
| Alışın yoxlanması | RevenueCat → `revenuecat-webhook` / `verify-entitlement` | `huawei-iap-verify` (+ `huawei-iap-notify`) |
| Giriş | Google (native, Credential Manager) | Google (brauzerdə, Supabase OAuth) + e-poçt kodu |
| `com.android.vending.BILLING` | var | silinib |

- **Pro = mövcud hüquq (`verify-entitlement`, məs. Google Play) VƏ YA aktiv Huawei abunəsi.**
  Huawei hissəsi **tam ayrıdır və yalnız əlavədir**: alışlar öz cədvəlində
  (`store_purchases`) saxlanılır və öz funksiyaları ilə oxunur (`huawei_pro_state`,
  `huawei_is_pro`). `entitlements`, onun trigger-i, `refresh_entitlement()` və
  mövcud funksiyalara (`verify-entitlement`, `revenuecat-webhook`, `delete-account`)
  **toxunulmur**. Huawei tətbiqi `verify-entitlement` və `huawei-iap-verify`
  cavablarını birləşdirir (`combineServerPro`).
- Yeganə istisna: `is_pro(uid)` köhnə şərti olduğu kimi saxlayır və əlavə olaraq
  aktiv Huawei abunəsi üçün də `true` qaytarır (dinamik QR siyasətləri və
  `record_link_scan` Huawei abunəçiləri üçün də işləsin deyə). Əvvəl Pro olan heç kəs dəyişmir.
- Huawei alışları **HUAWEI ID-yə** bağlıdır. Tətbiqə daxil olmadan da Pro cihazda
  işləyir. Daxil olduqda alışlar serverdə yoxlanılır və hesaba yazılır (bulud
  sinxronizasiyası, dinamik QR, digər cihazlar üçün).
- Bir alış tokeni yalnız bir Nibras QR hesabına bağlana bilər (ilk bağlayan hesab).
- Huawei-də **yalnız avtomatik yenilənən abunələr** var (aylıq, illik).
  Ömürlük (birdəfəlik) paket yoxdur; AppGallery abunə müddəti ən çox 1 il olduğu üçün 5 illik paket də yoxdur.

### Kod xəritəsi

- `android/app/build.gradle` — `play` / `huawei` flavor-ları, `huaweiImplementation com.huawei.hms:iap`
- `android/build.gradle` — Huawei maven repo və `agcp` plaqini
- `android/app/src/huawei/AndroidManifest.xml` — BILLING silinir, HMS app id, `com.nibras.qr://auth-callback` deep link
- `android/app/src/huawei/java/com/nibras/qr/HuaweiIapPlugin.java` — native IAP körpüsü
  (`isEnvReady`, `getProducts`, `buy`, `ownedPurchases`, `consumeOrAck`, `manageSubscriptions`)
- `src/mobile/purchases.ts` — ümumi interfeys; `purchases.revenuecat.ts` (Play), `purchases.huawei.ts` (Huawei)
- `src/mobile/backend.ts` — brauzerdə Google girişi, e-poçt kodu, `verifyHuaweiPurchases`
- `src/mobile/email-sign-in.tsx`, `src/mobile/strings-store.ts`
- `src/mobile/privacy-huawei.ts` — AppGallery məxfilik siyasəti (developer **Mahir Aliyev**), tətbiqdaxili ekran + `store/huawei/privacy-policy.html` (`npm run huawei:privacy`)
- `src/mobile/consent.ts`, `consent-dialog.tsx` — ilk açılışda məxfilik razılığı (Razıyam / Razı deyiləm), razılıqdan əvvəl heç bir SDK/şəbəkə işə düşmür
- `supabase/migrations/20261127090000_huawei_iap.sql` — `store_purchases`, `huawei_notifications`, `huawei_pro_state`, `huawei_is_pro`, genişlənmiş `is_pro` (yalnız əlavə)
- `supabase/functions/_shared/huawei.ts`, `huawei-iap-verify`, `huawei-iap-notify`

## Məhsul ID-ləri (bir yerdə)

Fayl: **`supabase/functions/_shared/huawei-products.json`** — həm tətbiq, həm
server funksiyaları buradan oxuyur. ID dəyişsə, yalnız bu faylı dəyiş, tətbiqi
yenidən yığ və funksiyaları yenidən deploy et. Paywall AppGallery-nin qaytarmadığı
(yaradılmamış / aktiv olmayan) məhsulları sadəcə göstərmir.

Hamısı **Auto-renewable subscription**, bir abunə qrupunda: **`Nibras QR Pro`**.

| ID | Müddət | Paket | Qiymət |
|---|---|---|---|
| `monthly` | 1 ay | Aylıq | €1.99 |
| `yearly` | 1 il | İllik | €9.99 (aylığa görə ~58% ucuz) |

Əsas qiymət avro ilə təyin olunur, digər ölkələrin qiymətini AppGallery avtomatik çevirir.

## AppGallery Connect-də ediləcəklər

Hazırdır: layihə **Nibras QR** (`101653523865888975`), tətbiq **App ID `120002599`**,
paket `com.nibras.qr`, IAP aktivdir.

1. **Merchant Service** (ödəniş hesabı): *Users and permissions → Merchant service*.
   Bank və şəxsiyyət yoxlaması bir neçə gün çəkə bilər; ödənişli məhsullar bunsuz satılmır.
2. **İmza sertifikatı:** *Project settings → General information → SHA-256 certificate fingerprint*
   — upload açarının (`qr-upload`) SHA-256-sını əlavə et (AppGallery app signing istifadə olunursa, onunkunu da).
   Almaq üçün: `keytool -list -v -keystore qr-upload.jks -alias qr-upload`.
3. **Avtomatik yenilənən abunələr üçün icazə:** Huawei bu növ məhsulları yaratmazdan əvvəl
   təsdiq istəyir. **jointoperation@huawei.com** ünvanına e-poçt göndər (tətbiq adı Nibras QR,
   App ID `120002599`, paket `com.nibras.qr`, şirkət/hesab adı, abunə məhsulları və qiymətləri).
   Cavab təxminən **5 iş günü** çəkir; təsdiqdən əvvəl abunə məhsulları yaradıla bilmir.
4. **Məhsullar:** *Operate → Product management → Products*: abunə qrupu `Nibras QR Pro`,
   içində yuxarıdakı 2 abunəni yarat (`monthly`, `yearly`), EUR qiymətlərini təyin et,
   **Activate** et.
5. **IAP parametrləri** (*Earn → In-App Purchases → Settings*):
   - Public key — artıq var (`iap_public_key.txt`).
   - İmza alqoritmi: `SHA256WithRSA/PSS` (kod hər ikisini qəbul edir).
   - **Subscription notification URL** (versiya **v2**):
     `https://rbnhwyvpuobdmgqjdiyj.supabase.co/functions/v1/huawei-iap-notify?key=<HUAWEI_NOTIFY_KEY>`
6. **Sandbox testerlər:** *Users and permissions → Sandbox → Test accounts* — HUAWEI ID-ləri əlavə et.
7. **Server API açarları:** *Project settings → General information → App information*:
   OAuth 2.0 **Client ID** (bu tətbiqdə `120002599`, `agconnect-services.json` → `oauth_client.client_id`)
   və **Client secret / App secret**. Bunlar `HUAWEI_CLIENT_ID` / `HUAWEI_CLIENT_SECRET` olur.

## Gizli açarlar və dəyişənlər

### GitHub (repo → Settings → Secrets and variables → Actions)

| Ad | Növ | Dəyər |
|---|---|---|
| `AGCONNECT_SERVICES_JSON_BASE64` | **Secret** | `base64 -w0 agconnect-services.json` (faylda client secret və API key var, ona görə repoya qoyulmur) |
| `HUAWEI_IAP_PUBLIC_KEY` | Variable | IAP public key (base64, açıqdır) — tətbiq daxilində əlavə imza yoxlaması üçün |
| `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD` | Secret | mövcud imza açarları (hər iki mağaza üçün eynidir) |

### Supabase (Edge Functions → Secrets)

| Ad | Məcburi | Dəyər |
|---|---|---|
| `HUAWEI_IAP_PUBLIC_KEY` | bəli | IAP public key (base64) |
| `HUAWEI_CLIENT_ID` | tövsiyə | OAuth client ID (App ID `120002599`) |
| `HUAWEI_CLIENT_SECRET` | tövsiyə | həmin client-in secret-i |
| `HUAWEI_NOTIFY_KEY` | tövsiyə | uzun təsadüfi sətir; bildiriş URL-indəki `?key=` |
| `HUAWEI_IAP_SITES` | yox | yoxlanılacaq saytların sırası, standart `dra,dre,drru,drcn` |

`HUAWEI_CLIENT_ID/SECRET` olmadan alışlar yalnız IAP imzası ilə qəbul edilir
(`verified_by = 'signature'`); geri qaytarma/ləğv yalnız imzalı bildirişlə görünür.
Açarlar əlavə olunandan sonra hər alış Huawei serverində təsdiqlənir (`verified_by = 'server'`).

## Supabase deploy

```bash
npx supabase login
npx supabase link --project-ref rbnhwyvpuobdmgqjdiyj

# 1) Miqrasiya (yalnız əlavə: store_purchases, huawei_notifications, huawei_* funksiyaları, is_pro OR huawei)
npx supabase db push            # və ya SQL Editor-də 20261127090000_huawei_iap.sql

# 2) Gizli açarlar
npx supabase secrets set HUAWEI_IAP_PUBLIC_KEY="$(tr -d '\n' < iap_public_key.txt)" \
  HUAWEI_CLIENT_ID=120002599 HUAWEI_CLIENT_SECRET=... HUAWEI_NOTIFY_KEY="$(openssl rand -hex 24)"

# 3) YALNIZ yeni funksiyalar. verify-entitlement / revenuecat-webhook /
#    delete-account / lemon-* / r yenidən deploy OLUNMUR (canlı versiyalar
#    başqa repodan da gəlir; onları bu repodan deploy etmək dəyişiklikləri silə bilər).
npx supabase functions deploy huawei-iap-verify
npx supabase functions deploy huawei-iap-notify --no-verify-jwt
```

Miqrasiya funksiyalardan **əvvəl** tətbiq olunmalıdır (funksiyalar `store_purchases` və `huawei_pro_state`-ə yazır/oxuyur).
`delete-account` dəyişmir: `store_purchases` sətirləri `auth.users` silinəndə `on delete cascade` ilə silinir.

### Supabase Auth (Huawei versiyasında giriş)

1. *Authentication → URL Configuration → Redirect URLs*: **`com.nibras.qr://auth-callback`** əlavə et.
2. *Authentication → Providers → Google*: aktivdir; Client ID + **Client secret** (Web client) dolu olmalıdır.
3. Google Cloud Console → Web client → *Authorized redirect URIs*:
   **`https://rbnhwyvpuobdmgqjdiyj.supabase.co/auth/v1/callback`**.
4. *Authentication → Providers → Email*: aktiv, kod uzunluğu **8** (tətbiq 8 rəqəmli kod gözləyir).
   **Hazırda e-poçt şablonlarında kod yoxdur** (yalnız link). E-poçt kodu ilə giriş işləsin deyə
   *Email Templates → Magic Link* **və** *Confirm signup* şablonlarına əlavə et:
   `<p>Giriş kodun: <strong>{{ .Token }}</strong></p>` (mövcud linki silmədən).
5. **Lazımdır:** *Authentication → SMTP Settings* — öz SMTP. Supabase-in standart poçtu saatda 2 məktub
   göndərir və yalnız layihə komandasının ünvanlarına çatdırır, ona görə istifadəçilər kodu almaz.

## Lokal yığım

```bash
npm ci
cp /yol/agconnect-services.json android/app/src/huawei/   # gitignore-dadır

# Google Play
npm run build:mobile && npx cap sync android
(cd android && ./gradlew assemblePlayDebug)          # app/build/outputs/apk/play/debug/

# HUAWEI AppGallery
VITE_STORE=huawei VITE_HUAWEI_IAP_PUBLIC_KEY="$(tr -d '\n' < iap_public_key.txt)" npm run build:mobile
VITE_STORE=huawei npx cap sync android   # sync (copy deyil): RevenueCat / Google sign-in plaqinləri çıxarılır
(cd android && ./gradlew assembleHuaweiDebug)        # app/build/outputs/apk/huawei/debug/
```

`VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` hər iki versiya üçün lazımdır.
**Diqqət:** veb bundle və flavor eyni mağaza üçün olmalıdır (Huawei APK-ya `VITE_STORE=huawei` ilə yığılmış bundle).

CI (`.github/workflows/build-apk.yml`) hər iki versiyanı yığır: `QR-debug-apk` / `QR-release-aab`
(Play) və `QR-huawei-debug-apk` / `QR-huawei-release` (AppGallery üçün imzalı APK + AAB).

## Test (sandbox)

1. Sandbox tester HUAWEI ID-si ilə Huawei cihazına (və ya HMS Core olan telefona) daxil ol.
2. `QR-huawei-release` APK-nı (imzası AGC-dəki SHA-256 ilə eyni olmalıdır) quraşdır.
3. Paywall → məhsullar AppGallery qiymətləri ilə görünməlidir → al → «Pro aktivdir».
4. Hesab → Google və ya e-poçt kodu ilə daxil ol → Supabase-də `store_purchases` sətri,
   `select public.huawei_is_pro('<user id>')` = `true` (`entitlements` dəyişmir).
5. «Bərpa et», «İdarə et» (Huawei abunə ekranı), abunəni ləğv et → bildiriş `huawei_notifications`-a düşür.

## 1.1.2 — AppGallery rəddi (4 dekabr 2026) və düzəlişlər

| Rədd səbəbi | Kök səbəb | Düzəliş |
|---|---|---|
| 3.1 «nibras QR Pro module cannot be used», «no checkout screen» | `HuaweiIapPlugin` yalnız `Status.getResolution()` (PendingIntent) açırdı. Yeni HMS Core ödəniş ekranını `Status.getResolutionIntent()` (adi Intent) kimi qaytarır → `getResolution()==null` → «No checkout screen» xətası | Hər iki forma açılır (`StartIntentSenderForResult` + `StartActivityForResult`); HUAWEI ID girişindən sonra ödəniş avtomatik davam edir; bütün IAP kodları üçün anlaşıqlı mesajlar; alışdan əvvəl avtomatik yenilənmə razılığı qutusu (6.2) |
| 7.1 Siyasətdə developer adı yükləyən hesabla eyni deyil | Siyasətdə operator «Nibras Code» idi, AGC-də developer **Mahir Aliyev** | Yeni AppGallery siyasəti (EN/AZ/简体中文): tətbiq adı **Nibras QR**, developer **Mahir Aliyev**, bütün SDK-lar, icazələr, saxlama, hüquqlar, silmə. Eyni mətn `store/huawei/privacy-policy.html`-də |
| 7.5 İlk açılışda / girişdə siyasət göstərilmir | Razılıq pəncərəsi yox idi; Supabase sessiyası, HMS IAP və `checkAppUpdate` `onCreate`-də işə düşürdü | İlk açılışda Razıyam / Razı deyiləm pəncərəsi; razılıqdan əvvəl heç nə işə düşmür (update yoxlaması JS-dən razılıqdan sonra); «Razı deyiləm» → əsas oflayn rejim; giriş ekranında işarələnməmiş razılıq qutusu + Siyasət/Şərtlər linkləri; Hesab › Məxfilik › «Razılığı geri götür» |

Əlavə: Huawei APK-dan RevenueCat (Google Play Billing + Amazon IAP) və Google sign-in SDK çıxarıldı
(`USE_CREDENTIALS`, `USE_BIOMETRIC`, `USE_FINGERPRINT` icazələri getdi); kamera icazəsindən əvvəl izah;
Hesab › Əlaqə (e-poçt) və developer adı; versiya 1.1.2.

### Yükləmədən əvvəl AGC-də

1. `store/huawei/privacy-policy.html` faylını statik səhifə kimi yerləşdir (GitHub/blog/PDF olmaz, giriş və yönləndirmə olmaz),
   standart ünvan: `https://nibrascode.com/privacy/nibras-qr/huawei.html`. Başqa ünvan seçsən,
   yığımda `VITE_HUAWEI_PRIVACY_URL=<ünvan>` ver. Sonra AGC › App information › **Privacy policy URL**-ə həmin ünvanı yaz.
2. AGC › App information › **Privacy labels / data collection** formasında: e-poçt, ad (könüllü hesab), alış tarixçəsi,
   istifadəçi kontenti (sinxron kodlar), cihaz məlumatları (HMS/ML Kit SDK) — paylaşılmır, satılmır, reklam yoxdur.
3. IAP: *Earn › In-App Purchases* aktiv, `monthly` və `yearly` **Active**, public key repo dəyişənində (`HUAWEI_IAP_PUBLIC_KEY`).
4. Repo dəyişəni `ANDROID_VERSION_CODE` → **9** (AGC-də 8 var).
5. Rəyçi qeydi (Notes for review): «Pro: Account › nibras QR Pro › tick auto-renew consent › Continue → HUAWEI checkout.
   Sign-in optional (Google or email code). First launch shows the privacy consent dialog.»

## 1.1.3 — AppGallery qeydi (5 dekabr 2026): e-poçtla giriş HMS cihazlarında

Hesabat (1.1.2 təsdiqləndi, 1 xəbərdarlıq): *«On HMS devices, when logging in via email, the link received
in the email cannot be opened. When attempting to log in again with a different email, the application page
displays 'Email sending limit exceeded.'»*

| Problem | Səbəb | Düzəliş |
|---|---|---|
| E-poçtdakı link açılmır | Supabase şablonlarında kod (`{{ .Token }}`) yox idi, məktubda yalnız link gəlirdi; `signInWithOtp` `emailRedirectTo` vermirdi, link Site URL-ə (sayta) gedirdi | Tətbiq: link `com.nibras.qr://auth-callback`-a qayıdır (adi custom scheme, Google Play xidmətləri / App Links lazım deyil) və tətbiq onu qəbul edib sessiya açır (`completeAuthDeepLink`, soyuq başlanğıc da). **Supabase:** şablonlara kod əlavə et (aşağıda) |
| «Email sending limit exceeded» | Supabase-in daxili poçtu saatda ~2 məktub (bütün layihə üçün) | Tətbiq: göndərişdən sonra 60 s gözləmə («Yenidən göndər (42 san.)»), limit xətasında anlaşıqlı mesaj. **Supabase:** öz SMTP + limiti qaldır |

Kod sahəsi 6–10 rəqəm qəbul edir (Supabase OTP uzunluğu nə olursa olsun), mətnlərdə «8 rəqəmli» yazısı götürüldü.

### Supabase-də ediləcəklər (`rbnhwyvpuobdmgqjdiyj`)

1. *Authentication → Emails → Templates → Magic Link* **və** *Confirm signup*: mövcud mətni saxla, əlavə et:
   `<p>Giriş kodu / Sign-in code: <strong>{{ .Token }}</strong></p>`
2. *Authentication → URL Configuration → Redirect URLs*: `com.nibras.qr://auth-callback` olsun.
3. *Authentication → Emails → SMTP Settings*: öz SMTP (məs. Resend: host `smtp.resend.com`, port 465, user `resend`,
   parol = Resend API key, göndərən domen təsdiqlənmiş olmalıdır; və ya Gmail: `smtp.gmail.com`, 465, Gmail ünvanı + App Password).
4. SMTP-dən sonra *Authentication → Rate Limits → Emails sent*: məs. **30 / saat**.
5. Repo dəyişəni `ANDROID_VERSION_CODE` → **10** (AGC-də 9 / 1.1.2 var).
