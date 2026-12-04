import { useI18n, type Lang } from "@/lib/i18n";

/**
 * Strings for the privacy-consent dialog, sign-in consent, subscription
 * consent, friendly HUAWEI IAP errors and the contact entry (AppGallery review
 * 2026-12-04: guidelines 3.1, 6.2, 7.1, 7.5, 7.6, 11.2).
 * The consent dialog also has Simplified Chinese (shown when the device
 * language is Chinese), as AppGallery asks for a zh-CN privacy text.
 */
export type ConsentDict = {
  title: string;
  intro: string;
  bullets: string[];
  outro: string;
  readPolicy: string;
  readTerms: string;
  agree: string;
  disagree: string;
  declinedTitle: string;
  declinedBody: string;
  useBasic: string;
  back: string;
};

const CONSENT: Record<Lang | "zh", ConsentDict> = {
  en: {
    title: "Privacy Policy",
    intro:
      "Welcome to Nibras QR (developer: Mahir Aliyev). Before you start, please read the Privacy Policy and the Subscription Terms. In short:",
    bullets: [
      "Creating, designing and scanning codes works on your device. Camera images are processed on the device and are never stored or uploaded.",
      "The camera is used only when you open the scanner, after you allow it.",
      "Only if you sign in, buy Pro or use cloud features do we process your account data (email, name), purchase data and dynamic-link statistics (Supabase, HUAWEI IAP).",
      "Third-party SDKs: HMS Core IAP and AppGallery update (Huawei), Google ML Kit (on-device scanning). They start only after you agree.",
      "You can withdraw consent or delete your account at any time in Account.",
    ],
    outro:
      "Tap “Agree” to accept the Privacy Policy. If you tap “Disagree”, you can still use the offline features (create and scan) without sign-in, purchases or update checks.",
    readPolicy: "Privacy Policy",
    readTerms: "Subscription Terms",
    agree: "Agree",
    disagree: "Disagree",
    declinedTitle: "Continue without agreeing?",
    declinedBody:
      "Without your consent, Nibras QR works in basic offline mode: create, design and scan codes on this device. Sign-in, Pro purchases, cloud sync, dynamic QR codes and update checks stay off. You can agree later in Account › Privacy.",
    useBasic: "Use basic mode",
    back: "Back",
  },
  az: {
    title: "Məxfilik siyasəti",
    intro:
      "Nibras QR-a xoş gəldin (developer: Mahir Aliyev). Başlamazdan əvvəl Məxfilik siyasətini və Abunə şərtlərini oxu. Qısaca:",
    bullets: [
      "Kod yaratmaq, dizayn etmək və skan etmək cihazında işləyir. Kamera görüntüləri cihazda emal olunur, heç vaxt saxlanmır və göndərilmir.",
      "Kamera yalnız skaneri açanda, sən icazə verdikdən sonra istifadə olunur.",
      "Yalnız daxil olsan, Pro alsan və ya bulud funksiyalarından istifadə etsən, hesab məlumatların (e-poçt, ad), alış məlumatları və dinamik link statistikası emal olunur (Supabase, HUAWEI IAP).",
      "Üçüncü tərəf SDK-lar: HMS Core IAP və AppGallery yeniləmə (Huawei), Google ML Kit (cihazda skan). Onlar yalnız razılıq verdikdən sonra işə düşür.",
      "Razılığı istənilən vaxt geri götürə və ya hesabını Hesab bölməsində silə bilərsən.",
    ],
    outro:
      "Məxfilik siyasətini qəbul etmək üçün «Razıyam» düyməsini bas. «Razı deyiləm» seçsən, oflayn funksiyalardan (yaratma və skan) giriş, alış və yeniləmə yoxlaması olmadan istifadə edə bilərsən.",
    readPolicy: "Məxfilik siyasəti",
    readTerms: "Abunə şərtləri",
    agree: "Razıyam",
    disagree: "Razı deyiləm",
    declinedTitle: "Razılıq vermədən davam edilsin?",
    declinedBody:
      "Razılıq olmadan Nibras QR əsas oflayn rejimdə işləyir: bu cihazda kod yaratmaq, dizayn etmək və skan etmək. Giriş, Pro alışı, bulud sinxronizasiyası, dinamik QR və yeniləmə yoxlaması sönülü qalır. Sonra Hesab › Məxfilik bölməsində razılıq verə bilərsən.",
    useBasic: "Əsas rejimdə istifadə et",
    back: "Geri",
  },
  ar: {
    title: "سياسة الخصوصية",
    intro:
      "مرحباً بك في Nibras QR (المطوّر: Mahir Aliyev). قبل البدء، يُرجى قراءة سياسة الخصوصية وشروط الاشتراك. باختصار:",
    bullets: [
      "إنشاء الرموز وتصميمها ومسحها يتم على جهازك. تُعالَج صور الكاميرا على الجهاز ولا تُحفَظ ولا تُرسَل أبداً.",
      "تُستخدم الكاميرا فقط عند فتح الماسح وبعد موافقتك.",
      "لا نعالج بيانات حسابك (البريد، الاسم) وبيانات الشراء وإحصاءات الروابط الديناميكية إلا إذا سجّلت الدخول أو اشتريت Pro أو استخدمت الميزات السحابية (Supabase، HUAWEI IAP).",
      "حِزم الطرف الثالث: HMS Core IAP وتحديث AppGallery (هواوي)، وGoogle ML Kit (مسح على الجهاز). لا تعمل إلا بعد موافقتك.",
      "يمكنك سحب موافقتك أو حذف حسابك في أي وقت من قسم الحساب.",
    ],
    outro:
      "اضغط «أوافق» لقبول سياسة الخصوصية. إذا ضغطت «لا أوافق» يمكنك استخدام الميزات دون اتصال (الإنشاء والمسح) دون تسجيل دخول أو مشتريات أو فحص تحديثات.",
    readPolicy: "سياسة الخصوصية",
    readTerms: "شروط الاشتراك",
    agree: "أوافق",
    disagree: "لا أوافق",
    declinedTitle: "المتابعة دون موافقة؟",
    declinedBody:
      "دون موافقتك يعمل Nibras QR في الوضع الأساسي دون اتصال: إنشاء الرموز وتصميمها ومسحها على هذا الجهاز. يبقى تسجيل الدخول وشراء Pro والمزامنة السحابية ورموز QR الديناميكية وفحص التحديثات متوقفة. يمكنك الموافقة لاحقاً من الحساب › الخصوصية.",
    useBasic: "استخدام الوضع الأساسي",
    back: "رجوع",
  },
  ru: {
    title: "Политика конфиденциальности",
    intro:
      "Добро пожаловать в Nibras QR (разработчик: Mahir Aliyev). Перед началом прочитайте Политику конфиденциальности и Условия подписки. Кратко:",
    bullets: [
      "Создание, оформление и сканирование кодов работает на устройстве. Изображения с камеры обрабатываются на устройстве и никогда не сохраняются и не отправляются.",
      "Камера используется только при открытии сканера и после вашего разрешения.",
      "Данные аккаунта (email, имя), данные покупок и статистика динамических ссылок обрабатываются, только если вы входите, покупаете Pro или используете облачные функции (Supabase, HUAWEI IAP).",
      "Сторонние SDK: HMS Core IAP и обновления AppGallery (Huawei), Google ML Kit (сканирование на устройстве). Они запускаются только после вашего согласия.",
      "Вы можете отозвать согласие или удалить аккаунт в любое время в разделе «Аккаунт».",
    ],
    outro:
      "Нажмите «Согласен», чтобы принять Политику конфиденциальности. Если нажмёте «Не согласен», офлайн-функции (создание и сканирование) останутся доступны без входа, покупок и проверки обновлений.",
    readPolicy: "Политика конфиденциальности",
    readTerms: "Условия подписки",
    agree: "Согласен",
    disagree: "Не согласен",
    declinedTitle: "Продолжить без согласия?",
    declinedBody:
      "Без согласия Nibras QR работает в базовом офлайн-режиме: создание, оформление и сканирование кодов на этом устройстве. Вход, покупка Pro, облачная синхронизация, динамические QR и проверка обновлений отключены. Согласие можно дать позже: Аккаунт › Конфиденциальность.",
    useBasic: "Базовый режим",
    back: "Назад",
  },
  tr: {
    title: "Gizlilik Politikası",
    intro:
      "Nibras QR'a hoş geldin (geliştirici: Mahir Aliyev). Başlamadan önce Gizlilik Politikası'nı ve Abonelik Şartları'nı oku. Kısaca:",
    bullets: [
      "Kod oluşturma, tasarlama ve tarama cihazında çalışır. Kamera görüntüleri cihazda işlenir, asla saklanmaz ve gönderilmez.",
      "Kamera yalnızca tarayıcıyı açtığında ve izin verdikten sonra kullanılır.",
      "Hesap verilerin (e-posta, ad), satın alma verileri ve dinamik bağlantı istatistikleri yalnızca giriş yaparsan, Pro alırsan veya bulut özelliklerini kullanırsan işlenir (Supabase, HUAWEI IAP).",
      "Üçüncü taraf SDK'lar: HMS Core IAP ve AppGallery güncelleme (Huawei), Google ML Kit (cihazda tarama). Yalnızca onay verdikten sonra başlarlar.",
      "Onayını istediğin zaman geri alabilir veya hesabını Hesap bölümünden silebilirsin.",
    ],
    outro:
      "Gizlilik Politikası'nı kabul etmek için «Kabul ediyorum»a dokun. «Kabul etmiyorum» dersen çevrimdışı özellikleri (oluşturma ve tarama) giriş, satın alma ve güncelleme kontrolü olmadan kullanabilirsin.",
    readPolicy: "Gizlilik Politikası",
    readTerms: "Abonelik Şartları",
    agree: "Kabul ediyorum",
    disagree: "Kabul etmiyorum",
    declinedTitle: "Onay vermeden devam edilsin mi?",
    declinedBody:
      "Onay olmadan Nibras QR temel çevrimdışı modda çalışır: bu cihazda kod oluşturma, tasarlama ve tarama. Giriş, Pro satın alma, bulut senkronizasyonu, dinamik QR ve güncelleme kontrolü kapalı kalır. Daha sonra Hesap › Gizlilik bölümünden onay verebilirsin.",
    useBasic: "Temel modu kullan",
    back: "Geri",
  },
  zh: {
    title: "隐私政策",
    intro: "欢迎使用 Nibras QR（开发者：Mahir Aliyev）。开始使用前，请阅读《隐私政策》和《订阅条款》。概要如下：",
    bullets: [
      "创建、设计和扫描二维码均在您的设备上完成。相机画面仅在设备上处理，不会被保存或上传。",
      "仅在您打开扫描器并授权后才会使用相机。",
      "仅当您登录、购买 Pro 或使用云功能时，我们才会处理您的账户信息（电子邮件地址、姓名）、购买信息和动态链接统计（Supabase、华为应用内支付）。",
      "第三方 SDK：HMS Core 应用内支付和 AppGallery 应用更新（华为）、Google ML Kit（设备端扫描）。仅在您同意后才会启动。",
      "您可以随时在“账户”中撤回同意或注销账户。",
    ],
    outro: "点击“同意”即表示您接受《隐私政策》。如点击“不同意”，您仍可在不登录、不购买、不检查更新的情况下使用离线功能（创建和扫描）。",
    readPolicy: "《隐私政策》",
    readTerms: "《订阅条款》",
    agree: "同意",
    disagree: "不同意",
    declinedTitle: "不同意并继续？",
    declinedBody:
      "未经您的同意，Nibras QR 将以基本离线模式运行：仅可在本设备上创建、设计和扫描二维码。登录、购买 Pro、云同步、动态二维码和更新检查将保持关闭。您之后可以在“账户 › 隐私”中同意。",
    useBasic: "使用基本模式",
    back: "返回",
  },
};

/** Device set to Chinese → zh dialog (AppGallery asks for Simplified Chinese). */
function deviceIsChinese(): boolean {
  try {
    return typeof navigator !== "undefined" && /^zh\b/i.test(navigator.language || "");
  } catch {
    return false;
  }
}

export function useConsentM(): ConsentDict & { zh: boolean } {
  const { lang } = useI18n();
  const zh = deviceIsChinese();
  return { ...CONSENT[zh ? "zh" : lang], zh };
}

type ComplianceDict = {
  signInAgree: string;
  signInAgreeTerms: string;
  signInMustAgree: string;
  needConsent: string;
  giveConsent: string;
  privacySection: string;
  consentGiven: string;
  consentNotGiven: string;
  withdraw: string;
  withdrawBody: string;
  withdrawConfirm: string;
  withdrawn: string;
  renewAgree: string;
  renewMustAgree: string;
  perMonthRenew: string;
  perYearRenew: string;
  manage: string;
  contact: string;
  contactBody: string;
  developer: string;
  iap: {
    noCheckout: string;
    notLoggedIn: string;
    notActivated: string;
    network: string;
    area: string;
    agreement: string;
    risk: string;
    pending: string;
    frequent: string;
    hmsCore: string;
    generic: string;
  };
};

const COMPLIANCE: Record<Lang, ComplianceDict> = {
  en: {
    signInAgree: "I agree to the",
    signInAgreeTerms: "and the",
    signInMustAgree: "Please tick the box to agree to the Privacy Policy first.",
    needConsent: "This feature needs your consent to the Privacy Policy.",
    giveConsent: "Review and agree",
    privacySection: "Privacy",
    consentGiven: "You agreed to the Privacy Policy.",
    consentNotGiven: "Basic mode: you have not agreed to the Privacy Policy.",
    withdraw: "Withdraw consent",
    withdrawBody:
      "You will be signed out on this device and Nibras QR will stop all network features (sign-in, purchases, sync, update checks). Codes saved on this device stay. To delete your server data, use “Delete account” first.",
    withdrawConfirm: "Withdraw",
    withdrawn: "Consent withdrawn. Basic offline mode is on.",
    renewAgree: "I agree that the subscription renews automatically and to the",
    renewMustAgree: "Please tick the box to agree to automatic renewal first.",
    perMonthRenew: "per month · renews automatically",
    perYearRenew: "per year · renews automatically",
    manage: "Manage subscription",
    contact: "Contact & feedback",
    contactBody: "Email: nibrascode@gmail.com",
    developer: "Developer: Mahir Aliyev",
    iap: {
      noCheckout: "The HUAWEI payment screen could not be opened. Please update HMS Core (AppGallery › Me › Updates) and try again.",
      notLoggedIn: "Sign in to your HUAWEI ID to continue with the purchase.",
      notActivated: "This plan is temporarily unavailable. Please try again later.",
      network: "No connection to HUAWEI payment. Check your internet connection and try again.",
      area: "In-app purchases are not available for the country/region of your HUAWEI ID.",
      agreement: "Please accept the HUAWEI IAP user agreement to continue.",
      risk: "HUAWEI payment rejected this operation for security reasons. Please try again later.",
      pending: "Your payment is being processed. Pro will turn on automatically when it completes.",
      frequent: "Too many attempts. Please wait a moment and try again.",
      hmsCore: "HMS Core is required for purchases. Install or update HMS Core from AppGallery and try again.",
      generic: "The purchase could not be completed (code {code}). Please try again.",
    },
  },
  az: {
    signInAgree: "Razıyam:",
    signInAgreeTerms: "və",
    signInMustAgree: "Əvvəlcə qutunu işarələyib Məxfilik siyasəti ilə razılaş.",
    needConsent: "Bu funksiya üçün Məxfilik siyasətinə razılıq lazımdır.",
    giveConsent: "Oxu və razılaş",
    privacySection: "Məxfilik",
    consentGiven: "Məxfilik siyasəti ilə razılaşmısan.",
    consentNotGiven: "Əsas rejim: Məxfilik siyasətinə razılıq verilməyib.",
    withdraw: "Razılığı geri götür",
    withdrawBody:
      "Bu cihazda hesabdan çıxılacaq və Nibras QR bütün şəbəkə funksiyalarını (giriş, alış, sinxronizasiya, yeniləmə yoxlaması) dayandıracaq. Cihazda saxlanılan kodlar qalır. Serverdəki məlumatları silmək üçün əvvəlcə «Hesabı sil» seç.",
    withdrawConfirm: "Geri götür",
    withdrawn: "Razılıq geri götürüldü. Əsas oflayn rejim aktivdir.",
    renewAgree: "Abunənin avtomatik yenilənməsi ilə razıyam və qəbul edirəm:",
    renewMustAgree: "Əvvəlcə qutunu işarələyib avtomatik yenilənmə ilə razılaş.",
    perMonthRenew: "aylıq · avtomatik yenilənir",
    perYearRenew: "illik · avtomatik yenilənir",
    manage: "Abunəni idarə et",
    contact: "Əlaqə və rəy",
    contactBody: "E-poçt: nibrascode@gmail.com",
    developer: "Developer: Mahir Aliyev",
    iap: {
      noCheckout: "HUAWEI ödəniş ekranı açılmadı. HMS Core-u yenilə (AppGallery › Mən › Yeniləmələr) və yenidən cəhd et.",
      notLoggedIn: "Alışı davam etdirmək üçün HUAWEI ID-yə daxil ol.",
      notActivated: "Bu paket müvəqqəti əlçatan deyil. Bir az sonra yenidən cəhd et.",
      network: "HUAWEI ödənişi ilə əlaqə yoxdur. İnterneti yoxla və yenidən cəhd et.",
      area: "HUAWEI ID-nin ölkəsi/regionu üçün tətbiqdaxili alışlar əlçatan deyil.",
      agreement: "Davam etmək üçün HUAWEI IAP istifadəçi razılaşmasını qəbul et.",
      risk: "HUAWEI ödənişi təhlükəsizlik səbəbilə bu əməliyyatı rədd etdi. Bir az sonra yenidən cəhd et.",
      pending: "Ödənişin emal olunur. Tamamlananda Pro avtomatik aktivləşəcək.",
      frequent: "Çox cəhd edildi. Bir az gözlə və yenidən cəhd et.",
      hmsCore: "Alış üçün HMS Core lazımdır. AppGallery-dən HMS Core-u quraşdır və ya yenilə, sonra yenidən cəhd et.",
      generic: "Alış tamamlanmadı (kod {code}). Yenidən cəhd et.",
    },
  },
  ar: {
    signInAgree: "أوافق على",
    signInAgreeTerms: "و",
    signInMustAgree: "يُرجى تحديد المربع للموافقة على سياسة الخصوصية أولاً.",
    needConsent: "تتطلب هذه الميزة موافقتك على سياسة الخصوصية.",
    giveConsent: "مراجعة والموافقة",
    privacySection: "الخصوصية",
    consentGiven: "لقد وافقت على سياسة الخصوصية.",
    consentNotGiven: "الوضع الأساسي: لم توافق على سياسة الخصوصية.",
    withdraw: "سحب الموافقة",
    withdrawBody:
      "سيتم تسجيل خروجك على هذا الجهاز وسيوقف Nibras QR جميع ميزات الشبكة (تسجيل الدخول، المشتريات، المزامنة، فحص التحديثات). تبقى الرموز المحفوظة على الجهاز. لحذف بياناتك من الخادم استخدم «حذف الحساب» أولاً.",
    withdrawConfirm: "سحب",
    withdrawn: "تم سحب الموافقة. الوضع الأساسي دون اتصال مفعّل.",
    renewAgree: "أوافق على التجديد التلقائي للاشتراك وعلى",
    renewMustAgree: "يُرجى تحديد المربع للموافقة على التجديد التلقائي أولاً.",
    perMonthRenew: "شهرياً · يتجدد تلقائياً",
    perYearRenew: "سنوياً · يتجدد تلقائياً",
    manage: "إدارة الاشتراك",
    contact: "التواصل والملاحظات",
    contactBody: "البريد: nibrascode@gmail.com",
    developer: "المطوّر: Mahir Aliyev",
    iap: {
      noCheckout: "تعذّر فتح شاشة الدفع من هواوي. حدّث HMS Core (AppGallery › أنا › التحديثات) ثم حاول مجدداً.",
      notLoggedIn: "سجّل الدخول إلى HUAWEI ID لمتابعة الشراء.",
      notActivated: "هذه الخطة غير متاحة مؤقتاً. حاول لاحقاً.",
      network: "لا يوجد اتصال بخدمة الدفع من هواوي. تحقق من الإنترنت وحاول مجدداً.",
      area: "المشتريات داخل التطبيق غير متاحة لبلد/منطقة HUAWEI ID الخاص بك.",
      agreement: "يُرجى قبول اتفاقية مستخدم HUAWEI IAP للمتابعة.",
      risk: "رفضت خدمة الدفع من هواوي هذه العملية لأسباب أمنية. حاول لاحقاً.",
      pending: "جارٍ معالجة الدفع. سيتم تفعيل Pro تلقائياً عند اكتماله.",
      frequent: "محاولات كثيرة. انتظر قليلاً ثم حاول مجدداً.",
      hmsCore: "يلزم HMS Core للشراء. ثبّت HMS Core أو حدّثه من AppGallery ثم حاول مجدداً.",
      generic: "تعذّر إتمام الشراء (الرمز {code}). حاول مجدداً.",
    },
  },
  ru: {
    signInAgree: "Я принимаю",
    signInAgreeTerms: "и",
    signInMustAgree: "Сначала отметьте согласие с Политикой конфиденциальности.",
    needConsent: "Для этой функции нужно согласие с Политикой конфиденциальности.",
    giveConsent: "Прочитать и согласиться",
    privacySection: "Конфиденциальность",
    consentGiven: "Вы согласились с Политикой конфиденциальности.",
    consentNotGiven: "Базовый режим: согласие с Политикой конфиденциальности не дано.",
    withdraw: "Отозвать согласие",
    withdrawBody:
      "Вы выйдете из аккаунта на этом устройстве, и Nibras QR отключит все сетевые функции (вход, покупки, синхронизация, проверка обновлений). Коды на устройстве сохранятся. Чтобы удалить данные на сервере, сначала используйте «Удалить аккаунт».",
    withdrawConfirm: "Отозвать",
    withdrawn: "Согласие отозвано. Включён базовый офлайн-режим.",
    renewAgree: "Я согласен с автоматическим продлением подписки и принимаю",
    renewMustAgree: "Сначала отметьте согласие с автоматическим продлением.",
    perMonthRenew: "в месяц · продлевается автоматически",
    perYearRenew: "в год · продлевается автоматически",
    manage: "Управление подпиской",
    contact: "Связь и отзывы",
    contactBody: "Email: nibrascode@gmail.com",
    developer: "Разработчик: Mahir Aliyev",
    iap: {
      noCheckout: "Не удалось открыть экран оплаты HUAWEI. Обновите HMS Core (AppGallery › Я › Обновления) и повторите.",
      notLoggedIn: "Войдите в HUAWEI ID, чтобы продолжить покупку.",
      notActivated: "Этот тариф временно недоступен. Попробуйте позже.",
      network: "Нет связи с платёжной службой HUAWEI. Проверьте интернет и повторите.",
      area: "Встроенные покупки недоступны для страны/региона вашего HUAWEI ID.",
      agreement: "Примите пользовательское соглашение HUAWEI IAP, чтобы продолжить.",
      risk: "Платёжная служба HUAWEI отклонила операцию по соображениям безопасности. Попробуйте позже.",
      pending: "Платёж обрабатывается. Pro включится автоматически после завершения.",
      frequent: "Слишком много попыток. Подождите немного и повторите.",
      hmsCore: "Для покупок нужен HMS Core. Установите или обновите HMS Core в AppGallery и повторите.",
      generic: "Покупку не удалось завершить (код {code}). Попробуйте ещё раз.",
    },
  },
  tr: {
    signInAgree: "Kabul ediyorum:",
    signInAgreeTerms: "ve",
    signInMustAgree: "Önce kutuyu işaretleyerek Gizlilik Politikası'nı kabul et.",
    needConsent: "Bu özellik için Gizlilik Politikası'na onay gerekir.",
    giveConsent: "İncele ve kabul et",
    privacySection: "Gizlilik",
    consentGiven: "Gizlilik Politikası'nı kabul ettin.",
    consentNotGiven: "Temel mod: Gizlilik Politikası'na onay verilmedi.",
    withdraw: "Onayı geri al",
    withdrawBody:
      "Bu cihazda oturumun kapatılacak ve Nibras QR tüm ağ özelliklerini (giriş, satın alma, senkronizasyon, güncelleme kontrolü) durduracak. Cihazdaki kodlar kalır. Sunucudaki verilerini silmek için önce «Hesabı sil»i kullan.",
    withdrawConfirm: "Geri al",
    withdrawn: "Onay geri alındı. Temel çevrimdışı mod açık.",
    renewAgree: "Aboneliğin otomatik yenilenmesini kabul ediyorum ve şunu onaylıyorum:",
    renewMustAgree: "Önce kutuyu işaretleyerek otomatik yenilemeyi kabul et.",
    perMonthRenew: "aylık · otomatik yenilenir",
    perYearRenew: "yıllık · otomatik yenilenir",
    manage: "Aboneliği yönet",
    contact: "İletişim ve geri bildirim",
    contactBody: "E-posta: nibrascode@gmail.com",
    developer: "Geliştirici: Mahir Aliyev",
    iap: {
      noCheckout: "HUAWEI ödeme ekranı açılamadı. HMS Core'u güncelle (AppGallery › Ben › Güncellemeler) ve tekrar dene.",
      notLoggedIn: "Satın almaya devam etmek için HUAWEI ID'ne giriş yap.",
      notActivated: "Bu paket geçici olarak kullanılamıyor. Daha sonra tekrar dene.",
      network: "HUAWEI ödeme hizmetine bağlanılamadı. İnterneti kontrol edip tekrar dene.",
      area: "HUAWEI ID'nin ülkesi/bölgesi için uygulama içi satın alma kullanılamıyor.",
      agreement: "Devam etmek için HUAWEI IAP kullanıcı sözleşmesini kabul et.",
      risk: "HUAWEI ödeme bu işlemi güvenlik nedeniyle reddetti. Daha sonra tekrar dene.",
      pending: "Ödemen işleniyor. Tamamlandığında Pro otomatik açılacak.",
      frequent: "Çok fazla deneme. Biraz bekleyip tekrar dene.",
      hmsCore: "Satın alma için HMS Core gerekir. AppGallery'den HMS Core'u yükle veya güncelle ve tekrar dene.",
      generic: "Satın alma tamamlanamadı (kod {code}). Tekrar dene.",
    },
  },
};

export function complianceDict(lang: Lang): ComplianceDict {
  return COMPLIANCE[lang];
}

export function useComplianceM(): ComplianceDict {
  const { lang } = useI18n();
  return COMPLIANCE[lang];
}
