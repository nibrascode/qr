import { useI18n, type Lang } from "@/lib/i18n";
import { MOBILE_STRINGS, type MobileDict } from "./strings";

/**
 * Huawei build: the same UI strings with "Google Play" → "AppGallery"
 * (paywall subtitle, legal line, store-unavailable message, …).
 */
const cache = new Map<Lang, MobileDict>();
export function huaweiDict(lang: Lang): MobileDict {
  let d = cache.get(lang);
  if (!d) {
    d = Object.fromEntries(
      Object.entries(MOBILE_STRINGS[lang]).map(([k, v]) => [k, typeof v === "string" ? v.replace(/Google Play/g, "AppGallery") : v]),
    ) as MobileDict;
    cache.set(lang, d);
  }
  return d;
}

/** Email-code sign-in (Huawei build only). */
const AUTH = {
  az: {
    emailSignIn: "E-poçt ilə daxil ol",
    emailPlaceholder: "E-poçt ünvanı",
    sendCode: "Kod göndər",
    codeSent: "{email} ünvanına giriş kodu göndərdik.",
    codePlaceholder: "E-poçtdakı kod",
    verifyCode: "Təsdiq et",
    changeEmail: "Başqa e-poçt",
    or: "və ya",
    invalidEmail: "Düzgün e-poçt ünvanı yaz.",
    resend: "Kodu yenidən göndər",
    resendIn: "Yenidən göndər ({s} san.)",
    rateLimited: "Çox tez-tez kod istənildi. Bir az gözləyib yenidən cəhd et.",
    invalidCode: "Kod yanlışdır və ya vaxtı keçib. Yeni kod istə.",
    linkHint: "Kodu yuxarıya yaz və ya e-poçtdakı linki bu telefonda aç.",
  },
  en: {
    emailSignIn: "Sign in with email",
    emailPlaceholder: "Email address",
    sendCode: "Send code",
    codeSent: "We sent a sign-in code to {email}.",
    codePlaceholder: "Code from the email",
    verifyCode: "Verify",
    changeEmail: "Use another email",
    or: "or",
    invalidEmail: "Enter a valid email address.",
    resend: "Resend code",
    resendIn: "Resend in {s}s",
    rateLimited: "Too many code requests. Please wait a moment and try again.",
    invalidCode: "The code is wrong or has expired. Request a new one.",
    linkHint: "Enter the code above, or open the link in the email on this phone.",
  },
  ar: {
    emailSignIn: "الدخول بالبريد الإلكتروني",
    emailPlaceholder: "البريد الإلكتروني",
    sendCode: "إرسال الرمز",
    codeSent: "أرسلنا رمز الدخول إلى {email}.",
    codePlaceholder: "الرمز من البريد",
    verifyCode: "تأكيد",
    changeEmail: "بريد آخر",
    or: "أو",
    invalidEmail: "أدخل بريداً إلكترونياً صحيحاً.",
    resend: "إعادة إرسال الرمز",
    resendIn: "إعادة الإرسال بعد {s} ث",
    rateLimited: "طلبات كثيرة للرمز. انتظر قليلاً ثم حاول مجدداً.",
    invalidCode: "الرمز غير صحيح أو منتهي الصلاحية. اطلب رمزاً جديداً.",
    linkHint: "أدخل الرمز أعلاه، أو افتح الرابط في البريد على هذا الهاتف.",
  },
  ru: {
    emailSignIn: "Войти по email",
    emailPlaceholder: "Адрес email",
    sendCode: "Отправить код",
    codeSent: "Мы отправили код входа на {email}.",
    codePlaceholder: "Код из письма",
    verifyCode: "Подтвердить",
    changeEmail: "Другой email",
    or: "или",
    invalidEmail: "Введите корректный email.",
    resend: "Отправить код ещё раз",
    resendIn: "Повторно через {s} с",
    rateLimited: "Слишком много запросов кода. Подождите немного и попробуйте снова.",
    invalidCode: "Код неверный или устарел. Запросите новый.",
    linkHint: "Введите код выше или откройте ссылку из письма на этом телефоне.",
  },
  tr: {
    emailSignIn: "E-posta ile giriş yap",
    emailPlaceholder: "E-posta adresi",
    sendCode: "Kod gönder",
    codeSent: "{email} adresine giriş kodu gönderdik.",
    codePlaceholder: "E-postadaki kod",
    verifyCode: "Doğrula",
    changeEmail: "Başka e-posta",
    or: "veya",
    invalidEmail: "Geçerli bir e-posta adresi gir.",
    resend: "Kodu tekrar gönder",
    resendIn: "{s} sn sonra tekrar gönder",
    rateLimited: "Çok fazla kod istendi. Biraz bekleyip tekrar dene.",
    invalidCode: "Kod yanlış veya süresi dolmuş. Yeni kod iste.",
    linkHint: "Kodu yukarıya gir veya e-postadaki bağlantıyı bu telefonda aç.",
  },
} satisfies Record<Lang, Record<string, string>>;

export function useAuthM() {
  const { lang } = useI18n();
  return AUTH[lang];
}

/** Extra package name (Huawei weekly subscription). */
const PLANS = {
  az: { weekly: "Həftəlik" },
  en: { weekly: "Weekly" },
  ar: { weekly: "أسبوعي" },
  ru: { weekly: "Неделя" },
  tr: { weekly: "Haftalık" },
} satisfies Record<Lang, { weekly: string }>;

export function usePlanLabels() {
  const { lang } = useI18n();
  return PLANS[lang];
}

/**
 * Subscription disclosure + in-app subscription terms (both stores; `{store}`
 * is "AppGallery" or "Google Play"). AppGallery review asks for: price and
 * period next to the buy button (from the store), auto-renewal, how to cancel,
 * Restore, Terms and Privacy links.
 */
type SubsDict = {
  terms: string;
  autoRenew: string;
  cancelHuawei: string;
  cancelPlay: string;
  termsUpdated: string;
  termsBody: string[];
};
const SUBS = {
  az: {
    terms: "Abunə şərtləri",
    autoRenew:
      "Nibras QR Pro avtomatik yenilənən abunədir. Seçdiyin paketin yuxarıda göstərilən qiyməti {store} hesabından alış təsdiqlənəndə tutulur. Abunə hər dövrün (həftə, ay və ya il) sonunda eyni qiymətə avtomatik yenilənir, əgər dövr bitməmişdən ən azı 24 saat əvvəl ləğv edilməsə.",
    cancelHuawei: "Ləğv etmək üçün: Hesab › Abunəni idarə et, və ya Ayarlar › HUAWEI ID › Ödənişlər və alışlar › Abunələr.",
    cancelPlay: "Ləğv etmək üçün: Google Play › Ödənişlər və abunələr › Abunələr.",
    termsUpdated: "Qüvvəyə minmə tarixi: 3 dekabr 2026",
    termsBody: [
      "1. Abunə",
      "Nibras QR Pro tətbiqdə əlavə funksiyaları açır (paywall-da sadalanıb). Pulsuz funksiyalar pulsuz qalır.",
      "2. Qiymət və ödəniş",
      "Qiymət və müddət alışdan əvvəl göstərilir və {store} tərəfindən yerli valyutada tutulur. Ödəniş məlumatlarını biz görmürük.",
      "3. Avtomatik yenilənmə",
      "Abunə hər dövrün sonunda avtomatik yenilənir və növbəti dövrün haqqı dövr bitməzdən əvvəlki 24 saat ərzində tutulur. Yenilənmədən ən azı 24 saat əvvəl ləğv etsən, növbəti dövr üçün pul tutulmur.",
      "4. Ləğv və geri qaytarma",
      "Abunəni istənilən vaxt {store} abunə bölməsindən ləğv edə bilərsən; Pro cari dövrün sonuna qədər işləyir. Geri qaytarma {store} qaydaları ilə həyata keçirilir.",
      "5. Bərpa",
      "Telefonu dəyişsən və ya tətbiqi yenidən quraşdırsan, eyni {store} hesabı ilə «Alışları bərpa et» düyməsini bas.",
      "6. Əlaqə",
      "Suallar üçün: nibrascode@gmail.com. Ümumi şərtlər: nibrascode.com/terms.",
    ],
  },
  en: {
    terms: "Subscription terms",
    autoRenew:
      "Nibras QR Pro is an auto-renewable subscription. The price shown above for the plan you choose is charged to your {store} account when you confirm the purchase. The subscription renews automatically at the same price at the end of each period (week, month or year) unless it is cancelled at least 24 hours before the period ends.",
    cancelHuawei: "To cancel: Account › Manage subscription, or Settings › HUAWEI ID › Payments & purchases › Subscriptions.",
    cancelPlay: "To cancel: Google Play › Payments & subscriptions › Subscriptions.",
    termsUpdated: "Effective date: 3 December 2026",
    termsBody: [
      "1. Subscription",
      "Nibras QR Pro unlocks extra features in the app (listed on the paywall). Free features stay free.",
      "2. Price and payment",
      "The price and period are shown before you buy and are charged by {store} in your local currency. We never see your payment details.",
      "3. Auto-renewal",
      "The subscription renews automatically at the end of each period, and the next period is charged within 24 hours before the current one ends. Cancel at least 24 hours before renewal to avoid the next charge.",
      "4. Cancellation and refunds",
      "You can cancel at any time in the {store} subscriptions page; Pro stays active until the end of the current period. Refunds follow {store}'s rules.",
      "5. Restore",
      "After changing phones or reinstalling, tap “Restore purchases” while signed in with the same {store} account.",
      "6. Contact",
      "Questions: nibrascode@gmail.com. General terms: nibrascode.com/terms.",
    ],
  },
  ar: {
    terms: "شروط الاشتراك",
    autoRenew:
      "Nibras QR Pro اشتراك يتجدد تلقائياً. يُخصم السعر المعروض أعلاه للخطة التي تختارها من حسابك في {store} عند تأكيد الشراء. يتجدد الاشتراك تلقائياً بنفس السعر في نهاية كل فترة (أسبوع أو شهر أو سنة) ما لم يُلغَ قبل 24 ساعة على الأقل من نهاية الفترة.",
    cancelHuawei: "للإلغاء: الحساب › إدارة الاشتراك، أو الإعدادات › HUAWEI ID › المدفوعات والمشتريات › الاشتراكات.",
    cancelPlay: "للإلغاء: Google Play › المدفوعات والاشتراكات › الاشتراكات.",
    termsUpdated: "تاريخ السريان: 3 ديسمبر 2026",
    termsBody: [
      "1. الاشتراك",
      "يفتح Nibras QR Pro ميزات إضافية في التطبيق (مذكورة في شاشة الاشتراك). تبقى الميزات المجانية مجانية.",
      "2. السعر والدفع",
      "يُعرض السعر والمدة قبل الشراء ويُخصمان عبر {store} بعملتك المحلية. لا نرى بيانات الدفع.",
      "3. التجديد التلقائي",
      "يتجدد الاشتراك تلقائياً في نهاية كل فترة، وتُخصم الفترة التالية خلال 24 ساعة قبل انتهاء الحالية. ألغِ قبل 24 ساعة على الأقل لتجنب الخصم التالي.",
      "4. الإلغاء والاسترداد",
      "يمكنك الإلغاء في أي وقت من صفحة الاشتراكات في {store}؛ يبقى Pro فعالاً حتى نهاية الفترة الحالية. يخضع الاسترداد لقواعد {store}.",
      "5. الاستعادة",
      "بعد تغيير الهاتف أو إعادة التثبيت، اضغط «استعادة المشتريات» بنفس حساب {store}.",
      "6. التواصل",
      "للأسئلة: nibrascode@gmail.com. الشروط العامة: nibrascode.com/terms.",
    ],
  },
  ru: {
    terms: "Условия подписки",
    autoRenew:
      "Nibras QR Pro — автоматически продлеваемая подписка. Цена выбранного плана, указанная выше, списывается с аккаунта {store} при подтверждении покупки. Подписка автоматически продлевается по той же цене в конце каждого периода (неделя, месяц или год), если её не отменить минимум за 24 часа до окончания периода.",
    cancelHuawei: "Отмена: Аккаунт › Управлять подпиской или Настройки › HUAWEI ID › Платежи и покупки › Подписки.",
    cancelPlay: "Отмена: Google Play › Платежи и подписки › Подписки.",
    termsUpdated: "Дата вступления в силу: 3 декабря 2026",
    termsBody: [
      "1. Подписка",
      "Nibras QR Pro открывает дополнительные функции (перечислены на экране подписки). Бесплатные функции остаются бесплатными.",
      "2. Цена и оплата",
      "Цена и период показываются до покупки и списываются {store} в местной валюте. Мы не видим ваши платёжные данные.",
      "3. Автопродление",
      "Подписка продлевается автоматически в конце каждого периода; оплата следующего периода списывается в течение 24 часов до окончания текущего. Отмените минимум за 24 часа, чтобы избежать списания.",
      "4. Отмена и возврат",
      "Отменить можно в любое время в разделе подписок {store}; Pro действует до конца текущего периода. Возвраты — по правилам {store}.",
      "5. Восстановление",
      "После смены телефона или переустановки нажмите «Восстановить покупки» с тем же аккаунтом {store}.",
      "6. Контакты",
      "Вопросы: nibrascode@gmail.com. Общие условия: nibrascode.com/terms.",
    ],
  },
  tr: {
    terms: "Abonelik şartları",
    autoRenew:
      "Nibras QR Pro otomatik yenilenen bir aboneliktir. Seçtiğin paketin yukarıda gösterilen fiyatı, satın almayı onayladığında {store} hesabından alınır. Abonelik, dönem bitmeden en az 24 saat önce iptal edilmezse her dönemin (hafta, ay veya yıl) sonunda aynı fiyatla otomatik yenilenir.",
    cancelHuawei: "İptal için: Hesap › Aboneliği yönet veya Ayarlar › HUAWEI ID › Ödemeler ve satın alımlar › Abonelikler.",
    cancelPlay: "İptal için: Google Play › Ödemeler ve abonelikler › Abonelikler.",
    termsUpdated: "Yürürlük tarihi: 3 Aralık 2026",
    termsBody: [
      "1. Abonelik",
      "Nibras QR Pro uygulamada ek özellikleri açar (abonelik ekranında listelenir). Ücretsiz özellikler ücretsiz kalır.",
      "2. Fiyat ve ödeme",
      "Fiyat ve süre satın almadan önce gösterilir ve {store} tarafından yerel para biriminde alınır. Ödeme bilgilerini görmeyiz.",
      "3. Otomatik yenileme",
      "Abonelik her dönemin sonunda otomatik yenilenir; sonraki dönem ücreti mevcut dönem bitmeden önceki 24 saat içinde alınır. Ücret alınmaması için yenilemeden en az 24 saat önce iptal et.",
      "4. İptal ve iade",
      "İstediğin zaman {store} abonelikler sayfasından iptal edebilirsin; Pro mevcut dönemin sonuna kadar çalışır. İadeler {store} kurallarına tabidir.",
      "5. Geri yükleme",
      "Telefon değiştirdikten veya yeniden yükledikten sonra aynı {store} hesabıyla «Satın alımları geri yükle»ye dokun.",
      "6. İletişim",
      "Sorular: nibrascode@gmail.com. Genel şartlar: nibrascode.com/terms.",
    ],
  },
} satisfies Record<Lang, SubsDict>;

/** Simplified Chinese subscription terms (AppGallery review). Not a full app language. */
const SUBS_ZH: SubsDict = {
  terms: "订阅条款",
  autoRenew:
    "Nibras QR Pro 是自动续订订阅。您选择的套餐将按上方显示的价格，在确认购买时从您的 {store} 账户扣费。除非在周期结束前至少 24 小时取消，否则订阅将在每个周期（月或年）结束时按相同价格自动续订。",
  cancelHuawei: "取消方式：账户 › 管理订阅，或 设置 › 华为账号 › 付款与购买 › 订阅。",
  cancelPlay: "取消方式：Google Play › 付款与订阅 › 订阅。",
  termsUpdated: "生效日期：2026年12月3日",
  termsBody: [
    "1. 订阅",
    "Nibras QR Pro 解锁应用中的额外功能（见订阅页面所列）。免费功能仍可免费使用。",
    "2. 价格与付款",
    "价格和周期在购买前显示，并由 {store} 以当地货币扣费。我们不会看到您的付款详情。",
    "3. 自动续订",
    "订阅会在每个周期结束时自动续订，下一周期的费用会在当前周期结束前 24 小时内扣除。如需避免下次扣费，请至少提前 24 小时取消。",
    "4. 取消与退款",
    "您可以随时在 {store} 的订阅页面取消；Pro 将持续到当前周期结束。退款遵循 {store} 的规则。",
    "5. 恢复购买",
    "更换手机或重新安装后，请使用同一 {store} 账户点按“恢复购买”。",
    "6. 联系方式",
    "如有疑问，请发送邮件至 nibrascode@gmail.com。一般条款：nibrascode.com/terms。",
  ],
};

export function useSubsM(isHuawei: boolean, langOverride?: "az" | "en" | "zh") {
  const { lang } = useI18n();
  const d = langOverride === "zh" ? SUBS_ZH : SUBS[langOverride ?? lang];
  const store = isHuawei ? "AppGallery" : "Google Play";
  const sub = (text: string) => text.replace(/\{store\}/g, store);
  return {
    terms: d.terms,
    autoRenew: sub(d.autoRenew),
    cancel: isHuawei ? d.cancelHuawei : d.cancelPlay,
    termsUpdated: d.termsUpdated,
    termsBody: d.termsBody.map(sub),
  };
}
