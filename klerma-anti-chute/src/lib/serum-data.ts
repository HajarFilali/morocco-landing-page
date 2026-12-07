export type Language = "fr" | "ar";

export const UNIT_PRICE = 199;
export const SELLER_NUMBER = "212662203950";
export const SELLER_DISPLAY = "+212 6 62 20 39 50";

export interface SerumPack {
  qty: 1 | 2 | 3;
  name: { fr: string; ar: string };
  sub: { fr: string; ar: string };
  total: number;
}

export const SERUM_PACKS: SerumPack[] = [
  {
    qty: 1,
    name: {
      fr: "1 Flacon KLERMA Sérum Anti-Chute (100 ml)",
      ar: "عبوة واحدة KLERMA سيروم العناية ضد التساقط (100 مل)",
    },
    sub: {
      fr: "Format 100 ml · 5 huiles & Vitamine E",
      ar: "حجم 100 مل · 5 زيوت ثمينة وفيتامين E",
    },
    total: 199,
  },
  {
    qty: 2,
    name: {
      fr: "2 Flacons KLERMA Sérum Anti-Chute (200 ml)",
      ar: "عبوتان KLERMA سيروم العناية ضد التساقط (200 مل)",
    },
    sub: {
      fr: "Routine continue ou à partager",
      ar: "روتين متواصل أو للمشاركة",
    },
    total: 398,
  },
  {
    qty: 3,
    name: {
      fr: "3 Flacons KLERMA Sérum Anti-Chute (300 ml)",
      ar: "3 عبوات KLERMA سيروم العناية ضد التساقط (300 مل)",
    },
    sub: {
      fr: "Réserve longue durée · 3 × 100 ml",
      ar: "كمية اقتصادية للعناية المنتظمة · 300 مل",
    },
    total: 597,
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
  quantity: 1 | 2 | 3;
  customer: CustomerForm;
}): string {
  const { lang, quantity, customer } = params;
  const ar = lang === "ar";
  const pack = SERUM_PACKS.find((p) => p.qty === quantity) ?? SERUM_PACKS[0];
  const phoneNormalized = normalizeMoroccanPhone(customer.phone) || customer.phone.trim();
  const resolvedCity = isOtherCity(customer.city)
    ? customer.customCity.trim()
    : customer.city.trim();

  if (ar) {
    return [
      "السلام عليكم، أؤكد طلبيتي:",
      `المنتج : ${pack.name.ar}`,
      `الكمية : ${quantity}`,
      `المجموع : ${formatMAD(pack.total, "ar")}`,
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
    `Produit : ${pack.name.fr}`,
    `Quantité : ${quantity}`,
    `Sous-total produits : ${formatMAD(pack.total, "fr")}`,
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
    id: "argan-amande-sesame",
    step: "01",
    tag: { fr: "Base Nourrissante · 3 Huiles", ar: "القاعدة المغذية · 3 زيوت" },
    title: { fr: "Argan, Amande & Sésame", ar: "الأركان واللوز والسمسم" },
    subtitle: {
      fr: "Trio d’huiles végétales pour nourrir les longueurs, protéger du dessèchement et gainer la fibre.",
      ar: "ثلاثي زيوت نباتية لتغذية الشعر وحماية الأطراف من الجفاف ومنحها مرونة واضحة.",
    },
    detail: {
      fr: "Apporte douceur et souplesse sans figer le mouvement naturel de la chevelure.",
      ar: "يمنح الخصلات ملمساً ناعماً ومرونة دون إثقال الشعر.",
    },
    image: "/images/serum-botanical.webp",
  },
  {
    id: "romarin-lavande",
    step: "02",
    tag: { fr: "Essences Aromatiques", ar: "خلاصات عطرية نباتية" },
    title: { fr: "Romarin & Lavande", ar: "إكليل الجبل والخزامى" },
    subtitle: {
      fr: "Extraits botaniques reconnus pour accompagner le massage du cuir chevelu et laisser un sillage frais.",
      ar: "خلاصات عطرية مخصصة لتدليك فروة الرأس بانتعاش مريح ورائحة هادئة.",
    },
    detail: {
      fr: "S’intègre dans une routine hebdomadaire en bain d’huile ou sur pointes sèches.",
      ar: "مثالية ضمن روتين حمام الزيت الأسبوعي أو على الأطراف.",
    },
    image: "/images/serum-formulation.webp",
  },
  {
    id: "vitamine-e",
    step: "03",
    tag: { fr: "Protection · Tocophérol", ar: "حماية · فيتامين E" },
    title: { fr: "Vitamine E & Éclat Doré", ar: "فيتامين E ولمعان حريري" },
    subtitle: {
      fr: "Soin protecteur aux notes ambrées pour aider à préserver la fibre lors du brossage quotidien.",
      ar: "عناية لطيفة تساعد على حماية ألياف الشعر أثناء التسريح وتقلل المظهر المتطاير.",
    },
    detail: {
      fr: "Convient aux cheveux secs, ternes ou exposés aux agressions thermiques modérées.",
      ar: "مناسبة للشعر الباهت أو الجاف والمجهد بالعوامل اليومية.",
    },
    image: "/images/serum-vitamine-e.jpg",
  },
  {
    id: "double-usage",
    step: "04",
    tag: { fr: "Soin Dual · 100 ml", ar: "استعمال مزدوج · 100 مل" },
    title: { fr: "Sans Rinçage ou Bain d’Huile", ar: "سيروم يومي أو حمام زيت" },
    subtitle: {
      fr: "Utilisable en quelques gouttes sans rinçage sur les longueurs, ou en bain d’huile de 30 minutes.",
      ar: "يُستعمل يومياً ببضع قطرات دون شطف، أو كحمام زيت قبل الشامبو لمدة 30 دقيقة.",
    },
    detail: {
      fr: "Flacon pompe en verre teinté 100 ml avec étui officiel KLERMA.",
      ar: "زجاجة بمضخة دقيقة سعة 100 مل مع العلبة الرسمية من KLERMA.",
    },
    image: "/images/serum-ritual.webp",
  },
] as const;

export const ROUTINE_STEPS = [
  {
    step: "01",
    tag: { fr: "Doser dans la paume", ar: "تقدير الكمية" },
    title: { fr: "Prélever quelques gouttes", ar: "ضعي بضع قطرات" },
    desc: {
      fr: "Déposez 2 à 4 pressions au creux de la main selon la longueur et l’épaisseur de vos cheveux.",
      ar: "ضعي قطرتين إلى أربع قطرات في راحة اليد حسب طول وكثافة شعرك.",
    },
    image: "/images/serum-ritual.webp",
  },
  {
    step: "02",
    tag: { fr: "En finition ou en bain", ar: "يومي أو قبل الغسل" },
    title: { fr: "Appliquer selon votre rythme", ar: "توزيع لطيف ومتوازن" },
    desc: {
      fr: "En soin quotidien sans rinçage sur mi-longueurs et pointes, ou en massage doux avant le shampooing (30 min).",
      ar: "وزّعيه على الأطراف دون شطف، أو دلّكي به الجذور 30 دقيقة قبل غسل الشعر.",
    },
    image: "/images/serum-botanical.webp",
  },
  {
    step: "03",
    tag: { fr: "Rincer ou coiffer", ar: "الشطف أو التصفيف" },
    title: { fr: "Une fibre plus souple", ar: "ملمس حريري ومنظم" },
    desc: {
      fr: "Pour un bain d’huile, procédez au lavage habituel. En sérum léger, coiffez directement pour révéler la brillance.",
      ar: "في حال حمام الزيت، اغسلي بالشامبو كالمعتاد، أو صفّفي مباشرة عند الاستعمال الخفيف.",
    },
    image: "/images/serum-formulation.webp",
  },
] as const;

export const PRECIOUS_OILS = [
  {
    title: { fr: "5 Huiles Botaniques", ar: "5 زيوت نباتية ثمينة" },
    desc: {
      fr: "Argan du Maroc, Amande douce, Sésame, Romarin et Lavande réunis dans une texture dorée soyeuse.",
      ar: "الأركان المغربي، اللوز الحلو، السمسم، إكليل الجبل والخزامى في سيروم ذهبي خفيف.",
    },
  },
  {
    title: { fr: "Enrichi en Vitamine E", ar: "معزز بفيتامين E" },
    desc: {
      fr: "Protège la souplesse de la fibre capillaire et adoucit les pointes fragilisées au brossage.",
      ar: "يساعد على حماية مرونة الشعر ويمنح الأطراف المتعبة ملمساً ناعماً أثناء التسريح.",
    },
  },
  {
    title: { fr: "Double Emploi 100 ml", ar: "استعمال مزدوج 100 مل" },
    desc: {
      fr: "Sérum de finition sans rinçage ou bain d’huile de 30 minutes avant votre shampooing habituel.",
      ar: "سيروم خفيف دون غسل أو حمام زيت لمدة 30 دقيقة قبل الشامبو.",
    },
  },
] as const;

export const FAQ_ITEMS = [
  {
    q: { fr: "Que contient exactement ce sérum KLERMA 100 ml ?", ar: "ما هي مكونات سيروم KLERMA سعة 100 مل؟" },
    a: {
      fr: "Il associe 5 huiles (Argan, Amande douce, Sésame, Romarin et Lavande) et de la Vitamine E. La liste complète INCI figure sur l’étui officiel.",
      ar: "يجمع بين 5 زيوت (الأركان، اللوز الحلو، السمسم، إكليل الجبل والخزامى) وفيتامين E. القائمة الكاملة مطبوعة على العلبة الرسمية.",
    },
  },
  {
    q: { fr: "Faut-il le rincer après l’application ?", ar: "هل يجب غسل الشعر بعد وضعه؟" },
    a: {
      fr: "Les deux usages sont possibles : en sérum sans rinçage (quelques gouttes sur les longueurs et pointes), ou en bain d’huile 30 minutes avant le shampooing.",
      ar: "يمكن استعماله بطريقتين: بضع قطرات يومياً على الأطراف دون غسل، أو كحمام زيت لمدة 30 دقيقة ثم الغسل بالشامبو.",
    },
  },
  {
    q: { fr: "Quel est son prix et la contenance ?", ar: "ما هو سعر السيروم وحجم العبوة؟" },
    a: {
      fr: "Le flacon KLERMA Sérum Capillaire Anti-Chute de 100 ml est au prix unique de 199 DH, payable en espèces à la réception.",
      ar: "سعر عبوة 100 مل هو 199 درهم، والدفع يتم نقداً عند الاستلام في جميع المدن المغربية.",
    },
  },
  {
    q: { fr: "Comment commander et recevoir ma commande au Maroc ?", ar: "كيف أطلب المنتج وكم تستغرق مدة التوصيل؟" },
    a: {
      fr: "Renseignez votre nom, numéro WhatsApp et ville dans le formulaire ci-dessus. Notre service confirme la disponibilité et expédie sous 24 à 48 h.",
      ar: "أدخلي اسمك ورقم واتساب والمدينة في الاستمارة أعلاه. يؤكد فريقنا الطلب ويتم الشحن خلال 24 إلى 48 ساعة.",
    },
  },
] as const;
