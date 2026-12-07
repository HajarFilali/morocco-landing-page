"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Droplets,
  Menu,
  MessageCircle,
  PackageCheck,
  PhoneCall,
  ShieldCheck,
  Truck,
  X,
} from "lucide-react";
import {
  BOTANICAL_PILLARS,
  FAQ_ITEMS,
  formatMAD,
  Language,
  ROUTINE_STEPS,
  SELLER_DISPLAY,
  SELLER_NUMBER,
  SHOWCASE_ITEMS,
  UNIT_PRICE,
} from "@/lib/mielle-data";
import { OrderAtelier } from "./OrderAtelier";

export function MielleLanding() {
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
      ? "MIELLE Rosemary Mint 59 ml — زيت إكليل الجبل والنعناع بـ 189 درهم"
      : "MIELLE Rosemary Mint 59 ml — Huile Fortifiante · 189 DH";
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
      ? "السلام عليكم، أرغب في الاستفسار عن زيت MIELLE Rosemary Mint 59 ml بسعر 189 درهم."
      : "Bonjour, je souhaite des informations sur l’huile MIELLE Rosemary Mint 59 ml à 189 DH."
  )}`;

  const tickerItems = [
    {
      Icon: Droplets,
      text: isAr
        ? "MIELLE إكليل الجبل والنعناع 59 مل · 189 درهم"
        : "MIELLE Rosemary Mint 59 ml · Prix unique 189 DH",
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
      className="min-h-screen flex flex-col bg-[#F8FCF9] text-[#14221B]"
      dir={isAr ? "rtl" : "ltr"}
    >
      {/* Top Continuous Looping Ticker Bar */}
      <div className="relative z-40 overflow-hidden bg-[#143D2B] text-[#F8FCF9] py-2.5 border-b border-[#2F7A52]/30">
        <div className="animate-top-marquee items-center">
          {[0, 1, 2, 3].map((copyIdx) => (
            <div key={copyIdx} className="flex items-center shrink-0">
              {tickerItems.map(({ Icon, text }, idx) => (
                <div
                  key={`${copyIdx}-${idx}`}
                  className="inline-flex items-center gap-2 px-6 text-[11px] font-semibold tracking-wider uppercase whitespace-nowrap"
                >
                  <Icon className="h-3.5 w-3.5 text-[#CFE4D7] shrink-0" />
                  <span>{text}</span>
                  <span className="ms-6 text-[#6CA683]">•</span>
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
            ? "glass-panel border-b border-[#D0E2D6] shadow-sm"
            : "bg-[#F8FCF9]/80 backdrop-blur-md border-b border-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-4">
          <a href="#hero" className="flex items-center gap-3 shrink-0">
            <span className="font-serif-luxury flex h-9 w-9 items-center justify-center rounded-full bg-[#143D2B] text-lg font-semibold text-white">
              M
            </span>
            <div className="leading-tight">
              <span className="block text-sm font-bold tracking-[0.2em] uppercase text-[#14221B]">
                MIELLE
              </span>
              <span className="block text-[10px] font-semibold tracking-[0.14em] uppercase text-[#2F7A52]">
                Rosemary Mint · 59 ml
              </span>
            </div>
          </a>

          <nav
            aria-label={isAr ? "القائمة الرئيسية" : "Navigation principale"}
            className="hidden md:flex items-center gap-4 lg:gap-8 text-xs lg:text-sm font-semibold text-[#4E6356] whitespace-nowrap"
          >
            <a href="#formule" className="hover:text-[#143D2B] transition-colors">
              {isAr ? "التركيبة" : "La formule"}
            </a>
            <a href="#rituel" className="hover:text-[#143D2B] transition-colors">
              {isAr ? "الروتين" : "Le rituel"}
            </a>
            <a href="#resultats" className="hover:text-[#143D2B] transition-colors">
              {isAr ? "المكونات" : "Botanique & INCI"}
            </a>
            <a href="#faq" className="hover:text-[#143D2B] transition-colors">
              {isAr ? "الأسئلة" : "FAQ"}
            </a>
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3.5">
            <div className="flex items-center rounded-full bg-white/90 p-1 border border-[#D0E2D6]">
              <button
                type="button"
                onClick={() => switchLanguage("fr")}
                aria-pressed={!isAr}
                className={`px-2.5 sm:px-3 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  !isAr ? "bg-[#143D2B] text-white" : "text-[#4E6356] hover:text-[#14221B]"
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => switchLanguage("ar")}
                aria-pressed={isAr}
                className={`px-2.5 sm:px-3 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  isAr ? "bg-[#143D2B] text-white" : "text-[#4E6356] hover:text-[#14221B]"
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
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D0E2D6] bg-white text-[#143D2B] md:hidden cursor-pointer"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-[#D0E2D6] bg-[#F8FCF9] px-5 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-semibold">
              <a
                href="#formule"
                onClick={() => setMenuOpen(false)}
                className="border-b border-[#D0E2D6] pb-2.5 text-[#14221B]"
              >
                {isAr ? "التركيبة" : "La formule"}
              </a>
              <a
                href="#rituel"
                onClick={() => setMenuOpen(false)}
                className="border-b border-[#D0E2D6] pb-2.5 text-[#14221B]"
              >
                {isAr ? "الروتين" : "Le rituel"}
              </a>
              <a
                href="#resultats"
                onClick={() => setMenuOpen(false)}
                className="border-b border-[#D0E2D6] pb-2.5 text-[#14221B]"
              >
                {isAr ? "المكونات" : "Botanique & INCI"}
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
        {/* 01 — HERO SECTION */}
        <section id="hero" className="px-2 sm:px-4 pt-3 pb-4">
          {/* MOBILE & TABLET HERO (< lg) */}
          <div className="lg:hidden rounded-[26px] md:rounded-[32px] bg-[#E8F3EC]/85 border border-[#D0E2D6] p-3 sm:p-5 md:p-6 shadow-lg flex flex-col gap-4 md:gap-5">
            <div className="relative w-full aspect-[3/2] rounded-[18px] md:rounded-[24px] overflow-hidden border border-[#D0E2D6] bg-[#DCEADF] flex items-center justify-center">
              <img
                src="/images/mielle-botanical.webp"
                alt="MIELLE Rosemary Mint Scalp & Hair Strengthening Oil 59 ml"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="flex flex-col items-center text-center px-2 pb-1 space-y-2.5 md:space-y-3">
              <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-[#143D2B] border border-[#D0E2D6]">
                {isAr ? "MIELLE ORGANICS · 59 مل" : "MIELLE ORGANICS · 59 ML"}
              </span>

              <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl leading-[1.1] text-[#143D2B]">
                {isAr ? (
                  <>
                    إكليل الجبل والنعناع.
                    <br />
                    <span className="font-bold text-[#2F7A52]">زيت العناية بالفروة والأطراف.</span>
                  </>
                ) : (
                  <>
                    Romarin &amp; Menthe.
                    <br />
                    <span className="italic font-semibold text-[#2F7A52]">
                      L’huile botanique à la biotine.
                    </span>
                  </>
                )}
              </h1>

              <p className="text-xs sm:text-sm md:text-base text-[#4E6356] max-w-sm md:max-w-md leading-relaxed">
                {isAr
                  ? "زيت غني بإكليل الجبل والنعناع والبيوتين لتغذية فروة الرأس وترطيب الأطراف الجافة بـ 189 درهم."
                  : "Huile capillaire de 59 ml enrichie à la biotine pour nourrir le cuir chevelu, adoucir les longueurs et protéger les pointes."}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2.5 w-full max-w-md pt-1">
                <a
                  href="#commander"
                  className="inline-flex items-center gap-2 rounded-full border border-[#143D2B]/25 bg-white px-4 py-3 text-xs sm:text-sm font-bold text-[#143D2B] shadow-2xs whitespace-nowrap"
                >
                  <span>{isAr ? "السعر :" : "Prix :"}</span>
                  <span>{formatMAD(UNIT_PRICE, lang)}</span>
                </a>

                <a
                  href="#commander"
                  className="btn-vinillia inline-flex flex-1 min-w-[180px] items-center justify-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap"
                >
                  <span>{isAr ? "اطلبي الآن" : "Commander maintenant"}</span>
                  <span className="w-5 h-5 rounded-full bg-[#CFE4D7] text-[#143D2B] flex items-center justify-center">
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* DESKTOP HERO (>= lg) */}
          <div className="hidden lg:flex items-center relative rounded-[36px] overflow-hidden h-[500px] xl:h-[560px] bg-gradient-to-r from-[#F8FCF9] via-[#ECF5EF] to-[#DFECE3] border border-[#D0E2D6] shadow-xl">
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
                src="/images/mielle-botanical.webp"
                alt="MIELLE Rosemary Mint Scalp & Hair Strengthening Oil 59 ml"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="relative z-10 w-full max-w-[570px] px-8 xl:px-12 py-10">
              <div className="inline-flex items-center rounded-full bg-white border border-[#D0E2D6] px-3.5 py-1 text-[10px] font-bold tracking-[0.16em] uppercase text-[#143D2B] mb-4 shadow-2xs">
                {isAr ? "MIELLE · عبوة 59 مل بالقطارة" : "MIELLE ORGANICS · ROSEMARY MINT · 59 ML"}
              </div>

              <h1 className="font-serif-luxury text-[42px] xl:text-[50px] leading-[1.08] tracking-tight text-[#143D2B]">
                {isAr ? (
                  <>
                    إكليل الجبل والنعناع.
                    <br />
                    <span className="font-bold text-[#2F7A52]">عناية نباتية معززة بالبيوتين.</span>
                  </>
                ) : (
                  <>
                    Romarin &amp; Menthe.
                    <br />
                    <span
                      className="italic font-semibold inline-block pb-1"
                      style={{
                        background:
                          "linear-gradient(180deg, #143D2B 10%, #2F7A52 65%, #519972 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      L’huile botanique de soin.
                    </span>
                  </>
                )}
              </h1>

              <p className="mt-4 text-sm xl:text-[15px] text-[#4E6356] leading-relaxed max-w-md">
                {isAr
                  ? "زيت خفيف بالقطارة لتدليك فروة الرأس وتغذية الأطراف الجافة. مثالي للاستعمال المنتظم وحمامات الزيت قبل الغسل."
                  : "Un soin huileux enrichi à la biotine pensé pour nourrir le cuir chevelu, limiter le dessèchement des pointes et assouplir la fibre."}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#commander"
                  className="inline-flex items-center gap-2 rounded-full border border-[#143D2B]/25 bg-[#E8F3EC] hover:bg-[#CFE4D7] px-5 py-3.5 text-xs xl:text-sm font-bold text-[#143D2B] transition-colors whitespace-nowrap"
                >
                  <span>{isAr ? "السعر الموحد :" : "Prix unique :"}</span>
                  <span className="text-sm xl:text-base">{formatMAD(UNIT_PRICE, lang)}</span>
                </a>

                <a
                  href="#commander"
                  className="btn-vinillia inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs xl:text-sm font-bold whitespace-nowrap"
                >
                  <span>{isAr ? "اطلبي الآن" : "Commander maintenant"}</span>
                  <span className="w-6 h-6 rounded-full bg-[#CFE4D7] text-[#143D2B] flex items-center justify-center">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 02 — INTERACTIVE BOTANICAL SHOWCASE */}
        <section id="formule" className="py-10 sm:py-12 px-4 sm:px-6">
          <div className="mx-auto max-w-[1360px]">
            <div className="text-center max-w-2xl mx-auto mb-7">
              <span className="text-[#2F7A52] text-[11px] font-bold uppercase tracking-[0.2em] block mb-1.5">
                {isAr ? "في قلب التركيبة" : "AU CŒUR DE LA FORMULE"}
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#143D2B]">
                {isAr
                  ? "مكونات نباتية وتطبيق دقيق بالقطارة"
                  : "Extraits botaniques & précision pipette"}
              </h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-7 flex">
                <div className="w-full h-full grid sm:grid-cols-12 overflow-hidden rounded-[28px] border border-[#D0E2D6] bg-white shadow-float">
                  <div className="sm:col-span-5 relative aspect-[4/3] sm:aspect-auto sm:min-h-0 bg-[#E8F3EC] overflow-hidden">
                    <img
                      src={selectedItem.image}
                      alt={selectedItem.title[lang]}
                      className="sm:absolute sm:inset-0 h-full w-full object-cover object-center transition-all duration-500"
                    />
                    <span className="absolute top-3 start-3 z-10 rounded-full bg-white/92 px-2.5 py-0.5 text-[11px] font-bold text-[#143D2B] shadow-xs">
                      {selectedItem.step}
                    </span>
                  </div>

                  <div className="sm:col-span-7 p-4 sm:p-5 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#2F7A52]">
                        {selectedItem.tag[lang]}
                      </span>
                      <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#14221B] mt-1">
                        {selectedItem.title[lang]}
                      </h3>
                      <p className="mt-2.5 text-xs sm:text-sm font-semibold text-[#14221B] leading-relaxed">
                        {selectedItem.subtitle[lang]}
                      </p>
                      <p className="mt-2 text-xs text-[#4E6356] leading-relaxed">
                        {selectedItem.detail[lang]}
                      </p>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-[#D0E2D6] flex items-center justify-between gap-3">
                      <a
                        href="#commander"
                        className="btn-vinillia inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold"
                      >
                        <span>
                          {isAr ? "اطلبي الآن" : "Commander"} · {formatMAD(UNIT_PRICE, lang)}
                        </span>
                        {isAr ? <ArrowLeft className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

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
                          ? "border-[#143D2B] ring-2 ring-[#143D2B] shadow-md"
                          : "border-[#D0E2D6] hover:border-[#2F7A52]"
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.title[lang]}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />

                      <span
                        className={`absolute top-2.5 start-2.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold transition-colors ${
                          active
                            ? "bg-[#143D2B] text-white"
                            : "bg-white/90 text-[#14221B]"
                        }`}
                      >
                        {item.step}
                      </span>

                      <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#143D2B]/85 via-[#143D2B]/25 to-transparent p-3 opacity-100 lg:opacity-0 transition-opacity duration-300 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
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

        {/* 03 — WATERMARKED ROUTINE CARDS */}
        <section id="rituel" className="px-2 sm:px-3 py-4">
          <div className="rounded-[28px] sm:rounded-[36px] bg-[#E8F3EC]/80 border border-[#D0E2D6] py-8 sm:py-10 px-3.5 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[1360px]">
              <div className="text-center max-w-2xl mx-auto mb-7">
                <span className="text-[#2F7A52] text-[11px] font-bold uppercase tracking-[0.2em] block mb-1.5">
                  {isAr ? "روتين MIELLE" : "LA ROUTINE MIELLE"}
                </span>
                <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#143D2B] mb-2">
                  {isAr ? "طريقة الاستعمال في 3 خطوات" : "Votre rituel en 3 étapes"}
                </h2>
                <p className="text-xs sm:text-sm text-[#4E6356]">
                  {isAr
                    ? "عناية نباتية بسيطة لتدليك فروة الرأس أو حماية الأطراف قبل وبعد الغسل."
                    : "Quelques gouttes suffisent pour nourrir le cuir chevelu ou protéger vos pointes."}
                </p>
              </div>

              <div className="grid gap-5 grid-cols-1 md:grid-cols-3">
                {ROUTINE_STEPS.map((step) => (
                  <div
                    key={step.step}
                    className="group relative bg-white rounded-[26px] p-5 lg:p-6 border border-[#D0E2D6] shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1.5 overflow-hidden flex flex-col justify-between"
                  >
                    <div
                      className={`absolute -top-5 ${
                        isAr ? "-right-3" : "-left-3"
                      } text-[110px] font-black text-[#E8F3EC] z-0 select-none group-hover:scale-110 group-hover:text-[#CFE4D7] transition-transform duration-700 leading-none`}
                    >
                      {step.step}
                    </div>

                    <div className="relative z-10">
                      <div className="flex items-center gap-2.5 mb-3.5">
                        <span className="w-7 h-7 rounded-full bg-[#143D2B] text-white flex items-center justify-center text-xs font-bold shadow-sm">
                          {step.step}
                        </span>
                        <span className="text-[#2F7A52] text-[11px] font-bold uppercase tracking-widest">
                          {step.tag[lang]}
                        </span>
                      </div>

                      <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#14221B] mb-1.5 group-hover:text-[#143D2B] transition-colors">
                        {step.title[lang]}
                      </h3>
                      <p className="text-xs text-[#4E6356] leading-relaxed mb-4">
                        {step.desc[lang]}
                      </p>
                    </div>

                    <div className="relative z-10 w-full aspect-[16/10] bg-[#F8FCF9] rounded-xl overflow-hidden border border-[#D0E2D6] mt-auto">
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

        {/* 04 — BOTANICAL COMPOSITION & TRANSPARENCY */}
        <section id="resultats" className="py-12 sm:py-16 px-4 sm:px-6">
          <div className="mx-auto max-w-[1360px] grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4 sm:items-stretch">
              <div className="overflow-hidden rounded-[26px] border border-[#D0E2D6] bg-white shadow-sm aspect-[4/3] sm:aspect-auto sm:h-full sm:min-h-[390px]">
                <img
                  src="/images/editorial.webp"
                  alt="Romarin, menthe poivrée et huiles botaniques MIELLE"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="flex flex-col gap-2.5 h-full">
                <div className="overflow-hidden rounded-[24px] border border-[#D0E2D6] bg-white aspect-[4/3] sm:aspect-auto sm:flex-1 sm:min-h-[255px]">
                  <img
                    src="/images/mielle-packaging.webp"
                    alt="Flacon MIELLE Rosemary Mint 59 ml"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="rounded-[24px] border border-[#D0E2D6] bg-[#143D2B] p-4 sm:p-5 text-[#F8FCF9] shrink-0">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#CFE4D7] block mb-1.5">
                    {isAr ? "تنبيه مهم للاستعمال" : "BONNES PRATIQUES D’USAGE"}
                  </span>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#E8F3EC]">
                    {isAr
                      ? "للاستعمال الخارجي فقط على فروة الرأس والشعر. تجنبي ملامسة العينين ويُنصح باختبار نقطة صغيرة قبل الاستعمال."
                      : "Usage externe uniquement sur le cuir chevelu et les cheveux. Faites un test cutané préalable et respectez les indications de l’étiquette."}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <span className="text-[#2F7A52] text-[11px] font-bold uppercase tracking-[0.2em] block mb-2">
                {isAr ? "شفافية النباتات والتركيب" : "TRANSPARENCE BOTANIQUE"}
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#143D2B] leading-[1.1]">
                {isAr
                  ? "زيت يومي أو حمام زيت قبل الغسل"
                  : "Un rituel naturel pour votre cuir chevelu"}
              </h2>
              <p className="mt-3 text-sm text-[#4E6356] leading-relaxed">
                {isAr
                  ? "تركيبة نباتية تجمع بين إكليل الجبل والنعناع الفلفلي والبيوتين للعناية اليومية بفروة الرأس والأطراف دون إثقال."
                  : "Une synergie d’extraits végétaux et de biotine pensée pour hydrater les pointes sèches et rafraîchir le cuir chevelu."}
              </p>

              <ul className="mt-5 space-y-3 border-y border-[#D0E2D6] py-4 text-sm text-[#14221B]">
                {BOTANICAL_PILLARS.map((pillar) => (
                  <li key={pillar.title.fr} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#2F7A52] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block text-xs sm:text-sm">
                        {pillar.title[lang]}
                      </span>
                      <span className="text-xs text-[#4E6356]">{pillar.desc[lang]}</span>
                    </div>
                  </li>
                ))}
              </ul>

              <details className="group mt-4 rounded-2xl border border-[#D0E2D6] bg-white px-5 py-3.5">
                <summary className="flex cursor-pointer items-center justify-between text-xs font-bold uppercase tracking-wider text-[#143D2B]">
                  <span>
                    {isAr
                      ? "قائمة المكونات الكاملة (INCI)"
                      : "Liste complète des ingrédients (INCI)"}
                  </span>
                  <ChevronDown className="h-4 w-4 text-[#2F7A52] transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="mt-2.5 text-xs leading-relaxed text-[#4E6356]">
                  {isAr
                    ? "تظهر قائمة المكونات الكاملة (INCI) مطبوعة على العبوة الرسمية ذات سعة 59 مل. يمكنك طلبها عبر واتساب قبل الشحن."
                    : "La liste intégrale INCI figure sur l’étiquette du flacon MIELLE 59 ml reçu. Vous pouvez aussi nous la demander sur WhatsApp avant expédition."}
                </p>
              </details>
            </div>
          </div>
        </section>

        {/* 05 — EXPRESS CHECKOUT */}
        <OrderAtelier lang={lang} formRef={orderFormRef} />

        {/* 06 — COMPACT FAQ */}
        <section id="faq" className="py-10 sm:py-14 px-4 sm:px-6">
          <div className="mx-auto max-w-4xl">
            <div className="text-center mb-7">
              <span className="text-[#2F7A52] text-[11px] font-bold uppercase tracking-[0.2em] block mb-1.5">
                {isAr ? "الأسئلة الشائعة" : "QUESTIONS FRÉQUENTES"}
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#143D2B]">
                {isAr ? "كل ما تحتاجين معرفته" : "Tout savoir avant de commander"}
              </h2>
            </div>

            <div className="space-y-2.5">
              {FAQ_ITEMS.map((item) => (
                <details
                  key={item.q.fr}
                  className="group rounded-2xl border border-[#D0E2D6] bg-white px-5 py-3.5"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 text-start">
                    <span className="text-sm font-bold text-[#14221B]">{item.q[lang]}</span>
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#2F7A52] transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <p className="mt-2.5 pt-2.5 border-t border-[#D0E2D6] text-xs sm:text-sm text-[#4E6356] leading-relaxed">
                    {item.a[lang]}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* INFORMATIVE FOOTER */}
      <footer className="bg-[#0F291D] text-[#F8FCF9] pt-12 pb-24 sm:pb-10 px-4 sm:px-6">
        <div className="mx-auto max-w-[1360px]">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 border-b border-white/12 pb-10">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="font-serif-luxury flex h-8 w-8 items-center justify-center rounded-full bg-[#2F7A52] text-base font-bold text-white">
                  M
                </span>
                <span className="font-serif-luxury text-xl font-bold tracking-wider text-white">
                  MIELLE
                </span>
              </div>
              <p className="text-xs text-[#C2D6CA] leading-relaxed">
                {isAr
                  ? "زيت إكليل الجبل والنعناع بالبيوتين (59 مل) للعناية اليومية بفروة الرأس وأطراف الشعر."
                  : "Rosemary Mint Scalp & Hair Strengthening Oil 59 ml à la biotine pour cuir chevelu et pointes."}
              </p>
              <p className="mt-3 text-xs font-bold text-[#CFE4D7]">
                {isAr
                  ? `السعر الموحد: ${formatMAD(UNIT_PRICE, "ar")}`
                  : `Prix unique : ${formatMAD(UNIT_PRICE, "fr")} · 59 ml`}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#CFE4D7] mb-3.5">
                {isAr ? "روابط سريعة" : "Navigation rapide"}
              </h3>
              <ul className="space-y-2 text-xs text-[#D5E4DC]">
                <li>
                  <a href="#formule" className="hover:text-white transition-colors">
                    {isAr ? "التركيبة النباتية" : "La formule botanique"}
                  </a>
                </li>
                <li>
                  <a href="#rituel" className="hover:text-white transition-colors">
                    {isAr ? "خطوات الاستعمال" : "Le rituel en 3 étapes"}
                  </a>
                </li>
                <li>
                  <a href="#resultats" className="hover:text-white transition-colors">
                    {isAr ? "المكونات والشفافية" : "Botanique & INCI"}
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

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#CFE4D7] mb-3.5">
                {isAr ? "التوصيل والأداء بالمغرب" : "Livraison & Paiement"}
              </h3>
              <ul className="space-y-2.5 text-xs text-[#C2D6CA] leading-relaxed">
                <li className="flex items-start gap-2">
                  <Truck className="h-4 w-4 text-[#CFE4D7] shrink-0 mt-0.5" />
                  <span>
                    {isAr
                      ? "توصيل لجميع المدن المغربية خلال 24 إلى 48 ساعة عمل."
                      : "Expédition vers toutes les villes du Maroc sous 24 à 48 h ouvrables."}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#CFE4D7] shrink-0 mt-0.5" />
                  <span>
                    {isAr
                      ? "الدفع نقداً عند الاستلام بعد تأكيد المجموع الإجمالي."
                      : "Paiement uniquement en espèces à la réception, après confirmation du total."}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <PackageCheck className="h-4 w-4 text-[#CFE4D7] shrink-0 mt-0.5" />
                  <span>
                    {isAr
                      ? "قائمة المكونات INCI مطبوعة على العبوة الرسمية."
                      : "Liste complète INCI imprimée sur chaque flacon officiel de 59 ml."}
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#CFE4D7] mb-3.5">
                {isAr ? "تواصل مباشر" : "Service Client"}
              </h3>
              <p className="text-xs text-[#C2D6CA] leading-relaxed mb-4">
                {isAr
                  ? "هل لديك سؤال حول طريقة الاستعمال أو التوصيل؟ فريقنا يجيبك مباشرة عبر واتساب."
                  : "Une question sur le soin ou la livraison ? Notre équipe vous répond sur WhatsApp."}
              </p>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#CFE4D7]/40 bg-[#143D2B] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#2F7A52] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#CFE4D7]" />
                <span>
                  <bdi>{SELLER_DISPLAY}</bdi>
                </span>
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#8DA899]">
            <span>
              © {new Date().getFullYear()} MIELLE Rosemary Mint ·{" "}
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

      {!orderVisible && (
        <aside
          aria-label={isAr ? "طلب سريع" : "Accès rapide à la commande"}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D0E2D6] bg-[#F8FCF9]/95 px-4 py-3 backdrop-blur-lg md:hidden"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="leading-tight">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#2F7A52]">
                MIELLE · 59 ml
              </span>
              <span className="font-serif-luxury text-lg font-bold text-[#143D2B]">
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
