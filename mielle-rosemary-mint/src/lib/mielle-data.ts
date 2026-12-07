export type Language = "fr" | "ar";

export const UNIT_PRICE = 189;
export const SELLER_NUMBER = "212662203950";
export const SELLER_DISPLAY = "+212 6 62 20 39 50";

export interface MiellePack {
  qty: 1 | 2 | 3;
  name: { fr: string; ar: string };
  sub: { fr: string; ar: string };
  total: number;
}

export const MIELLE_PACKS: MiellePack[] = [
  {
    qty: 1,
    name: { fr: "1 Flacon MIELLE Rosemary Mint (59 ml)", ar: "عبوة واحدة MIELLE إكليل الجبل والنعناع (59 مل)" },
    sub: { fr: "Flacon pipette 59 ml / 2 fl. oz.", ar: "عبوة قطارة 59 مل للاستعمال المنزلي" },
    total: 189,
  },
  {
    qty: 2,
    name: { fr: "2 Flacons MIELLE Rosemary Mint (2 × 59 ml)", ar: "عبوتان MIELLE إكليل الجبل والنعناع (2 × 59 مل)" },
    sub: { fr: "Cure prolongée ou à partager", ar: "روتين ممدد أو للمشاركة" },
    total: 378,
  },
  {
    qty: 3,
    name: { fr: "3 Flacons MIELLE Rosemary Mint (3 × 59 ml)", ar: "3 عبوات MIELLE إكليل الجبل والنعناع (3 × 59 مل)" },
    sub: { fr: "Réserve familiale · 3 × 59 ml", ar: "مجموعة عائلية · 3 عبوات 59 مل" },
    total: 567,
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
  const pack = MIELLE_PACKS.find((p) => p.qty === quantity) ?? MIELLE_PACKS[0];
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
    id: "rosemary",
    step: "01",
    tag: { fr: "Actif Botanique · Romarin", ar: "مكوّن نباتي · إكليل الجبل" },
    title: { fr: "Extrait de Romarin", ar: "خلاصة إكليل الجبل" },
    subtitle: {
      fr: "Huile botanique inspirée du soin traditionnel du cuir chevelu pour tonifier et rafraîchir les racines.",
      ar: "زيت نباتي مستوحى من العناية التقليدية بفروة الرأس لإنعاش الجذور وتغذيتها.",
    },
    detail: {
      fr: "Aide à maintenir un cuir chevelu confortable et bien nourri entre deux shampooings.",
      ar: "يساعد على الحفاظ على راحة فروة الرأس وترطيبها بين الغسلات.",
    },
    image: "/images/editorial.webp",
  },
  {
    id: "biotin",
    step: "02",
    tag: { fr: "Formule Enrichie · Biotine", ar: "تركيبة معززة · البيوتين" },
    title: { fr: "Biotine & Menthe Poivrée", ar: "البيوتين والنعناع الفلفلي" },
    subtitle: {
      fr: "Procure une sensation fraîche au massage tout en gainant les longueurs et pointes sèches.",
      ar: "يمنح إحساساً بالانتعاش أثناء التدليك مع تغذية الأطراف الجافة وتقليص مظهر التقصف.",
    },
    detail: {
      fr: "Formulée pour la brillance, la souplesse et le confort des pointes sensibilisées.",
      ar: "تركيبة مخصصة للمعان والمرونة والعناية بالأطراف المجهدة.",
    },
    image: "/images/mielle-botanical.webp",
  },
  {
    id: "pipette",
    step: "03",
    tag: { fr: "Format Nomade · 59 ml", ar: "عبوة عملية · 59 مل" },
    title: { fr: "Flacon Pipette 59 ml", ar: "زجاجة بالقطارة 59 مل" },
    subtitle: {
      fr: "Un flacon ambré avec pipette précise pour déposer la juste quantité raie par raie sans gaspiller.",
      ar: "زجاجة بقطارة دقيقة لوضع الكمية المناسبة على فروة الرأس بسهولة دون إهدار.",
    },
    detail: {
      fr: "Usage externe uniquement. Convient aux cheveux lisses, bouclés, crépus ou texturés.",
      ar: "للاستعمال الخارجي فقط. مناسبة للشعر المالس والمجعد والكثيف.",
    },
    image: "/images/mielle-packaging.webp",
  },
  {
    id: "ritual",
    step: "04",
    tag: { fr: "Application Polyvalente", ar: "استعمال متعدد" },
    title: { fr: "Massage & Scellage Pointes", ar: "تدليك الفروة وحماية الأطراف" },
    subtitle: {
      fr: "S’utilise en massage ciblé du cuir chevelu ou en soin quotidien sur les pointes.",
      ar: "تُستعمل لتدليك فروة الرأس أو بضع قطرات يومياً لترطيب الأطراف.",
    },
    detail: {
      fr: "Laissez poser puis peignez avec douceur ou rincez selon votre routine capillaire.",
      ar: "اتركيها تتغلغل أو مشّطي برفق، أو اشطفيها حسب روتين العناية الخاص بك.",
    },
    image: "/images/mielle-ritual.webp",
  },
] as const;

export const ROUTINE_STEPS = [
  {
    step: "01",
    tag: { fr: "Diviser & Doser", ar: "التقسيم والتنقيط" },
    title: { fr: "Répartir raie par raie", ar: "توزيع الزيت على الفروة" },
    desc: {
      fr: "Divisez la chevelure en 4 sections et déposez quelques gouttes sur le cuir chevelu à l’aide de la pipette.",
      ar: "قسّمي شعرك إلى أربعة أقسام وضعي بضع قطرات مباشرة على فروة الرأس بواسطة القطارة.",
    },
    image: "/images/mielle-botanical.webp",
  },
  {
    step: "02",
    tag: { fr: "Masser en douceur", ar: "التدليك اللطيف" },
    title: { fr: "Activer la diffusion", ar: "تدليك دائري خفيف" },
    desc: {
      fr: "Massez du bout des doigts par mouvements circulaires doux pour bien répartir l’huile sur les racines.",
      ar: "دلّكي بأطراف الأصابع بحركات دائرية لطيفة لتوزيع الزيت على الجذور ومنح انتعاش مريح.",
    },
    image: "/images/mielle-ritual.webp",
  },
  {
    step: "03",
    tag: { fr: "Nourrir & Rincer ou Laisser", ar: "الأطراف واللمعان" },
    title: { fr: "Sublimer les pointes", ar: "تغليف الأطراف" },
    desc: {
      fr: "Appliquez une fine goutte sur les pointes sèches, ou utilisez en soin avant-shampooing pendant 10 minutes.",
      ar: "ضعي قطرة خفيفة على الأطراف الجافة، أو استعمليه كحمام زيت لمدة 10 دقائق قبل الغسل.",
    },
    image: "/images/editorial.webp",
  },
] as const;

export const BOTANICAL_PILLARS = [
  {
    title: { fr: "Romarin & Menthe Poivrée", ar: "إكليل الجبل والنعناع الفلفلي" },
    desc: {
      fr: "Duo botanique rafraîchissant qui laisse une sensation nette et apaisante sur le cuir chevelu.",
      ar: "ثنائي نباتي منعش يمنح فروة الرأس راحة ونظافة ملحوظة.",
    },
  },
  {
    title: { fr: "Formule Enrichie à la Biotine", ar: "تركيبة معززة بالبيوتين" },
    desc: {
      fr: "Nourrit la fibre capillaire et aide à prévenir le dessèchement des longueurs et pointes.",
      ar: "تغذي ألياف الشعر وتساعد على حماية الأطراف من الجفاف والتقصف.",
    },
  },
  {
    title: { fr: "Toutes Textures de Cheveux", ar: "مناسب لجميع أنواع الشعر" },
    desc: {
      fr: "Idéale pour les routines de tresses, boucles, cheveux secs ou colorés en usage quotidien ou bain d’huile.",
      ar: "مثالية للشعر الكيرلي والمجعد والمالس والجاف سواء يومياً أو قبل الاستحمام.",
    },
  },
] as const;

export const FAQ_ITEMS = [
  {
    q: { fr: "Quel est le prix et la contenance exacte ?", ar: "ما هو السعر وحجم العبوة بالضبط؟" },
    a: {
      fr: "Le flacon MIELLE Rosemary Mint Scalp & Hair Strengthening Oil de 59 ml (2 fl. oz.) est proposé au prix unique de 189 DH, avec paiement en espèces à la livraison.",
      ar: "تتوفر زجاجة MIELLE Rosemary Mint بحجم 59 مل بسعر موحد 189 درهم، مع الدفع نقداً عند الاستلام.",
    },
  },
  {
    q: { fr: "Comment appliquer cette huile au quotidien ?", ar: "كيف أستعمل زيت إكليل الجبل والنعناع؟" },
    a: {
      fr: "Déposez une petite quantité sur le cuir chevelu divisé en sections, massez doucement et peignez jusqu’aux pointes. Vous pouvez aussi l’appliquer en masque avant-shampooing 10 minutes puis rincer.",
      ar: "ضعي كمية قليلة على فروة الرأس المقسمة إلى أجزاء ثم دلّكي بلطف حتى الأطراف، أو اتركيه 10 دقائق كحمام زيت قبل الشامبو ثم اشطفيه.",
    },
  },
  {
    q: { fr: "Y a-t-il des précautions d’utilisation ?", ar: "هل هناك احتياطات للاستعمال؟" },
    a: {
      fr: "Usage externe uniquement. Évitez le contact avec les yeux ; en cas de sensibilité, faites un test préalable au pli du coude et suivez les indications imprimées sur le flacon (INCI complète sur l’étiquette).",
      ar: "للاستعمال الخارجي فقط. تجنبي ملامسة العينين، وفي حال البشرة الحساسة يُنصح بتجربة كمية بسيطة أولاً واتباع التعليمات المطبوعة على العبوة.",
    },
  },
  {
    q: { fr: "Comment se passe la commande et la livraison ?", ar: "كيف يتم تأكيد الطلب والتوصيل؟" },
    a: {
      fr: "Remplissez vos coordonnées dans le formulaire ci-dessus puis validez sur WhatsApp. Notre équipe confirme votre adresse et le délai (24 à 48 h selon la ville) avant l’expédition.",
      ar: "املئي معلوماتك في الاستمارة أعلاه وأرسلي الطلب عبر واتساب. يؤكد فريقنا عنوانك وموعد التوصيل (24 إلى 48 ساعة) قبل الإرسال.",
    },
  },
] as const;
