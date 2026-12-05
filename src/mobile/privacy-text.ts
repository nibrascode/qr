/**
 * Nibras QR privacy policy + account deletion text (AZ primary, EN for reviewers).
 * Kept identical in nibrascode/code (website) and nibrascode/qr (in-app screen).
 */
export type QrPolicy = { title: string; updated: string; paragraphs: readonly string[] };

export const QR_PRIVACY_URL = "https://www.nibrascode.com/privacy/nibras-qr";
export const QR_PRIVACY_URL_ZH = "https://nibrascode.com/zh/privacy/nibras-qr";
export const QR_DELETE_URL = "https://www.nibrascode.com/privacy/nibras-qr/delete-account";

export const QR_PRIVACY: { az: QrPolicy; en: QrPolicy; zh: QrPolicy } = {
  az: {
    title: "Nibras QR məxfilik siyasəti",
    updated: "Qüvvəyə minmə tarixi: 11 oktyabr 2026 · Tətbiq versiyası 1.0.0",
    paragraphs: [
      "1. Ümumi məlumat",
      "Nibras QR QR kod və barkod yaratmaq, dizayn etmək və skan etmək üçün Android tətbiqidir. Tətbiq lokal-first işləyir: əsas funksiyalar (yaratma, dizayn, skan, şablonlar, saxlanılan kodlar, tarixçə, export) internetsiz, yalnız cihazınızda işləyir. Bu siyasət hansı məlumatların nə vaxt cihazdan kənara çıxdığını izah edir.",
      "2. Operator və əlaqə",
      "Məlumatların operatoru Nibras Code-dur (nibrascode.com). Məxfilik, məlumat və silmə sualları üçün: nibrascode@gmail.com.",
      "3. Kamera və şəkillər",
      "Kamera yalnız siz skaneri açanda istifadə olunur. Kodlar cihazda Google ML Kit modeli ilə oflayn tanınır; kamera görüntüləri saxlanmır və heç yerə göndərilmir. Qalereyadan seçdiyiniz şəkil də yalnız cihazda oxunur. Kamera icazəsini istənilən vaxt cihaz ayarlarından ləğv edə bilərsiniz.",
      "4. Cihazda saxlanılan məlumatlar",
      "Yaratdığınız və saxladığınız QR kodlar (məzmun, ad, dizayn, əlavə etdiyiniz loqo/fon şəkli, etiketlər), skan tarixçəsi, dil, mövzu və tətbiq ayarları cihazın tətbiq yaddaşında saxlanılır. Bu məlumatlar biz tərəfindən görülmür. Tətbiqi silməklə və ya tətbiqdə silməklə onları təmizləyə bilərsiniz.",
      "5. Skan nəticələri və link təhlükəsizliyi",
      "Skan edilmiş linki yalnız siz «Aç» düyməsini basanda brauzerdə açırıq. Şübhəli link yoxlaması (qısaldılmış link, IP ünvanı, http, punycode və s.) cihazda, oflayn aparılır; linklər yoxlama üçün heç yerə göndərilmir.",
      "6. Hesab (könüllü) — Google ilə giriş",
      "Hesab olmadan tətbiqdən istifadə edə bilərsiniz. Google ilə daxil olsanız, giriş Supabase (autentifikasiya xidməti) vasitəsilə həyata keçirilir və bu məlumatlar emal olunur: e-poçt ünvanı, ad, profil şəklinin linki, Google hesab identifikatoru və daxili istifadəçi identifikatoru. Bu məlumatlar hesabı idarə etmək, Pro statusunu hesabınıza bağlamaq və (Pro-da) sinxronizasiya üçün istifadə olunur. Sessiya açarları cihazda saxlanılır.",
      "7. Bulud sinxronizasiyası (Pro, daxil olmuş istifadəçilər)",
      "Pro abunəçisi kimi daxil olduqda saxlanılan QR kodlarınız (ad, növ, məzmun, dizayn — loqo və fon şəkilləri daxil, etiketlər, tarixlər) cihazlar arasında sinxron olması üçün Supabase verilənlər bazasında hesabınıza bağlı saxlanılır. Bu məlumatlara yalnız siz (sətir səviyyəsində giriş qaydaları ilə) daxil ola bilərsiniz.",
      "8. Dinamik QR kodlar və skan statistikası (Pro)",
      "Dinamik QR yaratdıqda qısa link, ad, yönləndirmə ünvanı və ayarlar (aktiv/söndürülmüş, bitmə tarixi, skan limiti) Supabase-də saxlanılır. Kimsə dinamik kodunuzu skan etdikdə statistika üçün yalnız bunlar qeyd olunur: skan vaxtı, cihaz növü (mobil/planşet/kompüter) və əməliyyat sistemi (brauzerin user-agent sətrindən). Ölkə, dəqiq məkan və IP ünvanı statistikaya yazılmır. Hosting infrastrukturu texniki jurnallarda sorğu məlumatlarını (məsələn, IP) qısa müddət saxlaya bilər.",
      "9. Ödənişlər (Google Play və RevenueCat)",
      "Pro abunəlikləri və birdəfəlik alış Google Play Billing ilə edilir; ödəniş məlumatları (kart və s.) yalnız Google tərəfindən emal olunur, biz onları görmürük. Abunə statusunu idarə etmək üçün RevenueCat xidmətindən istifadə edirik: RevenueCat-ə tətbiq istifadəçi identifikatoru (daxil olmusunuzsa Supabase istifadəçi ID-si, əks halda anonim ID), alış məlumatları və əsas cihaz/tətbiq məlumatları ötürülür. Serverimizdə yalnız Pro statusu, bitmə tarixi, məhsul və mağaza adı saxlanılır.",
      "10. Reklam, analitika və satış",
      "Tətbiqdə reklam yoxdur, reklam və ya analitika izləyicisi (SDK) istifadə olunmur. Şəxsi məlumatları satmırıq, icarəyə vermirik və reklam məqsədilə paylaşmırıq.",
      "11. Üçüncü tərəf xidmətlər (emal edənlər)",
      "Google (Google ilə giriş, ML Kit — cihazda), Google Play (tətbiqin yayılması və ödənişlər), Supabase (autentifikasiya, verilənlər bazası və server funksiyaları; məlumatlar Aİ-də, Frankfurt regionunda saxlanılır), RevenueCat (abunə statusu). Hər birinin öz məxfilik siyasəti var: policies.google.com/privacy, supabase.com/privacy, revenuecat.com/privacy.",
      "12. Saxlama müddəti və silmə",
      "Cihazdakı məlumatlar siz silənə və ya tətbiqi silənə qədər qalır. Hesab məlumatları, sinxron kodlar, dinamik linklər və onların skan statistikası hesab mövcud olduğu müddətdə saxlanılır. Hesabı tətbiqdə silə bilərsiniz: Hesab › «Hesabı sil». Bu zaman hesabınız, buluddakı kodlar, dinamik linklər (onlar işləməyi dayandırır), skan statistikası və serverdəki Pro qeydi dərhal silinir. Ehtiyat nüsxələrdə qalan məlumatlar məhdud müddətdə avtomatik silinir. Google Play və RevenueCat alış qeydlərini öz siyasətləri və qanuni öhdəlikləri üzrə saxlayır. Abunəlik hesab silinəndə avtomatik ləğv olunmur — Google Play › Ödənişlər və abunəliklər bölməsindən ləğv edin. Tətbiqə daxil ola bilmirsinizsə, nibrascode@gmail.com ünvanına yazın (ətraflı: nibrascode.com/privacy/nibras-qr/delete-account).",
      "13. Təhlükəsizlik",
      "Bütün şəbəkə əlaqələri şifrələnir (HTTPS/TLS). Verilənlər bazasında hər istifadəçi yalnız öz məlumatlarına çıxış əldə edir; server açarları tətbiqdə saxlanmır.",
      "14. Uşaqlar",
      "Tətbiq 13 yaşdan kiçik uşaqlar üçün nəzərdə tutulmayıb və biz bilərəkdən onlardan şəxsi məlumat toplamırıq. Belə məlumatın toplandığını düşünürsünüzsə, bizə yazın — siləcəyik.",
      "15. Hüquqlarınız",
      "Məlumatlarınıza çıxış, düzəliş, silmə və ya emaldan imtina tələbi üçün nibrascode@gmail.com ünvanına yazın. Tələblərə 30 gün ərzində cavab veririk.",
      "16. Dəyişikliklər",
      "Bu siyasət dəyişərsə, yeni versiya bu səhifədə yeni tarixlə dərc olunacaq; mühüm dəyişikliklər tətbiqdə də bildiriləcək.",
    ],
  },
  en: {
    title: "Nibras QR privacy policy",
    updated: "Effective date: 11 October 2026 · App version 1.0.0",
    paragraphs: [
      "1. Overview",
      "Nibras QR is an Android app for creating, designing and scanning QR codes and barcodes. It is local-first: the core features (create, design, scan, templates, saved codes, history, export) work offline and only on your device. This policy explains which data leaves your device and when.",
      "2. Controller and contact",
      "The data controller is Nibras Code (nibrascode.com). For privacy, data or deletion questions: nibrascode@gmail.com.",
      "3. Camera and images",
      "The camera is used only while you have the scanner open. Codes are recognised on the device by Google ML Kit, offline; camera frames are not stored or sent anywhere. Images you pick from the gallery are also decoded only on the device. You can revoke the camera permission at any time in your device settings.",
      "4. Data stored on your device",
      "Codes you create and save (content, name, design, any logo/background image you add, tags), your scan history, language, theme and app settings are stored in the app's private storage on your device. We cannot see them. You can remove them in the app or by uninstalling it.",
      "5. Scan results and link safety",
      "A scanned link is opened in the browser only when you tap “Open”. The suspicious-link check (shortened links, IP addresses, http, punycode, etc.) runs on the device, offline; links are not sent anywhere for checking.",
      "6. Account (optional) — Sign in with Google",
      "You can use the app without an account. If you sign in with Google, sign-in is handled by Supabase (authentication service) and we process: email address, name, profile picture URL, your Google account identifier and an internal user ID. We use them to run your account, link your Pro status to it and (on Pro) to sync. Session tokens are stored on your device.",
      "7. Cloud sync (Pro, signed-in users)",
      "When you are signed in with Pro, your saved codes (name, type, content, design including logo and background images, tags, timestamps) are stored in a Supabase database linked to your account so they sync across devices. Only you can access them (row-level access rules).",
      "8. Dynamic QR codes and scan statistics (Pro)",
      "When you create a dynamic QR code, its short link, name, destination URL and settings (on/off, expiry date, scan limit) are stored in Supabase. When anyone scans your dynamic code, only the following is recorded for statistics: time of the scan, device type (mobile/tablet/desktop) and operating system (derived from the browser user-agent). Country, precise location and IP address are not recorded in the statistics. Hosting infrastructure may keep request metadata (such as IP) in technical logs for a short time.",
      "9. Payments (Google Play and RevenueCat)",
      "Pro subscriptions and the one-time purchase are processed by Google Play Billing; payment details (cards etc.) are handled only by Google and never seen by us. We use RevenueCat to manage subscription status: RevenueCat receives an app user ID (your Supabase user ID if signed in, otherwise an anonymous ID), purchase information and basic device/app information. On our server we store only your Pro status, expiry date, product and store name.",
      "10. Ads, analytics and selling",
      "The app shows no ads and contains no advertising or analytics tracking SDKs. We do not sell, rent or share personal data for advertising.",
      "11. Third-party processors",
      "Google (Sign in with Google; ML Kit runs on-device), Google Play (distribution and payments), Supabase (authentication, database and server functions; data stored in the EU, Frankfurt region), RevenueCat (subscription status). Their policies: policies.google.com/privacy, supabase.com/privacy, revenuecat.com/privacy.",
      "12. Retention and deletion",
      "On-device data stays until you delete it or uninstall the app. Account data, synced codes, dynamic links and their scan statistics are kept while your account exists. You can delete your account in the app: Account › “Delete account”. This immediately deletes your account, cloud codes, dynamic links (they stop working), scan statistics and the Pro record on our server. Data in backups is removed automatically within a limited period. Google Play and RevenueCat keep purchase records under their own policies and legal obligations. Deleting the account does not cancel a subscription — cancel it in Google Play › Payments & subscriptions. If you cannot sign in, email nibrascode@gmail.com (details: nibrascode.com/privacy/nibras-qr/delete-account).",
      "13. Security",
      "All network traffic is encrypted (HTTPS/TLS). In the database each user can access only their own data; server keys are never shipped in the app.",
      "14. Children",
      "The app is not directed to children under 13 and we do not knowingly collect their personal data. If you believe such data was collected, contact us and we will delete it.",
      "15. Your rights",
      "To access, correct or delete your data, or object to processing, email nibrascode@gmail.com. We reply within 30 days.",
      "16. Changes",
      "If this policy changes, the new version will be published on this page with a new date; important changes will also be shown in the app.",
    ],
  },
  zh: {
    title: "Nibras QR 隐私政策",
    updated: "生效日期：2026年12月3日 · 应用版本 1.1.0",
    paragraphs: [
      "1. 概述",
      "Nibras QR 是一款用于创建、设计和扫描二维码及条形码的 Android 应用。应用以本地优先（local-first）方式运行：核心功能（创建、设计、扫描、模板、已保存的码、历史记录、导出）可在离线状态下仅在您的设备上使用。本政策说明哪些数据会在何时离开您的设备。",
      "2. 控制者与联系方式",
      "数据控制者为 Nibras Code（nibrascode.com）。如有隐私、数据或删除相关问题，请发送邮件至 nibrascode@gmail.com。",
      "3. 相机与图片",
      "仅在您打开扫描器时使用相机。识别由设备上的 Google ML Kit 离线完成；相机画面不会被存储或发送到任何地方。您从相册选取的图片也仅在设备上解码。您可随时在设备设置中撤销相机权限。",
      "4. 存储在您设备上的数据",
      "您创建并保存的码（内容、名称、设计、您添加的标志/背景图、标签）、扫描历史、语言、主题和应用设置保存在应用在设备上的私有存储中。我们无法查看这些数据。您可在应用内删除，或通过卸载应用将其清除。",
      "5. 扫描结果与链接安全",
      "仅当您点按“打开”时，才会在浏览器中打开已扫描的链接。可疑链接检查（短链接、IP 地址、http、punycode 等）在设备上离线进行；检查时不会将链接发送到任何地方。",
      "6. 账户（可选）— 使用 Google 登录",
      "您可以在没有账户的情况下使用本应用。如果您使用 Google 登录，登录由 Supabase（身份验证服务）处理，我们可能处理：电子邮件地址、姓名、头像链接、您的 Google 账户标识符以及内部用户 ID。这些信息用于管理账户、将 Pro 状态关联到账户，以及（在 Pro 下）同步。会话令牌保存在您的设备上。",
      "7. 云同步（Pro，已登录用户）",
      "当您以 Pro 身份登录时，已保存的码（名称、类型、内容、设计——包括标志和背景图、标签、时间戳）会存储在与您账户关联的 Supabase 数据库中，以便在设备之间同步。仅您本人可以访问这些数据（行级访问规则）。",
      "8. 动态二维码与扫描统计（Pro）",
      "创建动态二维码时，短链接、名称、目标网址及设置（开/关、到期日期、扫描次数上限）会存储在 Supabase。任何人扫描您的动态码时，统计仅记录：扫描时间、设备类型（手机/平板/电脑）和操作系统（来自浏览器 user-agent）。国家/地区、精确位置和 IP 地址不会写入统计。托管基础设施可能在技术日志中短期保存请求元数据（例如 IP）。",
      "9. 付款（Google Play 与 RevenueCat）",
      "Pro 订阅和一次性购买通过 Google Play Billing 处理；付款详情（银行卡等）仅由 Google 处理，我们看不到。我们使用 RevenueCat 管理订阅状态：RevenueCat 会收到应用用户 ID（如果已登录则为您的 Supabase 用户 ID，否则为匿名 ID）、购买信息以及基本的设备/应用信息。我们的服务器仅存储您的 Pro 状态、到期日期、产品和商店名称。",
      "10. 广告、分析与出售",
      "本应用不展示广告，也不包含任何广告或分析跟踪 SDK。我们不会出售、出租或为广告目的共享个人数据。",
      "11. 第三方处理者",
      "Google（Google 登录；ML Kit 在设备上运行）、Google Play（分发与付款）、Supabase（身份验证、数据库和服务器功能；数据存储在欧盟法兰克福地区）、RevenueCat（订阅状态）。各方政策：policies.google.com/privacy、supabase.com/privacy、revenuecat.com/privacy。",
      "12. 保留与删除",
      "设备上的数据会保留到您将其删除或卸载应用为止。账户数据、已同步的码、动态链接及其扫描统计在账户存续期间保留。您可在应用中删除账户：账户 › “删除账户”。这将立即删除您的账户、云端码、动态链接（将停止工作）、扫描统计以及我们服务器上的 Pro 记录。备份中的数据会在有限期限内自动清除。Google Play 和 RevenueCat 会根据各自的政策与法定义务保留购买记录。删除账户不会自动取消订阅 — 请在 Google Play › 付款与订阅 中取消。如果您无法登录，请发送邮件至 nibrascode@gmail.com（详情：nibrascode.com/privacy/nibras-qr/delete-account）。",
      "13. 安全",
      "所有网络传输均经过加密（HTTPS/TLS）。数据库中每位用户只能访问自己的数据；服务器密钥不会内置于应用中。",
      "14. 儿童",
      "本应用不面向 13 岁以下儿童，我们不会有意收集其个人数据。如果您认为收集了此类数据，请与我们联系，我们将予以删除。",
      "15. 您的权利",
      "如需访问、更正或删除您的数据，或反对处理，请发送邮件至 nibrascode@gmail.com。我们将在 30 天内回复。",
      "16. 变更",
      "如本政策发生变更，新版本将在本页面以新的日期发布；重要变更也会在应用内提示。",
    ],
  },
};

export const QR_DELETE: { az: QrPolicy; en: QrPolicy } = {
  az: {
    title: "Nibras QR — hesabın silinməsi",
    updated: "Son yenilənmə: 11 oktyabr 2026",
    paragraphs: [
      "1. Tətbiqin içində (ən sürətli yol)",
      "Nibras QR-ı açın › Hesab › «Hesabı sil» › təsdiqləyin. Hesabınız və onunla bağlı server məlumatları dərhal silinir və tətbiq hesabdan çıxış edir.",
      "2. E-poçt ilə",
      "Tətbiqə daxil ola bilmirsinizsə, hesabınızın Google e-poçt ünvanından nibrascode@gmail.com ünvanına «Nibras QR hesabın silinməsi» mövzusu ilə yazın. Tələb 30 gün ərzində icra olunur və təsdiq cavabı göndərilir.",
      "3. Nələr silinir",
      "Hesab (e-poçt, ad, profil şəkli linki, Google identifikatoru), buluddakı saxlanılan QR kodlar, dinamik QR linkləri (çap olunmuş dinamik kodlar işləməyi dayandırır), onların skan statistikası və serverdəki Pro qeydi.",
      "4. Nələr qalır",
      "Cihazınızdakı lokal kodlar və tarixçə (onları tətbiqdə və ya tətbiqi silməklə təmizləyə bilərsiniz). Google Play və RevenueCat alış qeydlərini öz siyasətləri və qanuni öhdəlikləri üzrə saxlayır. Ehtiyat nüsxələrdəki məlumatlar məhdud müddətdə avtomatik silinir.",
      "5. Abunəlik",
      "Hesabın silinməsi Google Play abunəliyini avtomatik ləğv etmir. Gələcək ödənişlərin qarşısını almaq üçün Google Play › Ödənişlər və abunəliklər › Nibras QR bölməsindən ləğv edin.",
    ],
  },
  en: {
    title: "Nibras QR — delete your account",
    updated: "Last updated: 11 October 2026",
    paragraphs: [
      "1. In the app (fastest)",
      "Open Nibras QR › Account › “Delete account” › confirm. Your account and its server data are deleted immediately and the app signs you out.",
      "2. By email",
      "If you cannot sign in, email nibrascode@gmail.com from your account's Google email address with the subject “Nibras QR account deletion”. We complete the request within 30 days and confirm by email.",
      "3. What is deleted",
      "Your account (email, name, profile picture URL, Google identifier), saved codes in the cloud, dynamic QR links (printed dynamic codes stop working), their scan statistics and the Pro record on our server.",
      "4. What is kept",
      "Local codes and history on your device (remove them in the app or by uninstalling). Google Play and RevenueCat keep purchase records under their own policies and legal obligations. Data in backups is removed automatically within a limited period.",
      "5. Subscriptions",
      "Deleting your account does not cancel a Google Play subscription. To stop future charges, cancel it in Google Play › Payments & subscriptions › Nibras QR.",
    ],
  },
};

// ------------------------------------------------------------------ Huawei build
/**
 * HUAWEI AppGallery build (VITE_STORE=huawei): payments go through HUAWEI IAP
 * (no RevenueCat / Google Play), sign-in is Google in the browser or an email
 * code. Sections 6, 9 and 11 are replaced; other Google Play mentions are
 * rewritten for AppGallery.
 */
const HUAWEI_SECTIONS: Record<"az" | "en" | "zh", Record<string, [string, string]>> = {
  az: {
    "6": [
      "6. Hesab (könüllü) — Google və ya e-poçt ilə giriş",
      "Hesab olmadan tətbiqdən istifadə edə bilərsiniz. Google ilə (brauzer vasitəsilə) və ya e-poçtunuza göndərilən birdəfəlik kodla daxil ola bilərsiniz. Giriş Supabase (autentifikasiya xidməti) vasitəsilə həyata keçirilir və bu məlumatlar emal olunur: e-poçt ünvanı, Google ilə girişdə ad, profil şəklinin linki və Google hesab identifikatoru, həmçinin daxili istifadəçi identifikatoru. Bu məlumatlar hesabı idarə etmək, Pro statusunu hesabınıza bağlamaq və (Pro-da) sinxronizasiya üçün istifadə olunur. Sessiya açarları cihazda saxlanılır.",
    ],
    "9": [
      "9. Ödənişlər (HUAWEI AppGallery)",
      "Pro abunəlikləri və birdəfəlik alış HUAWEI In-App Purchases (AppGallery) ilə edilir; ödəniş məlumatları (kart və s.) yalnız Huawei tərəfindən emal olunur, biz onları görmürük. Daxil olmusunuzsa, alış təsdiqi (məhsul, alış tokeni, sifariş/abunə identifikatoru, bitmə tarixi) yoxlanılmaq üçün Huawei serverlərinə göndərilir və Pro statusu ilə birlikdə serverimizdə (Supabase) hesabınıza bağlı saxlanılır.",
    ],
    "11": [
      "11. Üçüncü tərəf xidmətlər (emal edənlər)",
      "Google (Google ilə giriş — brauzerdə, ML Kit — cihazda), Huawei (HUAWEI AppGallery — tətbiqin yayılması və ödənişlər), Supabase (autentifikasiya, verilənlər bazası və server funksiyaları; məlumatlar Aİ-də, Frankfurt regionunda saxlanılır). Hər birinin öz məxfilik siyasəti var: policies.google.com/privacy, consumer.huawei.com/privacy, supabase.com/privacy.",
    ],
  },
  en: {
    "6": [
      "6. Account (optional) — Sign in with Google or email",
      "You can use the app without an account. You can sign in with Google (in the browser) or with a one-time code sent to your email. Sign-in is handled by Supabase (authentication service) and we process: email address, for Google sign-in your name, profile picture URL and Google account identifier, and an internal user ID. This is used to manage your account, link Pro to it and (with Pro) sync. Session keys are stored on the device.",
    ],
    "9": [
      "9. Payments (HUAWEI AppGallery)",
      "Pro subscriptions and the one-time purchase are processed by HUAWEI In-App Purchases (AppGallery); payment details (cards etc.) are handled only by Huawei and never seen by us. If you are signed in, the purchase receipt (product, purchase token, order/subscription ID, expiry) is sent to Huawei's servers for verification and stored with your Pro status on our server (Supabase), linked to your account.",
    ],
    "11": [
      "11. Third-party services (processors)",
      "Google (Sign in with Google in the browser; ML Kit runs on-device), Huawei (HUAWEI AppGallery — distribution and payments), Supabase (authentication, database and server functions; data stored in the EU, Frankfurt region). Their policies: policies.google.com/privacy, consumer.huawei.com/privacy, supabase.com/privacy.",
    ],
  },
  zh: {
    "6": [
      "6. 账户（可选）— 使用 Google 或电子邮件登录",
      "您可以在没有账户的情况下使用本应用。您可以通过浏览器使用 Google 登录，或使用发送到您邮箱的一次性验证码登录。登录由 Supabase（身份验证服务）处理，我们可能处理：电子邮件地址；在使用 Google 登录时还包括您的姓名、头像链接和 Google 账户标识符；以及内部用户 ID。这些信息用于管理账户、将 Pro 状态关联到账户，以及（在 Pro 下）同步。会话密钥保存在设备上。",
    ],
    "9": [
      "9. 付款（HUAWEI AppGallery）",
      "Pro 仅为自动续订订阅（包月或包年），并通过华为应用内支付（HUAWEI In-App Purchases，HMS IAP / AppGallery）处理。付款详情（银行卡等）仅由华为处理，我们看不到。对于一笔购买，华为会处理华为账号（HUAWEI ID）、产品标识符、购买令牌、订单和订阅标识符、到期日期以及自动续订状态。如果您已登录，该购买凭证会发送至华为服务器进行验证，并与您的 Pro 状态一并存储在我们的服务器（Supabase）上，且与您的账户关联。订阅会在每个周期结束时自动续订；如需取消：在应用中打开“账户 › 管理订阅”，或前往“设置 › 华为账号 › 付款与购买 › 订阅”（应用市场 › 我的 › 订阅 › Nibras QR）。",
    ],
    "11": [
      "11. 第三方处理者",
      "Google（通过浏览器的 Google 登录；ML Kit 在设备上运行）、华为（HUAWEI AppGallery — 分发与付款）、Supabase（身份验证、数据库和服务器功能；数据存储在欧盟法兰克福地区）。各方政策：policies.google.com/privacy、consumer.huawei.com/privacy、supabase.com/privacy。",
    ],
  },
};

const HUAWEI_REWRITES: [RegExp, string][] = [
  [/Google Play › 付款与订阅 › Nibras QR/g, "应用市场 › 我的 › 订阅 › Nibras QR（或在应用内：账户 › 管理订阅）"],
  [/Google Play › 付款与订阅/g, "应用市场 › 我的 › 订阅"],
  [/Google Play 和 RevenueCat/g, "华为"],
  [/Google Play › Ödənişlər və abunəliklər › Nibras QR bölməsindən/g, "AppGallery › Mən › Abunəliklər › Nibras QR (və ya tətbiqdə Hesab › İdarə et) bölməsindən"],
  [/Google Play › Payments & subscriptions › Nibras QR/g, "AppGallery › Me › Subscriptions › Nibras QR (or in the app: Account › Manage)"],
  [/Google Play › Ödənişlər və abunəliklər bölməsindən/g, "AppGallery › Mən › Abunəliklər bölməsindən"],
  [/Google Play və RevenueCat/g, "Huawei"],
  [/Google Play and RevenueCat/g, "Huawei"],
  [/Google Play/g, "HUAWEI AppGallery"],
];

export function huaweiPolicy(policy: QrPolicy, lang: "az" | "en" | "zh"): QrPolicy {
  const sections = HUAWEI_SECTIONS[lang];
  const out: string[] = [];
  const src = policy.paragraphs;
  for (let i = 0; i < src.length; i++) {
    const num = /^(\d+)\.\s/.exec(src[i])?.[1];
    if (num && sections[num]) {
      out.push(...sections[num]);
      i++; // skip the original body paragraph
      continue;
    }
    out.push(HUAWEI_REWRITES.reduce((s, [re, to]) => s.replace(re, to), src[i]));
  }
  return { ...policy, paragraphs: out };
}
