export type Language = "fr" | "ar";
export type SkuId = "pack" | "shampoo" | "mask" | "serum";

export const PACK_PRICE = 399;
export const ITEM_PRICE = 149;
export const SELLER_NUMBER = "212662203950";
export const SELLER_DISPLAY = "+212 6 62 20 39 50";

export interface CatalogSku {
  id: SkuId;
  name: { fr: string; ar: string };
  detail: { fr: string; ar: string };
  price: number;
  image: string;
}

export const CATALOG_SKUS: CatalogSku[] = [
  {
    id: "pack",
    name: {
      fr: "Pack Complet INECTO (3 soins)",
      ar: "المجموعة الكاملة INECTO (3 منتجات)",
    },
    detail: {
      fr: "Shampooing 850 ml + Masque 1000 ml + Sérum 100 ml",
      ar: "شامبو 850 مل + ماسك 1000 مل + سيروم 100 مل",
    },
    price: PACK_PRICE,
    image: "/images/pack-boxed.webp",
  },
  {
    id: "shampoo",
    name: {
      fr: "Shampooing INECTO (850 ml)",
      ar: "شامبو INECTO (850 مل)",
    },
    detail: {
      fr: "Soin lavant Golden Keratin & Top Protein",
      ar: "شامبو منظف بالكيراتين والبروتين",
    },
    price: ITEM_PRICE,
    image: "/images/shampoo-clean.webp",
  },
  {
    id: "mask",
    name: {
      fr: "Masque INECTO (1000 ml)",
      ar: "ماسك INECTO (1000 مل)",
    },
    detail: {
      fr: "Masque capillaire nourrissant grand format",
      ar: "ماسك مغذي للشعر بحجم عائلي كبير",
    },
    price: ITEM_PRICE,
    image: "/images/mask-clean.webp",
  },
  {
    id: "serum",
    name: {
      fr: "Sérum INECTO (100 ml)",
      ar: "سيروم INECTO (100 مل)",
    },
    detail: {
      fr: "Sérum brillance & finition soyeuse",
      ar: "سيروم اللمعان واللمسة الحريرية",
    },
    price: ITEM_PRICE,
    image: "/images/serum-clean.webp",
  },
];

export const MOROCCAN_CITIES: Array<[string, string]> = [
  ["Casablanca", "الدار البيضاء"],
  ["Rabat", "الرباط"],
  ["Marrakech", "مراكش"],
  ["Tanger", "طنجة"],
  ["Fès", "فاس"],
  ["Agadir", "أكادير"],
  ["Meknès", "مكناس"],
  ["Oujda", "وجدة"],
  ["Salé", "سلا"],
  ["Kénitra", "القنيطرة"],
  ["Tétouan", "تطوان"],
  ["Mohammédia", "المحمدية"],
  ["El Jadida", "الجديدة"],
  ["Safi", "آسفي"],
  ["Témara", "تمارة"],
  ["Béni Mellal", "بني ملال"],
  ["Nador", "الناظور"],
  ["Settat", "سطات"],
  ["Khouribga", "خريبكة"],
  ["Essaouira", "الصويرة"],
  ["Ouarzazate", "ورزازات"],
  ["Laâyoune", "العيون"],
  ["Dakhla", "الداخلة"],
  ["Autre ville au Maroc", "مدينة أخرى بالمغرب"],
];

export const OTHER_CITY_FR = "Autre ville au Maroc";
export const OTHER_CITY_AR = "مدينة أخرى بالمغرب";

export function isOtherCity(city: string): boolean {
  return city === OTHER_CITY_FR || city === OTHER_CITY_AR;
}

export function formatMAD(value: number, lang: Language = "fr"): string {
  const num = new Intl.NumberFormat("fr-MA", { maximumFractionDigits: 0 }).format(value);
  return lang === "ar" ? `${num} درهم` : `${num} DH`;
}

export function normalizeMoroccanPhone(value: string): string {
  const digits = value
    .normalize("NFKC")
    .replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 1632))
    .replace(/[۰-۹]/g, (c) => String(c.charCodeAt(0) - 1776));
  let cleaned = digits.trim().replace(/[\s().-]/g, "");
  if (cleaned.startsWith("00212")) cleaned = "+" + cleaned.slice(2);
  else if (/^212[5-7]\d{8}$/.test(cleaned)) cleaned = "+" + cleaned;
  else if (/^0[5-7]\d{8}$/.test(cleaned)) cleaned = "+212" + cleaned.slice(1);
  return /^\+212[5-7]\d{8}$/.test(cleaned) ? cleaned : "";
}

export interface CustomerForm {
  fullName: string;
  phone: string;
  city: string;
  customCity: string;
  address: string;
  notes: string;
}

export type CustomerErrors = Partial<Record<keyof CustomerForm, string>>;

export function validateCustomer(customer: CustomerForm, lang: Language): CustomerErrors {
  const ar = lang === "ar";
  const errors: CustomerErrors = {};
  if (
    customer.fullName.trim().length < 2 ||
    customer.fullName.trim().length > 80 ||
    !/[\p{L}]/u.test(customer.fullName)
  ) {
    errors.fullName = ar ? "يرجى إدخال اسمك الكامل." : "Indiquez votre nom complet.";
  }
  if (!normalizeMoroccanPhone(customer.phone)) {
    errors.phone = ar
      ? "أدخل رقم هاتف مغربي صحيح: 06… أو 07… أو +212…"
      : "Indiquez un numéro marocain valide : 06…, 07… ou +212…";
  }
  if (customer.city.trim().length < 2) {
    errors.city = ar ? "اختر مدينة التوصيل." : "Choisissez votre ville de livraison.";
  } else if (isOtherCity(customer.city) && customer.customCity.trim().length < 2) {
    errors.customCity = ar ? "اكتبي اسم مدينتك." : "Saisissez le nom de votre ville.";
  }
  if (customer.address.length > 180) {
    errors.address = ar ? "يرجى اختصار العنوان إلى 180 حرفاً." : "Limitez votre adresse à 180 caractères.";
  }
  if (customer.notes.length > 400) {
    errors.notes = ar ? "يرجى اختصار الرسالة." : "Limitez votre message à 400 caractères.";
  }
  return errors;
}

export function buildWhatsAppOrderMessage(params: {
  lang: Language;
  skuId: SkuId;
  quantity: 1 | 2 | 3;
  customer: CustomerForm;
}): string {
  const { lang, skuId, quantity, customer } = params;
  const ar = lang === "ar";
  const item = CATALOG_SKUS.find((s) => s.id === skuId) ?? CATALOG_SKUS[0];
  const total = item.price * quantity;
  const phoneNormalized = normalizeMoroccanPhone(customer.phone) || customer.phone.trim();
  const resolvedCity = isOtherCity(customer.city)
    ? customer.customCity.trim()
    : customer.city.trim();

  if (ar) {
    return [
      "السلام عليكم، أؤكد طلبيتي:",
      `المنتج : INECTO Golden Keratin & Top Protein — ${item.name.ar}`,
      `الكمية : ${quantity}`,
      `المجموع : ${formatMAD(total, "ar")}`,
      `الاسم : ${customer.fullName.trim()}`,
      `الهاتف : ${phoneNormalized}`,
      `المدينة : ${resolvedCity}`,
      ...(customer.address.trim() ? [`العنوان : ${customer.address.trim()}`] : []),
      ...(customer.notes.trim() ? [`ملاحظة : ${customer.notes.trim()}`] : []),
      "الدفع : عند الاستلام",
      "شكراً لتأكيد التوفر وموعد التوصيل.",
    ].join("\n");
  }

  return [
    "Bonjour, je souhaite commander :",
    `Produit : INECTO Golden Keratin & Top Protein — ${item.name.fr}`,
    `Quantité : ${quantity}`,
    `Sous-total produits : ${formatMAD(total, "fr")}`,
    `Nom : ${customer.fullName.trim()}`,
    `Téléphone : ${phoneNormalized}`,
    `Ville : ${resolvedCity}`,
    ...(customer.address.trim() ? [`Adresse : ${customer.address.trim()}`] : []),
    ...(customer.notes.trim() ? [`Note : ${customer.notes.trim()}`] : []),
    "Livraison : frais à confirmer selon la ville",
    "Paiement souhaité : à la livraison, à confirmer",
    "Merci de confirmer la disponibilité et le montant total avant validation.",
  ].join("\n");
}

export const SHOWCASE_ITEMS = [
  {
    id: "shampoo",
    step: "01",
    tag: { fr: "Étape 1 · 850 ml · 149 DH", ar: "الخطوة 1 · 850 مل · 149 درهم" },
    title: { fr: "Shampooing Golden Keratin", ar: "شامبو الكيراتين الذهبي" },
    subtitle: {
      fr: "Nettoie en douceur le cuir chevelu et prépare la fibre capillaire sans agresser.",
      ar: "ينظف فروة الرأس بلطف ويهيئ ألياف الشعر للعناية دون جفاف.",
    },
    detail: {
      fr: "Format professionnel généreux de 850 ml. Disponible seul à 149 DH ou inclus dans le pack complet à 399 DH.",
      ar: "حجم احترافي كبير 850 مل. متوفر منفرداً بـ 149 درهم أو ضمن المجموعة الكاملة بـ 399 درهم.",
    },
    image: "/images/shampoo-boxed.webp",
  },
  {
    id: "mask",
    step: "02",
    tag: { fr: "Étape 2 · 1000 ml · 149 DH", ar: "الخطوة 2 · 1000 مل · 149 درهم" },
    title: { fr: "Masque Top Protein", ar: "ماسك البروتين المغذي" },
    subtitle: {
      fr: "Un soin riche en pot de 1000 ml pour nourrir, démêler et assouplir les longueurs.",
      ar: "تركيبة غنية بحجم 1000 مل لتغذية الخصلات وتسهيل التسريح.",
    },
    detail: {
      fr: "Laisse les cheveux doux, souples et faciles à coiffer. Disponible seul à 149 DH ou dans le pack à 399 DH.",
      ar: "يمنح الشعر نعومة ومرونة واضحة. متوفر منفرداً بـ 149 درهم أو ضمن المجموعة بـ 399 درهم.",
    },
    image: "/images/mask-boxed.webp",
  },
  {
    id: "serum",
    step: "03",
    tag: { fr: "Étape 3 · 100 ml · 149 DH", ar: "الخطوة 3 · 100 مل · 149 درهم" },
    title: { fr: "Sérum Brillance Dorée", ar: "سيروم اللمعان الذهبي" },
    subtitle: {
      fr: "La touche finale sur longueurs et pointes pour sublimer l’éclat et discipliner.",
      ar: "اللمسة الأخيرة على طول الشعر والأطراف لإبراز اللمعان والانسيابية.",
    },
    detail: {
      fr: "Texture soyeuse légère en flacon pompe de 100 ml. À l’unité à 149 DH ou dans le pack complet à 399 DH.",
      ar: "قوام خفيف وحريري في عبوة 100 مل. متوفر منفرداً بـ 149 درهم أو ضمن المجموعة بـ 399 درهم.",
    },
    image: "/images/serum-boxed.webp",
  },
  {
    id: "texture",
    step: "04",
    tag: { fr: "Synergie Complète · 399 DH", ar: "التكامل الثلاثي · 399 درهم" },
    title: { fr: "Pack Golden Keratin", ar: "باقة الكيراتين الذهبي" },
    subtitle: {
      fr: "Les 3 soins INECTO réunis à 399 DH au lieu de 447 DH à l’unité.",
      ar: "المنتجات الثلاثة معاً بسعر 399 درهم بدلاً من 447 درهم عند الشراء الفردي.",
    },
    detail: {
      fr: "Une routine cohérente du lavage à la finition, pensée pour révéler douceur, brillance et souplesse.",
      ar: "روتين متكامل من الغسل حتى اللمسة الأخيرة لنتيجة متناسقة ولامعة.",
    },
    image: "/images/formula-texture.webp",
  },
] as const;

export const ROUTINE_STEPS = [
  {
    step: "01",
    tag: { fr: "Laver · Shampooing", ar: "الغسل · الشامبو" },
    title: { fr: "Nettoyer la fibre", ar: "تنظيف الشعر وفروة الرأس" },
    desc: {
      fr: "Appliquez le Shampooing INECTO sur cheveux mouillés, massez doucement puis rincez abondamment.",
      ar: "ضعي شامبو INECTO على شعر مبلل، دلّكي بلطف ثم اشطفيه جيداً بالماء.",
    },
    image: "/images/detail-shampoo.webp",
  },
  {
    step: "02",
    tag: { fr: "Nourrir · Masque", ar: "التغذية · الماسك" },
    title: { fr: "Envelopper les longueurs", ar: "تغذية الخصلات بالماسك" },
    desc: {
      fr: "Répartissez le Masque INECTO des mi-longueurs aux pointes, laissez agir selon l’emballage puis rincez.",
      ar: "وزّعي ماسك INECTO على طول الشعر والأطراف، اتركيه وفق التعليمات ثم اشطفيه.",
    },
    image: "/images/detail-mask.webp",
  },
  {
    step: "03",
    tag: { fr: "Sublimer · Sérum", ar: "اللمعان · السيروم" },
    title: { fr: "Finir avec le Sérum", ar: "اللمسة الأخيرة بالسيروم" },
    desc: {
      fr: "Déposez quelques gouttes de Sérum INECTO sur cheveux essorés ou secs pour sceller douceur et éclat.",
      ar: "ضعي بضع قطرات من سيروم INECTO على شعر رطب أو جاف لمنحه لمعاناً وانسيابية.",
    },
    image: "/images/inecto-ritual.webp",
  },
] as const;

export const FAQ_ITEMS = [
  {
    q: {
      fr: "Quelle est la différence entre le Pack à 399 DH et les produits à 149 DH ?",
      ar: "ما الفرق بين المجموعة الكاملة بـ 399 درهم والمنتجات الفردية بـ 149 درهم؟",
    },
    a: {
      fr: "Le Pack Complet réunit les 3 produits INECTO (Shampooing 850 ml + Masque 1000 ml + Sérum 100 ml) pour 399 DH. Vous pouvez également commander n’importe quel soin séparément au tarif de 149 DH l’unité.",
      ar: "تضم المجموعة الكاملة المنتجات الثلاثة (شامبو 850 مل + ماسك 1000 مل + سيروم 100 مل) بسعر 399 درهم، كما يمكنك طلب أي منتج على حدة بسعر 149 درهم للواحد.",
    },
  },
  {
    q: { fr: "Comment utiliser la gamme Golden Keratin & Top Protein ?", ar: "كيف أستعمل مجموعة Golden Keratin؟" },
    a: {
      fr: "Commencez par laver au Shampooing, poursuivez avec le Masque sur les longueurs puis terminez avec quelques gouttes de Sérum. Référez-vous aux instructions exactes imprimées sur chaque emballage.",
      ar: "ابدئي بغسل الشعر بالشامبو، ثم طبّقي الماسك على الأطراف، وانهي الروتين ببضع قطرات من السيروم. اتبعي دائماً الإرشادات المطبوعة على كل عبوة.",
    },
  },
  {
    q: { fr: "Où vérifier la liste des ingrédients (INCI) ?", ar: "أين أجد قائمة المكونات الكاملة؟" },
    a: {
      fr: "La liste complète des ingrédients figure sur la boîte et le flacon de chaque produit INECTO reçu. Vous pouvez aussi nous la demander sur WhatsApp avant expédition.",
      ar: "تظهر قائمة المكونات الكاملة على علبة وعبوة كل منتج INECTO يصلك، كما يمكنك طلبها منا عبر واتساب قبل الشحن.",
    },
  },
  {
    q: { fr: "Comment fonctionne la livraison et le paiement au Maroc ?", ar: "كيف يتم التوصيل والدفع داخل المغرب؟" },
    a: {
      fr: "Remplissez vos coordonnées et envoyez votre demande sur WhatsApp. Notre équipe confirme la disponibilité, le délai (24 à 48 h selon votre ville) et le total final. Vous réglez uniquement en espèces à la réception.",
      ar: "املئي معلوماتك وأرسلي الطلب عبر واتساب. يؤكد فريقنا التوفر وموعد التوصيل (24–48 ساعة) والثمن الإجمالي، ويكون الدفع نقداً عند الاستلام.",
    },
  },
] as const;
