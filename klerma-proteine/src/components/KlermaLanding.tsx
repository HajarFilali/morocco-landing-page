"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Menu,
  MessageCircle,
  PackageCheck,
  PhoneCall,
  ShieldCheck,
  Truck,
  X,
} from "lucide-react";
import {
  FAQ_ITEMS,
  formatMAD,
  Language,
  ROUTINE_STEPS,
  SELLER_DISPLAY,
  SELLER_NUMBER,
  SHOWCASE_ITEMS,
  UNIT_PRICE,
} from "@/lib/klerma-data";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { OrderAtelier } from "./OrderAtelier";

export function KlermaLanding() {
  const [lang, setLang] = useState<Language>("fr");
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [selectedId, setSelectedId] = useState<string>(SHOWCASE_ITEMS[0].id);
  const [orderVisible, setOrderVisible] = useState(false);
  const orderFormRef = useRef<HTMLDivElement>(null);

  const isAr = lang === "ar";
  const selectedItem =
    SHOWCASE_ITEMS.find((item) => item.id === selectedId) ?? SHOWCASE_ITEMS[0];

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("lang");
    if (requested === "ar" || requested === "fr") {
      setLang(requested);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    document.title = isAr
      ? "KLERMA بروتين — كيراتين وكولاجين 300 مل | 299 درهم"
      : "KLERMA Protéine — Soin Kératine & Collagène 300 ml | 299 DH";
  }, [lang, isAr]);

  useEffect(() => {
    const onScroll = () => setHeaderScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const target = orderFormRef.current;
    if (!target || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setOrderVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const switchLanguage = (next: Language) => {
    setLang(next);
    setMenuOpen(false);
    const url = new URL(window.location.href);
    url.searchParams.set("lang", next);
    window.history.replaceState(null, "", url);
  };

  const whatsappDirectUrl = `https://wa.me/${SELLER_NUMBER}?text=${encodeURIComponent(
    isAr
      ? "السلام عليكم، أرغب في الاستفسار عن KLERMA بروتين 300 مل (299 درهم)."
      : "Bonjour, je souhaite des informations sur KLERMA Protéine 300 ml (299 DH)."
  )}`;

  const tickerItems = [
    {
      Icon: PackageCheck,
      text: isAr
        ? "حجم 300 مل كامل · عبوة أصلية مختومة"
        : "Format 300 ml complet · Flacon scellé officiel",
    },
    {
      Icon: Truck,
      text: isAr
        ? "توصيل سريع 24-48 ساعة لجميع مدن المغرب"
        : "Livraison 24–48 h · Partout au Maroc",
    },
    {
      Icon: ShieldCheck,
      text: isAr
        ? "الدفع نقداً عند الاستلام فقط"
        : "Paiement à la livraison · En espèces à la réception",
    },
    {
      Icon: PhoneCall,
      text: isAr
        ? "تأكيد مباشر عبر واتساب · بدون بطاقة بنكية"
        : "Confirmation directe · Sans carte bancaire",
    },
  ];

  return (
    <div
      className="min-h-screen flex flex-col bg-[#FBF8F4] text-[#241F1C]"
      dir={isAr ? "rtl" : "ltr"}
    >
      {/* Top Continuous Looping Ticker Bar */}
      <div className="relative z-40 overflow-hidden bg-[#2E371D] text-[#FBF8F4] py-2.5 border-b border-[#5C6B3C]/30">
        <div className="animate-top-marquee items-center">
          {[0, 1, 2, 3].map((copyIdx) => (
            <div key={copyIdx} className="flex items-center shrink-0">
              {tickerItems.map(({ Icon, text }, idx) => (
                <div
                  key={`${copyIdx}-${idx}`}
                  className="inline-flex items-center gap-2 px-6 text-[11px] font-semibold tracking-wider uppercase whitespace-nowrap"
                >
                  <Icon className="h-3.5 w-3.5 text-[#C8D3AE] shrink-0" />
                  <span>{text}</span>
                  <span className="ms-6 text-[#8F9E6E]">•</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Sticky Glass Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          headerScrolled
            ? "glass-panel border-b border-[#E7DED3] shadow-sm"
            : "bg-[#FBF8F4]/80 backdrop-blur-md border-b border-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-4">
          <a href="#hero" className="flex items-center gap-3 shrink-0">
            <span className="font-serif-luxury flex h-9 w-9 items-center justify-center rounded-full bg-[#2E371D] text-lg font-semibold text-white">
              K
            </span>
            <div className="leading-tight">
              <span className="block text-sm font-bold tracking-[0.2em] uppercase text-[#241F1C]">
                KLERMA
              </span>
              <span className="block text-[10px] font-semibold tracking-[0.14em] uppercase text-[#5C6B3C]">
                {isAr ? "بروتين · 300 مل" : "Protéine · 300 ml"}
              </span>
            </div>
          </a>

          <nav
            aria-label={isAr ? "القائمة الرئيسية" : "Navigation principale"}
            className="hidden md:flex items-center gap-4 lg:gap-8 text-xs lg:text-sm font-semibold text-[#6C625B] whitespace-nowrap"
          >
            <a href="#formule" className="hover:text-[#2E371D] transition-colors">
              {isAr ? "التركيبة" : "La formule"}
            </a>
            <a href="#rituel" className="hover:text-[#2E371D] transition-colors">
              {isAr ? "الروتين" : "Le rituel"}
            </a>
            <a href="#resultats" className="hover:text-[#2E371D] transition-colors">
              {isAr ? "النتائج" : "Avant / Après"}
            </a>
            <a href="#faq" className="hover:text-[#2E371D] transition-colors">
              {isAr ? "الأسئلة" : "FAQ"}
            </a>
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3.5">
            <div className="flex items-center rounded-full bg-white/90 p-1 border border-[#E7DED3]">
              <button
                type="button"
                onClick={() => switchLanguage("fr")}
                aria-pressed={!isAr}
                className={`px-2.5 sm:px-3 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  !isAr ? "bg-[#2E371D] text-white" : "text-[#6C625B] hover:text-[#241F1C]"
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => switchLanguage("ar")}
                aria-pressed={isAr}
                className={`px-2.5 sm:px-3 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  isAr ? "bg-[#2E371D] text-white" : "text-[#6C625B] hover:text-[#241F1C]"
                }`}
              >
                عربي
              </button>
            </div>

            <a
              href="#commander"
              className="hidden md:inline-flex btn-vinillia px-5 py-2.5 rounded-full text-xs font-bold items-center gap-2"
            >
              <span>{isAr ? "اطلبي الآن" : "Commander"}</span>
              {isAr ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label="Menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E7DED3] bg-white text-[#2E371D] md:hidden cursor-pointer"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {menuOpen && (
          <nav className="border-t border-[#E7DED3] bg-[#FBF8F4] px-5 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-semibold">
              <a
                href="#formule"
                onClick={() => setMenuOpen(false)}
                className="border-b border-[#E7DED3] pb-2.5 text-[#241F1C]"
              >
                {isAr ? "التركيبة" : "La formule"}
              </a>
              <a
                href="#rituel"
                onClick={() => setMenuOpen(false)}
                className="border-b border-[#E7DED3] pb-2.5 text-[#241F1C]"
              >
                {isAr ? "الروتين" : "Le rituel"}
              </a>
              <a
                href="#resultats"
                onClick={() => setMenuOpen(false)}
                className="border-b border-[#E7DED3] pb-2.5 text-[#241F1C]"
              >
                {isAr ? "النتائج" : "Avant / Après"}
              </a>
              <a
                href="#commander"
                onClick={() => setMenuOpen(false)}
                className="btn-vinillia mt-1 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold"
              >
                <span>
                  {isAr ? "اطلبي الآن" : "Commander"} · {formatMAD(UNIT_PRICE, lang)}
                </span>
              </a>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">
        {/* 01 — HERO SECTION (Product 100% visible, seamless blend, responsive across mobile/tablet/desktop) */}
        <section id="hero" className="px-2 sm:px-4 pt-3 pb-4">
          {/* MOBILE & TABLET HERO (< lg) */}
          <div className="lg:hidden rounded-[26px] md:rounded-[32px] bg-[#EEF2E6]/70 border border-[#DCE3CE] p-3 sm:p-5 md:p-6 shadow-lg flex flex-col gap-4 md:gap-5">
            <div className="relative w-full aspect-[3/2] rounded-[18px] md:rounded-[24px] overflow-hidden border border-[#DCE3CE] bg-[#E8EBE0] flex items-center justify-center">
              <img
                src="/images/protein-formula.webp"
                alt="KLERMA Protéine 300 ml"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="flex flex-col items-center text-center px-2 pb-1 space-y-2.5 md:space-y-3">
              <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-[#2E371D] border border-[#DCE3CE]">
                {isAr ? "عناية KLERMA · 300 مل" : "KLERMA LABORATOIRE · 300 ML"}
              </span>

              <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl leading-[1.1] text-[#2E371D]">
                {isAr ? (
                  <>
                    كيراتين وكولاجين،
                    <br />
                    <span className="font-bold text-[#5C6B3C]">لإشراقة شعرك.</span>
                  </>
                ) : (
                  <>
                    Kératine &amp; Collagène.
                    <br />
                    <span className="italic font-semibold text-[#5C6B3C]">
                      Le soin d’exception.
                    </span>
                  </>
                )}
              </h1>

              <p className="text-xs sm:text-sm md:text-base text-[#574F48] max-w-sm md:max-w-md leading-relaxed">
                {isAr
                  ? "عناية احترافية بالشعر بحجم 300 مل لنعومة ولمعان طبيعي."
                  : "Un soin capillaire de 300 ml pensé pour discipliner et illuminer la fibre."}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2.5 w-full max-w-md pt-1">
                <a
                  href="#commander"
                  className="inline-flex items-center gap-2 rounded-full border border-[#5C6B3C]/40 bg-[#EEF2E6] px-4 py-3 text-xs sm:text-sm font-bold text-[#2E371D] whitespace-nowrap"
                >
                  <span>{isAr ? "ثمن موحّد :" : "Prix unique ·"}</span>
                  <span>{formatMAD(UNIT_PRICE, lang)}</span>
                </a>

                <a
                  href="#commander"
                  className="btn-vinillia inline-flex flex-1 min-w-[180px] items-center justify-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap"
                >
                  <span>{isAr ? "اطلبي الآن" : "Commander maintenant"}</span>
                  <span className="w-5 h-5 rounded-full bg-[#DCE3CE] text-[#2E371D] flex items-center justify-center">
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* DESKTOP HERO (>= lg): Ratio-matched right photo layer (62% width, object-cover) + wide seamless fade = 0 seam line & 0 cap crop */}
          <div className="hidden lg:flex items-center relative rounded-[36px] overflow-hidden h-[500px] xl:h-[560px] bg-gradient-to-r from-[#FBF8F4] via-[#F2F2EA] to-[#E2E5D8] border border-[#DCE3CE] shadow-xl">
            {/* Photo layer fills 100% of its w-[62%] box via object-cover (aspect ~1.55 matches 3:2 photo), fading from transparent 0% */}
            <div
              className={`pointer-events-none absolute inset-y-0 w-[68%] xl:w-[63%] z-0 ${
                isAr ? "left-0" : "right-0"
              }`}
              style={{
                WebkitMaskImage: isAr
                  ? "linear-gradient(to left, transparent 0%, rgba(0,0,0,0.08) 12%, rgba(0,0,0,0.42) 26%, rgba(0,0,0,0.85) 40%, black 54%, black 100%)"
                  : "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.08) 12%, rgba(0,0,0,0.42) 26%, rgba(0,0,0,0.85) 40%, black 54%, black 100%)",
                maskImage: isAr
                  ? "linear-gradient(to left, transparent 0%, rgba(0,0,0,0.08) 12%, rgba(0,0,0,0.42) 26%, rgba(0,0,0,0.85) 40%, black 54%, black 100%)"
                  : "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.08) 12%, rgba(0,0,0,0.42) 26%, rgba(0,0,0,0.85) 40%, black 54%, black 100%)",
              }}
            >
              <img
                src="/images/protein-formula.webp"
                alt="Flacon KLERMA Protéine 300 ml sur piédestal en verre"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Left Copy Column */}
            <div className="relative z-10 w-full max-w-[560px] px-8 xl:px-12 py-10">
              <div className="inline-flex items-center rounded-full bg-white border border-[#DCE3CE] px-3.5 py-1 text-[10px] font-bold tracking-[0.16em] uppercase text-[#2E371D] mb-4 shadow-2xs">
                {isAr ? "KLERMA بروتين · 300 مل" : "KLERMA LABORATOIRE · 300 ML"}
              </div>

              <h1 className="font-serif-luxury text-[42px] xl:text-[50px] leading-[1.08] tracking-tight text-[#2E371D]">
                {isAr ? (
                  <>
                    كيراتين وكولاجين.
                    <br />
                    <span className="font-bold text-[#5C6B3C]">عناية ولمعان فاخر.</span>
                  </>
                ) : (
                  <>
                    Kératine &amp; Collagène.
                    <br />
                    <span
                      className="italic font-semibold inline-block pb-1"
                      style={{
                        background:
                          "linear-gradient(180deg, #2E371D 10%, #5C6B3C 65%, #7F8F5B 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      Le soin d’exception.
                    </span>
                  </>
                )}
              </h1>

              <p className="mt-4 text-sm xl:text-[15px] text-[#574F48] leading-relaxed max-w-md">
                {isAr
                  ? "عناية احترافية بالشعر في عبوة 300 مل، صُممت لمنح خصلاتك انسيابية، نعومة ولمعاناً طبيعياً."
                  : "Un soin capillaire de 300 ml pensé pour discipliner la fibre, adoucir les longueurs et révéler toute sa lumière."}
              </p>

              {/* Single-line Price Pill + Commander Button in matching colors */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#commander"
                  className="inline-flex items-center gap-2 rounded-full border border-[#2E371D]/25 bg-[#EEF2E6] hover:bg-[#DCE3CE] px-5 py-3.5 text-xs xl:text-sm font-bold text-[#2E371D] transition-colors whitespace-nowrap"
                >
                  <span className="opacity-80 font-semibold">
                    {isAr ? "ثمن موحّد :" : "Prix unique :"}
                  </span>
                  <span className="text-sm xl:text-base font-bold">
                    {formatMAD(UNIT_PRICE, lang)}
                  </span>
                </a>

                <a
                  href="#commander"
                  className="btn-vinillia inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs xl:text-sm font-bold whitespace-nowrap"
                >
                  <span>{isAr ? "اطلبي الآن" : "Commander maintenant"}</span>
                  <span className="w-6 h-6 rounded-full bg-[#DCE3CE] text-[#2E371D] flex items-center justify-center">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 02 — COMPACT FORMULA & ACTIFS SHOWCASE (Image-only hover tiles on right + compact spotlight on left) */}
        <section id="formule" className="py-10 sm:py-12 px-4 sm:px-6">
          <div className="mx-auto max-w-[1360px]">
            <div className="text-center max-w-2xl mx-auto mb-7">
              <span className="text-[#5C6B3C] text-[11px] font-bold uppercase tracking-[0.2em] block mb-1.5">
                {isAr ? "في قلب التركيبة" : "AU CŒUR DE LA FORMULE"}
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#2E371D]">
                {isAr
                  ? "تركيبة متوازنة لجمال شعرك"
                  : "Quatre piliers pour sublimer la fibre"}
              </h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
              {/* Left Spotlight Card: Exact height from top border of 01 to bottom border of 03 */}
              <div className="lg:col-span-7 flex">
                <div className="w-full h-full grid sm:grid-cols-12 overflow-hidden rounded-[28px] border border-[#E7DED3] bg-white shadow-float">
                  <div className="sm:col-span-5 relative aspect-[4/3] sm:aspect-auto sm:min-h-0 bg-[#EFE8DC] overflow-hidden">
                    <img
                      src={selectedItem.image}
                      alt={selectedItem.title[lang]}
                      className="sm:absolute sm:inset-0 h-full w-full object-cover object-center transition-all duration-500"
                    />
                    <span className="absolute top-3 start-3 z-10 rounded-full bg-white/92 px-2.5 py-0.5 text-[11px] font-bold text-[#2E371D] shadow-xs">
                      {selectedItem.step}
                    </span>
                  </div>

                  <div className="sm:col-span-7 p-4 sm:p-5 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#5C6B3C]">
                        {selectedItem.tag[lang]}
                      </span>
                      <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#241F1C] mt-1">
                        {selectedItem.title[lang]}
                      </h3>
                      <p className="mt-2.5 text-xs sm:text-sm font-semibold text-[#241F1C] leading-relaxed">
                        {selectedItem.subtitle[lang]}
                      </p>
                      <p className="mt-2 text-xs text-[#6C625B] leading-relaxed">
                        {selectedItem.detail[lang]}
                      </p>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-[#E7DED3] flex items-center justify-between gap-3">
                      <a
                        href="#commander"
                        className="btn-vinillia inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold"
                      >
                        <span>
                          {isAr ? "اطلبي الآن" : "Commander"} · {formatMAD(UNIT_PRICE, lang)}
                        </span>
                        {isAr ? (
                          <ArrowLeft className="h-3.5 w-3.5" />
                        ) : (
                          <ArrowRight className="h-3.5 w-3.5" />
                        )}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stylized Image-Only Selector Tiles: natural aspect-[16/10] height preserved */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-3 self-start">
                {SHOWCASE_ITEMS.map((item) => {
                  const active = item.id === selectedItem.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      aria-pressed={active}
                      aria-label={item.title[lang]}
                      className={`group relative aspect-[16/10] overflow-hidden rounded-2xl border transition-all cursor-pointer ${
                        active
                          ? "border-[#2E371D] ring-2 ring-[#2E371D] shadow-md"
                          : "border-[#E7DED3] hover:border-[#5C6B3C]"
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.title[lang]}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />

                      {/* Corner Number Pill */}
                      <span
                        className={`absolute top-2.5 start-2.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold transition-colors ${
                          active
                            ? "bg-[#2E371D] text-white"
                            : "bg-white/90 text-[#241F1C]"
                        }`}
                      >
                        {item.step}
                      </span>

                      {/* Responsive Title Reveal: always subtle on mobile/tablet touch, hover-reveal on lg+ desktop */}
                      <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#1E2414]/85 via-[#1E2414]/25 to-transparent p-3 opacity-100 lg:opacity-0 transition-opacity duration-300 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
                        <span className="font-serif-luxury text-sm sm:text-base font-semibold text-white text-start leading-tight">
                          {item.title[lang]}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 03 — TIGHTER WATERMARKED VINILLIA ROUTINE CARDS */}
        <section id="rituel" className="px-2 sm:px-3 py-4">
          <div className="rounded-[28px] sm:rounded-[36px] bg-[#EEF2E6]/65 border border-[#DCE3CE] py-8 sm:py-10 px-3.5 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[1360px]">
              <div className="text-center max-w-2xl mx-auto mb-7">
                <span className="text-[#5C6B3C] text-[11px] font-bold uppercase tracking-[0.2em] block mb-1.5">
                  {isAr ? "روتين العناية" : "LA ROUTINE KLERMA"}
                </span>
                <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#2E371D] mb-2">
                  {isAr ? "طقوس الاستعمال في 3 خطوات" : "Votre rituel en 3 étapes"}
                </h2>
                <p className="text-xs sm:text-sm text-[#6C625B]">
                  {isAr
                    ? "اتبعي دائماً التعليمات ومدة الانتظار المذكورة على العبوة الأصلية."
                    : "Suivez toujours les instructions et le temps de pose indiqués sur votre flacon officiel."}
                </p>
              </div>

              <div className="grid gap-5 grid-cols-1 md:grid-cols-3">
                {ROUTINE_STEPS.map((step) => (
                  <div
                    key={step.step}
                    className="group relative bg-white rounded-[26px] p-5 lg:p-6 border border-[#DCE3CE] shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1.5 overflow-hidden flex flex-col justify-between"
                  >
                    <div
                      className={`absolute -top-5 ${
                        isAr ? "-right-3" : "-left-3"
                      } text-[110px] font-black text-[#EEF2E6] z-0 select-none group-hover:scale-110 group-hover:text-[#DCE3CE] transition-transform duration-700 leading-none`}
                    >
                      {step.step}
                    </div>

                    <div className="relative z-10">
                      <div className="flex items-center gap-2.5 mb-3.5">
                        <span className="w-7 h-7 rounded-full bg-[#2E371D] text-white flex items-center justify-center text-xs font-bold shadow-sm">
                          {step.step}
                        </span>
                        <span className="text-[#5C6B3C] text-[11px] font-bold uppercase tracking-widest">
                          {step.tag[lang]}
                        </span>
                      </div>

                      <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#241F1C] mb-1.5 group-hover:text-[#2E371D] transition-colors">
                        {step.title[lang]}
                      </h3>
                      <p className="text-xs text-[#6C625B] leading-relaxed mb-4">
                        {step.desc[lang]}
                      </p>
                    </div>

                    <div className="relative z-10 w-full aspect-[16/10] bg-[#FBF8F4] rounded-xl overflow-hidden border border-[#E7DED3] mt-auto">
                      <img
                        src={step.image}
                        alt={step.title[lang]}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 04 — BEFORE / AFTER & FORMULA TRANSPARENCY */}
        <section id="resultats" className="py-12 sm:py-16 px-4 sm:px-6">
          <div className="mx-auto max-w-[1360px] grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <BeforeAfterSlider lang={lang} />
            </div>

            <div className="lg:col-span-5">
              <span className="text-[#5C6B3C] text-[11px] font-bold uppercase tracking-[0.2em] block mb-2">
                {isAr ? "مقارنة بصرية" : "INSPIRATION DE FINITION"}
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#2E371D] leading-[1.1]">
                {isAr
                  ? "نعومة ولمعان واضح من أول نظرة"
                  : "Une chevelure plus lisse et lumineuse"}
              </h2>
              <p className="mt-3 text-sm text-[#6C625B] leading-relaxed">
                {isAr
                  ? "حرّكي المؤشر للمقارنة بين الشعر الجاف والمتطاير وإلهام النتيجة النهائية الناعمة."
                  : "Glissez le curseur pour comparer l’aspect d’une fibre sèche avec l’inspiration d’une finition lisse et soyeuse."}
              </p>

              <ul className="mt-5 space-y-2.5 border-y border-[#E7DED3] py-4 text-sm font-medium text-[#241F1C]">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#5C6B3C] shrink-0" />
                  <span>
                    {isAr
                      ? "انسيابية واضحة وتقليل مظهر التطاير"
                      : "Aspect visiblement plus lisse et discipliné"}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#5C6B3C] shrink-0" />
                  <span>
                    {isAr
                      ? "لمعان طبيعي على طول الخصلات"
                      : "Brillance naturelle sur toute la longueur"}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#5C6B3C] shrink-0" />
                  <span>
                    {isAr
                      ? "ملمس حريري بدون إثقال الشعر"
                      : "Toucher soyeux sans alourdir la fibre"}
                  </span>
                </li>
              </ul>

              <details className="group mt-4 rounded-2xl border border-[#E7DED3] bg-white px-5 py-3.5">
                <summary className="flex cursor-pointer items-center justify-between text-xs font-bold uppercase tracking-wider text-[#2E371D]">
                  <span>
                    {isAr
                      ? "قائمة المكونات الكاملة (INCI)"
                      : "Liste complète des ingrédients (INCI)"}
                  </span>
                  <ChevronDown className="h-4 w-4 text-[#5C6B3C] transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="mt-2.5 text-xs leading-relaxed text-[#6C625B]">
                  {isAr
                    ? "تظهر قائمة المكونات الكاملة مباشرة على ملصق عبوة 300 مل التي تصلك. يمكنك طلبها منا عبر واتساب قبل الإرسال."
                    : "La liste intégrale INCI figure sur l’étiquette du flacon de 300 ml reçu. Vous pouvez aussi la demander sur WhatsApp avant expédition."}
                </p>
              </details>

              <p className="mt-3 text-[11px] text-[#8C8077]">
                {isAr
                  ? "صور توضيحية للإلهام فقط؛ تختلف النتائج الفعلية حسب طبيعة الشعر وطريقة التطبيق."
                  : "Visuels d’inspiration générés à titre illustratif ; les résultats varient selon la nature du cheveu et le protocole suivi."}
              </p>
            </div>
          </div>
        </section>

        {/* 05 — COMPACT UNIFIED EXPRESS CHECKOUT */}
        <OrderAtelier lang={lang} formRef={orderFormRef} />

        {/* 06 — COMPACT FAQ */}
        <section id="faq" className="py-10 sm:py-14 px-4 sm:px-6">
          <div className="mx-auto max-w-4xl">
            <div className="text-center mb-7">
              <span className="text-[#5C6B3C] text-[11px] font-bold uppercase tracking-[0.2em] block mb-1.5">
                {isAr ? "الأسئلة الشائعة" : "QUESTIONS FRÉQUENTES"}
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#2E371D]">
                {isAr ? "كل ما تحتاجين معرفته" : "Tout savoir avant de commander"}
              </h2>
            </div>

            <div className="space-y-2.5">
              {FAQ_ITEMS.map((item) => (
                <details
                  key={item.q.fr}
                  className="group rounded-2xl border border-[#E7DED3] bg-white px-5 py-3.5"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 text-start">
                    <span className="text-sm font-bold text-[#241F1C]">{item.q[lang]}</span>
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#5C6B3C] transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <p className="mt-2.5 pt-2.5 border-t border-[#E7DED3] text-xs sm:text-sm text-[#6C625B] leading-relaxed">
                    {item.a[lang]}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* INFORMATIVE CLIENT-ORIENTED FOOTER */}
      <footer className="bg-[#241F1C] text-[#FBF8F4] pt-12 pb-24 sm:pb-10 px-4 sm:px-6">
        <div className="mx-auto max-w-[1360px]">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 border-b border-white/12 pb-10">
            {/* Col 1: Brand & Product */}
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="font-serif-luxury flex h-8 w-8 items-center justify-center rounded-full bg-[#5C6B3C] text-base font-bold text-white">
                  K
                </span>
                <span className="font-serif-luxury text-xl font-bold tracking-wider text-white">
                  KLERMA PROTÉINE
                </span>
              </div>
              <p className="text-xs text-[#C7BDB2] leading-relaxed">
                {isAr
                  ? "عناية احترافية بالشعر غنية بالكيراتين والكولاجين في عبوة 300 مل. منتج موجّه لروتين الصالون والمنزل."
                  : "Soin capillaire professionnel enrichi en kératine et collagène en flacon de 300 ml. Pensé pour accompagner votre rituel salon ou maison."}
              </p>
              <p className="mt-3 text-xs font-bold text-[#C8D3AE]">
                {formatMAD(UNIT_PRICE, lang)} · 300 ml
              </p>
            </div>

            {/* Col 2: Quick Links */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8D3AE] mb-3.5">
                {isAr ? "روابط سريعة" : "Navigation rapide"}
              </h3>
              <ul className="space-y-2 text-xs text-[#DFD7CE]">
                <li>
                  <a href="#formule" className="hover:text-white transition-colors">
                    {isAr ? "مكونات التركيبة" : "La formule (Kératine & Collagène)"}
                  </a>
                </li>
                <li>
                  <a href="#rituel" className="hover:text-white transition-colors">
                    {isAr ? "خطوات الاستعمال" : "Le rituel en 3 étapes"}
                  </a>
                </li>
                <li>
                  <a href="#resultats" className="hover:text-white transition-colors">
                    {isAr ? "مقارنة قبل وبعد" : "Comparaison Avant / Après"}
                  </a>
                </li>
                <li>
                  <a href="#commander" className="hover:text-white transition-colors">
                    {isAr ? "نموذج الطلب" : "Passer commande"}
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    {isAr ? "الأسئلة الشائعة" : "Questions fréquentes"}
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 3: Livraison & Paiement */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8D3AE] mb-3.5">
                {isAr ? "التوصيل والأداء بالمغرب" : "Livraison & Paiement"}
              </h3>
              <ul className="space-y-2.5 text-xs text-[#C7BDB2] leading-relaxed">
                <li className="flex items-start gap-2">
                  <Truck className="h-4 w-4 text-[#C8D3AE] shrink-0 mt-0.5" />
                  <span>
                    {isAr
                      ? "توصيل لجميع المدن المغربية خلال 24 إلى 48 ساعة عمل."
                      : "Expédition vers toutes les villes du Maroc sous 24 à 48 h ouvrables."}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#C8D3AE] shrink-0 mt-0.5" />
                  <span>
                    {isAr
                      ? "الدفع نقداً عند الاستلام بعد تأكيد المجموع الإجمالي."
                      : "Paiement uniquement en espèces à la réception, après confirmation du total."}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <PackageCheck className="h-4 w-4 text-[#C8D3AE] shrink-0 mt-0.5" />
                  <span>
                    {isAr
                      ? "قائمة المكونات INCI متوفرة على العبوة الرسمية."
                      : "Liste complète INCI imprimée sur l’étiquette du flacon officiel."}
                  </span>
                </li>
              </ul>
            </div>

            {/* Col 4: Service Client WhatsApp */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8D3AE] mb-3.5">
                {isAr ? "تواصل مباشر" : "Service Client"}
              </h3>
              <p className="text-xs text-[#C7BDB2] leading-relaxed mb-4">
                {isAr
                  ? "هل لديك سؤال حول التوصيل، التوفر أو طريقة الاستعمال؟ فريقنا يجيبك مباشرة."
                  : "Une question sur la livraison, la disponibilité ou le protocole ? Écrivez-nous directement."}
              </p>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#C8D3AE]/40 bg-[#2E371D] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#5C6B3C] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#C8D3AE]" />
                <span>
                  <bdi>{SELLER_DISPLAY}</bdi>
                </span>
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#9C9188]">
            <span>
              © {new Date().getFullYear()} KLERMA Protéine ·{" "}
              {isAr ? "المغرب" : "Maroc — Commande directe WhatsApp"}
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => switchLanguage("fr")}
                className={`cursor-pointer ${!isAr ? "text-white font-bold" : "hover:text-white"}`}
              >
                Français
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => switchLanguage("ar")}
                className={`cursor-pointer ${isAr ? "text-white font-bold" : "hover:text-white"}`}
              >
                العربية
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* SMART MOBILE STICKY BUY BAR (Hidden when #commander form is visible) */}
      {!orderVisible && (
        <aside
          aria-label={isAr ? "طلب سريع" : "Accès rapide à la commande"}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E7DED3] bg-[#FBF8F4]/95 px-4 py-3 backdrop-blur-lg md:hidden"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="leading-tight">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#5C6B3C]">
                KLERMA · 300 ml
              </span>
              <span className="font-serif-luxury text-xl font-bold text-[#2E371D]">
                {formatMAD(UNIT_PRICE, lang)}
              </span>
            </div>
            <a
              href="#commander"
              className="btn-vinillia inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold"
            >
              <span>{isAr ? "اطلبي الآن" : "Commander"}</span>
              {isAr ? <ArrowLeft className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
            </a>
          </div>
        </aside>
      )}
    </div>
  );
}
