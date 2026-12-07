export type Language = "fr" | "ar";

export const UNIT_PRICE = 299;
export const SELLER_NUMBER = "212662203950";
export const SELLER_DISPLAY = "+212 6 62 20 39 50";

export interface PackOption {
  quantity: 1 | 2 | 3;
  name: { fr: string; ar: string };
  detail: { fr: string; ar: string };
  total: number;
}

export const PACK_OPTIONS: PackOption[] = [
  {
    quantity: 1,
    name: {
      fr: "1 Flacon KLERMA Protéine (300 ml)",
      ar: "عبوة واحدة KLERMA بروتين (300 مل)",
    },
    detail: {
      fr: "Format standard · Traitement complet",
      ar: "الحجم الأصلي · عناية متكاملة",
    },
    total: UNIT_PRICE,
  },
  {
    quantity: 2,
    name: {
      fr: "2 Flacons KLERMA Protéine (600 ml)",
      ar: "عبوتان KLERMA بروتين (600 مل)",
    },
    detail: {
      fr: "Pour deux applications ou à partager",
      ar: "لاستعمالين أو للمشاركة",
    },
    total: UNIT_PRICE * 2,
  },
  {
    quantity: 3,
    name: {
      fr: "3 Flacons KLERMA Protéine (900 ml)",
      ar: "3 عبوات KLERMA بروتين (900 مل)",
    },
    detail: {
      fr: "Format salon & usage prolongé",
      ar: "حجم الصالون والعناية المستمرة",
    },
    total: UNIT_PRICE * 3,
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

export const QUICK_CITIES: Array<[string, string]> = [
  ["Casablanca", "الدار البيضاء"],
  ["Rabat", "الرباط"],
  ["Marrakech", "مراكش"],
  ["Tanger", "طنجة"],
  ["Agadir", "أكادير"],
  ["Fès", "فاس"],
];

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

export const OTHER_CITY_FR = "Autre ville au Maroc";
export const OTHER_CITY_AR = "مدينة أخرى بالمغرب";

export interface CustomerForm {
  fullName: string;
  phone: string;
  city: string;
  customCity: string;
  address: string;
  notes: string;
}

export type CustomerErrors = Partial<Record<keyof CustomerForm, string>>;

export function isOtherCity(city: string): boolean {
  return city === OTHER_CITY_FR || city === OTHER_CITY_AR;
}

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
  const pack = PACK_OPTIONS.find((p) => p.quantity === quantity) ?? PACK_OPTIONS[0];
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
    id: "keratine",
    step: "01",
    tag: { fr: "Structure & Gainage", ar: "تقوية وتغليف" },
    title: { fr: "Kératine Active", ar: "الكيراتين النشط" },
    subtitle: {
      fr: "Mentionnée sur l’emballage officiel pour gainer la fibre et accompagner un lissage net.",
      ar: "مذكور على العبوة الأصلية لتغليف ألياف الشعر ومنحها انسيابية واضحة.",
    },
    detail: {
      fr: "Aide à aligner les longueurs et maîtriser les frisottis au quotidien, sans figer le mouvement naturel.",
      ar: "يساعد على ترتيب الخصلات والحد من التطاير اليومي مع الحفاظ على حركة الشعر الطبيعية.",
    },
    image: "/images/hair.jpg",
  },
  {
    id: "collagene",
    step: "02",
    tag: { fr: "Souplesse & Corps", ar: "مرونة وحيوية" },
    title: { fr: "Collagène Marin", ar: "الكولاجين للعناية" },
    subtitle: {
      fr: "Le second actif phare de la formule KLERMA Protéine 300 ml.",
      ar: "المكوّن الأساسي الثاني في تركيبة KLERMA بروتين 300 مل.",
    },
    detail: {
      fr: "Préserve l’élasticité, le rebond et la douceur des cheveux même après plusieurs lavages.",
      ar: "يحافظ على مرونة الشعر وملمسه الناعم وانسيابيته دون جفاف.",
    },
    image: "/images/collagen.jpg",
  },
  {
    id: "texture",
    step: "03",
    tag: { fr: "Application Homogène", ar: "توزيع متجانس" },
    title: { fr: "Émulsion Lactée", ar: "قوام كريمي ناعم" },
    subtitle: {
      fr: "Une texture onctueuse pensée pour pénétrer mèche par mèche.",
      ar: "قوام لطيف يتغلغل بسهولة خصلة بخصلة.",
    },
    detail: {
      fr: "Se répartit uniformément au pinceau sur toute la chevelure sans alourdir ni laisser de résidu.",
      ar: "يتوزع بالتساوي على طول الشعر دون إثقال أو ترك أثر دهني.",
    },
    image: "/images/texture-macro.jpg",
  },
  {
    id: "eclat",
    step: "04",
    tag: { fr: "Finition Lumineuse", ar: "لمعان طبيعي" },
    title: { fr: "Brillance Miroir", ar: "إشراق حريري" },
    subtitle: {
      fr: "Révèle la lumière naturelle sur cheveux lisses ou disciplinés.",
      ar: "يبرز اللمعان الطبيعي للشعر الناعم والمرتب.",
    },
    detail: {
      fr: "Un toucher soyeux et une chevelure fluide, facile à coiffer matin et soir.",
      ar: "ملمس حريري وانسيابية تسهل تصفيف شعرك كل يوم.",
    },
    image: "/images/model-portrait.jpg",
  },
] as const;

export const ROUTINE_STEPS = [
  {
    step: "01",
    tag: { fr: "Préparation", ar: "التحضير" },
    title: { fr: "Laver & Essorer", ar: "غسل وتجفيف لطيف" },
    desc: {
      fr: "Préparez les cheveux propres et essorés à la serviette pour recevoir le soin.",
      ar: "اغسلي شعرك وجففيه برفق بالمنشفة لتهيئته لاستقبال البروتين.",
    },
    image: "/images/salon.jpg",
  },
  {
    step: "02",
    tag: { fr: "Application", ar: "التوزيع" },
    title: { fr: "Appliquer mèche à mèche", ar: "توزيع خصلة بخصلة" },
    desc: {
      fr: "Répartissez KLERMA Protéine uniformément selon le temps de pose inscrit sur le flacon.",
      ar: "وزّعي KLERMA بروتين بالتساوي مع احترام مدة الانتظار المكتوبة على العبوة.",
    },
    image: "/images/protein-ritual.webp",
  },
  {
    step: "03",
    tag: { fr: "Finition", ar: "اللمسة النهائية" },
    title: { fr: "Rincer & Sublimer", ar: "شطف وتصفيف" },
    desc: {
      fr: "Procédez au rinçage et au lissage selon le protocole recommandé par votre professionnel.",
      ar: "أكملي الشطف والتصفيف وفق الطريقة الموصى بها لنتيجة ناعمة ولامعة.",
    },
    image: "/images/model.jpg",
  },
] as const;

export const FAQ_ITEMS = [
  {
    q: { fr: "À quoi sert KLERMA Protéine ?", ar: "ما فائدة KLERMA بروتين؟" },
    a: {
      fr: "KLERMA Protéine est un soin capillaire de 300 ml dont l’étiquette mentionne la kératine et le collagène. Il s’intègre à votre rituel pour apporter brillance, douceur et discipline. Les résultats varient selon la nature du cheveu et le protocole suivi.",
      ar: "KLERMA بروتين منتج للعناية بالشعر بحجم 300 مل يجمع بين الكيراتين والكولاجين كما هو مذكور على العبوة، ليمنح شعرك نعومة ولمعاناً وانسيابية. تختلف النتائج حسب طبيعة الشعر وطريقة الاستعمال.",
    },
  },
  {
    q: { fr: "Comment l’utiliser correctement ?", ar: "كيف يُستعمل بشكل صحيح؟" },
    a: {
      fr: "Référez-vous toujours aux instructions, au temps de pose et aux précautions inscrites sur le flacon officiel reçu. Pour un protocole adapté à votre chevelure, demandez conseil à votre coiffeur.",
      ar: "اتّبعي دائماً التعليمات ومدة الاستعمال والاحتياطات الموجودة على العبوة الأصلية التي تصلك، واستشيري مختصاً لاختيار الطريقة المناسبة لشعرك.",
    },
  },
  {
    q: { fr: "Où consulter la liste des ingrédients (INCI) ?", ar: "أين أجد قائمة المكونات الكاملة؟" },
    a: {
      fr: "La liste intégrale des ingrédients figure directement sur l’étiquette du flacon reçu. Vous pouvez également nous la demander sur WhatsApp avant expédition.",
      ar: "تظهر قائمة المكونات الكاملة على ملصق العبوة التي تصلك، كما يمكنك طلبها منا عبر واتساب قبل الشحن.",
    },
  },
  {
    q: {
      fr: "Comment se passe la commande et la livraison au Maroc ?",
      ar: "كيف يتم الطلب والتوصيل داخل المغرب؟",
    },
    a: {
      fr: "Remplissez le formulaire ci-dessus puis validez votre demande sur WhatsApp. Notre équipe confirme la disponibilité, le délai (24 à 48 h selon votre ville) et le total final. Le paiement s’effectue en espèces à la réception.",
      ar: "املئي النموذج أعلاه وأرسلي طلبك عبر واتساب. يؤكد فريقنا التوفر ومدة التوصيل (24 إلى 48 ساعة حسب المدينة) والثمن الإجمالي، ويكون الدفع نقداً عند الاستلام.",
    },
  },
] as const;
