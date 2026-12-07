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
  FAQ_ITEMS,
  formatMAD,
  Language,
  PRECIOUS_OILS,
  ROUTINE_STEPS,
  SELLER_DISPLAY,
  SELLER_NUMBER,
  SHOWCASE_ITEMS,
  UNIT_PRICE,
} from "@/lib/serum-data";
import { OrderAtelier } from "./OrderAtelier";

export function SerumLanding() {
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
      ? "KLERMA سيروم العناية ضد التساقط 100 مل — 5 زيوت ثمينة · 199 درهم"
      : "KLERMA Sérum Capillaire Anti-Chute 100 ml · 199 DH";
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
      ? "السلام عليكم، أرغب في الاستفسار عن سيروم KLERMA Anti-Chute سعة 100 مل بسعر 199 درهم."
      : "Bonjour, je souhaite des informations sur le Sérum KLERMA Anti-Chute 100 ml à 199 DH."
  )}`;

  const tickerItems = [
    {
      Icon: Droplets,
      text: isAr
        ? "سيروم KLERMA سعة 100 مل · 199 درهم فقط"
        : "KLERMA Sérum Anti-Chute 100 ml · Prix unique 199 DH",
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
      className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#141926]"
      dir={isAr ? "rtl" : "ltr"}
    >
      {/* Top Continuous Looping Ticker Bar */}
      <div className="relative z-40 overflow-hidden bg-[#131D33] text-[#FAF8F3] py-2.5 border-b border-[#A87B22]/30">
        <div className="animate-top-marquee items-center">
          {[0, 1, 2, 3].map((copyIdx) => (
            <div key={copyIdx} className="flex items-center shrink-0">
              {tickerItems.map(({ Icon, text }, idx) => (
                <div
                  key={`${copyIdx}-${idx}`}
                  className="inline-flex items-center gap-2 px-6 text-[11px] font-semibold tracking-wider uppercase whitespace-nowrap"
                >
                  <Icon className="h-3.5 w-3.5 text-[#E8DFC8] shrink-0" />
                  <span>{text}</span>
                  <span className="ms-6 text-[#C9983A]">•</span>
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
            ? "glass-panel border-b border-[#E4D9BE] shadow-sm"
            : "bg-[#FAF8F3]/80 backdrop-blur-md border-b border-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-4">
          <a href="#hero" className="flex items-center gap-3 shrink-0">
            <span className="font-serif-luxury flex h-9 w-9 items-center justify-center rounded-full bg-[#131D33] text-lg font-semibold text-[#E8DFC8]">
              K
            </span>
            <div className="leading-tight">
              <span className="block text-sm font-bold tracking-[0.2em] uppercase text-[#141926]">
                KLERMA
              </span>
              <span className="block text-[10px] font-semibold tracking-[0.14em] uppercase text-[#A87B22]">
                {isAr ? "سيروم · 100 مل" : "Sérum · 100 ml"}
              </span>
            </div>
          </a>

          <nav
            aria-label={isAr ? "القائمة الرئيسية" : "Navigation principale"}
            className="hidden md:flex items-center gap-4 lg:gap-8 text-xs lg:text-sm font-semibold text-[#525B6E] whitespace-nowrap"
          >
            <a href="#formule" className="hover:text-[#131D33] transition-colors">
              {isAr ? "التركيبة" : "La formule"}
            </a>
            <a href="#rituel" className="hover:text-[#131D33] transition-colors">
              {isAr ? "الروتين" : "Le rituel"}
            </a>
            <a href="#resultats" className="hover:text-[#131D33] transition-colors">
              {isAr ? "الزيوت الخمسة" : "5 Huiles & INCI"}
            </a>
            <a href="#faq" className="hover:text-[#131D33] transition-colors">
              {isAr ? "الأسئلة" : "FAQ"}
            </a>
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3.5">
            <div className="flex items-center rounded-full bg-white/90 p-1 border border-[#E4D9BE]">
              <button
                type="button"
                onClick={() => switchLanguage("fr")}
                aria-pressed={!isAr}
                className={`px-2.5 sm:px-3 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  !isAr ? "bg-[#131D33] text-white" : "text-[#525B6E] hover:text-[#141926]"
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => switchLanguage("ar")}
                aria-pressed={isAr}
                className={`px-2.5 sm:px-3 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  isAr ? "bg-[#131D33] text-white" : "text-[#525B6E] hover:text-[#141926]"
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
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E4D9BE] bg-white text-[#131D33] md:hidden cursor-pointer"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-[#E4D9BE] bg-[#FAF8F3] px-5 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-semibold">
              <a
                href="#formule"
                onClick={() => setMenuOpen(false)}
                className="border-b border-[#E4D9BE] pb-2.5 text-[#141926]"
              >
                {isAr ? "التركيبة" : "La formule"}
              </a>
              <a
                href="#rituel"
                onClick={() => setMenuOpen(false)}
                className="border-b border-[#E4D9BE] pb-2.5 text-[#141926]"
              >
                {isAr ? "الروتين" : "Le rituel"}
              </a>
              <a
                href="#resultats"
                onClick={() => setMenuOpen(false)}
                className="border-b border-[#E4D9BE] pb-2.5 text-[#141926]"
              >
                {isAr ? "الزيوت الخمسة" : "5 Huiles & INCI"}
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
          <div className="lg:hidden rounded-[26px] md:rounded-[32px] bg-[#F3EFE3]/85 border border-[#E4D9BE] p-3 sm:p-5 md:p-6 shadow-lg flex flex-col gap-4 md:gap-5">
            <div className="relative w-full aspect-[3/2] rounded-[18px] md:rounded-[24px] overflow-hidden border border-[#E4D9BE] bg-[#EAE2CE] flex items-center justify-center">
              <img
                src="/images/serum-formulation.webp"
                alt="KLERMA Sérum Capillaire Anti-Chute 100 ml"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="flex flex-col items-center text-center px-2 pb-1 space-y-2.5 md:space-y-3">
              <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-[#131D33] border border-[#E4D9BE]">
                {isAr ? "KLERMA · سيروم 100 مل" : "KLERMA · SÉRUM 100 ML"}
              </span>

              <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl leading-[1.1] text-[#131D33]">
                {isAr ? (
                  <>
                    خمسة زيوت ثمينة.
                    <br />
                    <span className="font-bold text-[#A87B22]">سيروم العناية اليومية.</span>
                  </>
                ) : (
                  <>
                    Sérum Anti-Chute.
                    <br />
                    <span className="italic font-semibold text-[#A87B22]">
                      Aux 5 huiles précieuses.
                    </span>
                  </>
                )}
              </h1>

              <p className="text-xs sm:text-sm md:text-base text-[#525B6E] max-w-sm md:max-w-md leading-relaxed">
                {isAr
                  ? "سيروم بالأركان واللوز والسمسم وإكليل الجبل والخزامى وفيتامين E في عبوة 100 مل بـ 199 درهم."
                  : "Argan, amande, sésame, romarin, lavande et vitamine E en flacon 100 ml. Sans rinçage ou en bain d’huile de 30 min."}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2.5 w-full max-w-md pt-1">
                <a
                  href="#commander"
                  className="inline-flex items-center gap-2 rounded-full border border-[#131D33]/25 bg-white px-4 py-3 text-xs sm:text-sm font-bold text-[#131D33] shadow-2xs whitespace-nowrap"
                >
                  <span>{isAr ? "السعر :" : "Prix :"}</span>
                  <span>{formatMAD(UNIT_PRICE, lang)}</span>
                </a>

                <a
                  href="#commander"
                  className="btn-vinillia inline-flex flex-1 min-w-[180px] items-center justify-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap"
                >
                  <span>{isAr ? "اطلبي الآن" : "Commander maintenant"}</span>
                  <span className="w-5 h-5 rounded-full bg-[#E8DFC8] text-[#131D33] flex items-center justify-center">
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* DESKTOP HERO (>= lg) */}
          <div className="hidden lg:flex items-center relative rounded-[36px] overflow-hidden h-[500px] xl:h-[560px] bg-gradient-to-r from-[#FAF8F3] via-[#F3EFE3] to-[#EAE1CD] border border-[#E4D9BE] shadow-xl">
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
                src="/images/serum-formulation.webp"
                alt="KLERMA Sérum Capillaire Anti-Chute 100 ml"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="relative z-10 w-full max-w-[570px] px-8 xl:px-12 py-10">
              <div className="inline-flex items-center rounded-full bg-white border border-[#E4D9BE] px-3.5 py-1 text-[10px] font-bold tracking-[0.16em] uppercase text-[#131D33] mb-4 shadow-2xs">
                {isAr ? "KLERMA · 5 زيوت ثمينة · 100 مل" : "KLERMA · 5 HUILES PRÉCIEUSES · 100 ML"}
              </div>

              <h1 className="font-serif-luxury text-[42px] xl:text-[50px] leading-[1.08] tracking-tight text-[#131D33]">
                {isAr ? (
                  <>
                    سيروم العناية المركّز.
                    <br />
                    <span className="font-bold text-[#A87B22]">الأركان، إكليل الجبل وفيتامين E.</span>
                  </>
                ) : (
                  <>
                    Sérum Anti-Chute.
                    <br />
                    <span
                      className="italic font-semibold inline-block pb-1"
                      style={{
                        background:
                          "linear-gradient(180deg, #131D33 10%, #7C5A16 65%, #C9983A 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      Aux 5 huiles précieuses.
                    </span>
                  </>
                )}
              </h1>

              <p className="mt-4 text-sm xl:text-[15px] text-[#525B6E] leading-relaxed max-w-md">
                {isAr
                  ? "تركيبة ذهبية سعة 100 مل للاستعمال اليومي دون غسل أو كحمام زيت قبل الشامبو لمدة 30 دقيقة لمنح الشعر مرونة ولمعاناً."
                  : "Un élixir de 100 ml associant Argan, Amande, Sésame, Romarin, Lavande et Vitamine E pour nourrir la fibre sans l’alourdir."}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#commander"
                  className="inline-flex items-center gap-2 rounded-full border border-[#131D33]/25 bg-[#F3EFE3] hover:bg-[#E8DFC8] px-5 py-3.5 text-xs xl:text-sm font-bold text-[#131D33] transition-colors whitespace-nowrap"
                >
                  <span>{isAr ? "السعر الموحد :" : "Prix unique :"}</span>
                  <span className="text-sm xl:text-base">{formatMAD(UNIT_PRICE, lang)}</span>
                </a>

                <a
                  href="#commander"
                  className="btn-vinillia inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs xl:text-sm font-bold whitespace-nowrap"
                >
                  <span>{isAr ? "اطلبي الآن" : "Commander maintenant"}</span>
                  <span className="w-6 h-6 rounded-full bg-[#E8DFC8] text-[#131D33] flex items-center justify-center">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 02 — INTERACTIVE FORMULA SHOWCASE */}
        <section id="formule" className="py-10 sm:py-12 px-4 sm:px-6">
          <div className="mx-auto max-w-[1360px]">
            <div className="text-center max-w-2xl mx-auto mb-7">
              <span className="text-[#A87B22] text-[11px] font-bold uppercase tracking-[0.2em] block mb-1.5">
                {isAr ? "في قلب التركيبة" : "AU CŒUR DE LA FORMULE"}
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#131D33]">
                {isAr
                  ? "زيوت ثمينة وفيتامين E في 100 مل"
                  : "Cinq huiles précieuses & Vitamine E"}
              </h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-7 flex">
                <div className="w-full h-full grid sm:grid-cols-12 overflow-hidden rounded-[28px] border border-[#E4D9BE] bg-white shadow-float">
                  <div className="sm:col-span-5 relative aspect-[4/3] sm:aspect-auto sm:min-h-0 bg-[#F3EFE3] overflow-hidden">
                    <img
                      src={selectedItem.image}
                      alt={selectedItem.title[lang]}
                      className="sm:absolute sm:inset-0 h-full w-full object-cover object-center transition-all duration-500"
                    />
                    <span className="absolute top-3 start-3 z-10 rounded-full bg-white/92 px-2.5 py-0.5 text-[11px] font-bold text-[#131D33] shadow-xs">
                      {selectedItem.step}
                    </span>
                  </div>

                  <div className="sm:col-span-7 p-4 sm:p-5 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A87B22]">
                        {selectedItem.tag[lang]}
                      </span>
                      <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#141926] mt-1">
                        {selectedItem.title[lang]}
                      </h3>
                      <p className="mt-2.5 text-xs sm:text-sm font-semibold text-[#141926] leading-relaxed">
                        {selectedItem.subtitle[lang]}
                      </p>
                      <p className="mt-2 text-xs text-[#525B6E] leading-relaxed">
                        {selectedItem.detail[lang]}
                      </p>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-[#E4D9BE] flex items-center justify-between gap-3">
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
                          ? "border-[#131D33] ring-2 ring-[#131D33] shadow-md"
                          : "border-[#E4D9BE] hover:border-[#A87B22]"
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
                            ? "bg-[#131D33] text-white"
                            : "bg-white/90 text-[#141926]"
                        }`}
                      >
                        {item.step}
                      </span>

                      <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#131D33]/85 via-[#131D33]/25 to-transparent p-3 opacity-100 lg:opacity-0 transition-opacity duration-300 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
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
          <div className="rounded-[28px] sm:rounded-[36px] bg-[#F3EFE3]/80 border border-[#E4D9BE] py-8 sm:py-10 px-3.5 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[1360px]">
              <div className="text-center max-w-2xl mx-auto mb-7">
                <span className="text-[#A87B22] text-[11px] font-bold uppercase tracking-[0.2em] block mb-1.5">
                  {isAr ? "روتين KLERMA" : "LA ROUTINE KLERMA"}
                </span>
                <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#131D33] mb-2">
                  {isAr ? "طريقتان للاستعمال في 3 خطوات" : "Votre rituel en 3 étapes"}
                </h2>
                <p className="text-xs sm:text-sm text-[#525B6E]">
                  {isAr
                    ? "يُستعمل كسيروم يومي خفيف دون غسل أو كحمام زيت قبل الشامبو لمدة 30 دقيقة."
                    : "En sérum quotidien sans rinçage sur pointes, ou en bain d’huile de 30 minutes avant shampooing."}
                </p>
              </div>

              <div className="grid gap-5 grid-cols-1 md:grid-cols-3">
                {ROUTINE_STEPS.map((step) => (
                  <div
                    key={step.step}
                    className="group relative bg-white rounded-[26px] p-5 lg:p-6 border border-[#E4D9BE] shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1.5 overflow-hidden flex flex-col justify-between"
                  >
                    <div
                      className={`absolute -top-5 ${
                        isAr ? "-right-3" : "-left-3"
                      } text-[110px] font-black text-[#F3EFE3] z-0 select-none group-hover:scale-110 group-hover:text-[#E8DFC8] transition-transform duration-700 leading-none`}
                    >
                      {step.step}
                    </div>

                    <div className="relative z-10">
                      <div className="flex items-center gap-2.5 mb-3.5">
                        <span className="w-7 h-7 rounded-full bg-[#131D33] text-white flex items-center justify-center text-xs font-bold shadow-sm">
                          {step.step}
                        </span>
                        <span className="text-[#A87B22] text-[11px] font-bold uppercase tracking-widest">
                          {step.tag[lang]}
                        </span>
                      </div>

                      <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#141926] mb-1.5 group-hover:text-[#131D33] transition-colors">
                        {step.title[lang]}
                      </h3>
                      <p className="text-xs text-[#525B6E] leading-relaxed mb-4">
                        {step.desc[lang]}
                      </p>
                    </div>

                    <div className="relative z-10 w-full aspect-[16/10] bg-[#FAF8F3] rounded-xl overflow-hidden border border-[#E4D9BE] mt-auto">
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

        {/* 04 — PRECIOUS OILS & TRANSPARENCY */}
        <section id="resultats" className="py-12 sm:py-16 px-4 sm:px-6">
          <div className="mx-auto max-w-[1360px] grid gap-8 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4 sm:items-stretch">
              <div className="overflow-hidden rounded-[26px] border border-[#E4D9BE] bg-white shadow-sm aspect-[3/4] sm:aspect-auto sm:h-full sm:min-h-[500px]">
                <img
                  src="/images/serum-composition.jpg"
                  alt="KLERMA Sérum Anti-Chute 100 ml, noix d’argan, amandes et romarin"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="flex flex-col gap-3 h-full">
                <div className="overflow-hidden rounded-[24px] border border-[#E4D9BE] bg-white aspect-[4/3] sm:aspect-auto sm:flex-1 sm:min-h-[340px]">
                  <img
                    src="/images/serum-botanical.webp"
                    alt="Flacon et étui KLERMA Sérum Anti-Chute 100 ml"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="rounded-[24px] border border-[#E4D9BE] bg-[#131D33] p-5 text-[#FAF8F3] shrink-0">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E8DFC8] block mb-1.5">
                    {isAr ? "نصائح الاستعمال الآمن" : "CONSEILS D’UTILISATION"}
                  </span>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#E2E6EF]">
                    {isAr
                      ? "للاستعمال الخارجي فقط. تختلف النتائج حسب طبيعة الشعر وانتظام الاستعمال. اقرئي الإرشادات المطبوعة على العلبة."
                      : "Usage cosmétique externe uniquement. Les résultats varient selon la nature du cheveu et la régularité de votre routine."}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-center">
              <span className="text-[#A87B22] text-[11px] font-bold uppercase tracking-[0.2em] block mb-2">
                {isAr ? "الزيوت الخمسة والتركيبة" : "COMPOSITION & TRANSPARENCE"}
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#131D33] leading-[1.1]">
                {isAr
                  ? "زيوت مغربية وعطرية لعناية يومية لطيفة"
                  : "Un élixir doré pour accompagner la fibre"}
              </h2>
              <p className="mt-3 text-sm text-[#525B6E] leading-relaxed">
                {isAr
                  ? "تركيبة متوازنة من خمسة زيوت نباتية وفيتامين E تمنح شعرك نعومة وسهولة في التصفيف دون ترك أثر دهني."
                  : "Alliant huiles nourrissantes d’Argan, Amande douce et Sésame aux notes de Romarin et Lavande, pour des longueurs souples."}
              </p>

              <ul className="mt-5 space-y-3 border-y border-[#E4D9BE] py-4 text-sm text-[#141926]">
                {PRECIOUS_OILS.map((item) => (
                  <li key={item.title.fr} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#A87B22] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block text-xs sm:text-sm">
                        {item.title[lang]}
                      </span>
                      <span className="text-xs text-[#525B6E]">{item.desc[lang]}</span>
                    </div>
                  </li>
                ))}
              </ul>

              <details className="group mt-4 rounded-2xl border border-[#E4D9BE] bg-white px-5 py-3.5">
                <summary className="flex cursor-pointer items-center justify-between text-xs font-bold uppercase tracking-wider text-[#131D33]">
                  <span>
                    {isAr
                      ? "قائمة المكونات الكاملة (INCI)"
                      : "Liste complète des ingrédients (INCI)"}
                  </span>
                  <ChevronDown className="h-4 w-4 text-[#A87B22] transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="mt-2.5 text-xs leading-relaxed text-[#525B6E]">
                  {isAr
                    ? "تظهر قائمة المكونات الكاملة (INCI) على علبة سيروم KLERMA سعة 100 مل. يمكنك طلب صورة للقائمة عبر واتساب قبل الإرسال."
                    : "La liste intégrale INCI figure sur l’étui officiel KLERMA 100 ml. Vous pouvez aussi nous la demander sur WhatsApp avant expédition."}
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
              <span className="text-[#A87B22] text-[11px] font-bold uppercase tracking-[0.2em] block mb-1.5">
                {isAr ? "الأسئلة الشائعة" : "QUESTIONS FRÉQUENTES"}
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#131D33]">
                {isAr ? "كل ما تحتاجين معرفته" : "Tout savoir avant de commander"}
              </h2>
            </div>

            <div className="space-y-2.5">
              {FAQ_ITEMS.map((item) => (
                <details
                  key={item.q.fr}
                  className="group rounded-2xl border border-[#E4D9BE] bg-white px-5 py-3.5"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 text-start">
                    <span className="text-sm font-bold text-[#141926]">{item.q[lang]}</span>
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#A87B22] transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <p className="mt-2.5 pt-2.5 border-t border-[#E4D9BE] text-xs sm:text-sm text-[#525B6E] leading-relaxed">
                    {item.a[lang]}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* INFORMATIVE FOOTER */}
      <footer className="bg-[#0B1222] text-[#FAF8F3] pt-12 pb-24 sm:pb-10 px-4 sm:px-6">
        <div className="mx-auto max-w-[1360px]">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 border-b border-white/12 pb-10">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="font-serif-luxury flex h-8 w-8 items-center justify-center rounded-full bg-[#A87B22] text-base font-bold text-white">
                  K
                </span>
                <span className="font-serif-luxury text-xl font-bold tracking-wider text-white">
                  KLERMA
                </span>
              </div>
              <p className="text-xs text-[#C4CAD6] leading-relaxed">
                {isAr
                  ? "سيروم KLERMA ضد التساقط 100 مل بـ 5 زيوت ثمينة وفيتامين E للعناية اليومية أو كحمام زيت."
                  : "Sérum Capillaire Anti-Chute 100 ml aux 5 huiles précieuses et Vitamine E."}
              </p>
              <p className="mt-3 text-xs font-bold text-[#E8DFC8]">
                {isAr
                  ? `السعر الموحد: ${formatMAD(UNIT_PRICE, "ar")}`
                  : `Prix unique : ${formatMAD(UNIT_PRICE, "fr")} · 100 ml`}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#E8DFC8] mb-3.5">
                {isAr ? "روابط سريعة" : "Navigation rapide"}
              </h3>
              <ul className="space-y-2 text-xs text-[#D6DBE5]">
                <li>
                  <a href="#formule" className="hover:text-white transition-colors">
                    {isAr ? "تركيبة الزيوت الخمسة" : "La formule 5 huiles"}
                  </a>
                </li>
                <li>
                  <a href="#rituel" className="hover:text-white transition-colors">
                    {isAr ? "خطوات الاستعمال" : "Le rituel en 3 étapes"}
                  </a>
                </li>
                <li>
                  <a href="#resultats" className="hover:text-white transition-colors">
                    {isAr ? "الزيوت والشفافية" : "5 Huiles & INCI"}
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
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#E8DFC8] mb-3.5">
                {isAr ? "التوصيل والأداء بالمغرب" : "Livraison & Paiement"}
              </h3>
              <ul className="space-y-2.5 text-xs text-[#C4CAD6] leading-relaxed">
                <li className="flex items-start gap-2">
                  <Truck className="h-4 w-4 text-[#E8DFC8] shrink-0 mt-0.5" />
                  <span>
                    {isAr
                      ? "توصيل لجميع المدن المغربية خلال 24 إلى 48 ساعة عمل."
                      : "Expédition vers toutes les villes du Maroc sous 24 à 48 h ouvrables."}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#E8DFC8] shrink-0 mt-0.5" />
                  <span>
                    {isAr
                      ? "الدفع نقداً عند الاستلام بعد تأكيد المجموع الإجمالي."
                      : "Paiement uniquement en espèces à la réception, après confirmation du total."}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <PackageCheck className="h-4 w-4 text-[#E8DFC8] shrink-0 mt-0.5" />
                  <span>
                    {isAr
                      ? "قائمة المكونات INCI مطبوعة على العبوة الرسمية."
                      : "Liste complète INCI imprimée sur l’étui officiel KLERMA 100 ml."}
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#E8DFC8] mb-3.5">
                {isAr ? "تواصل مباشر" : "Service Client"}
              </h3>
              <p className="text-xs text-[#C4CAD6] leading-relaxed mb-4">
                {isAr
                  ? "هل لديك سؤال حول السيروم أو التوصيل؟ فريقنا يجيبك مباشرة عبر واتساب."
                  : "Une question sur le sérum ou votre livraison ? Notre équipe vous répond sur WhatsApp."}
              </p>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#E8DFC8]/40 bg-[#131D33] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#A87B22] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#E8DFC8]" />
                <span>
                  <bdi>{SELLER_DISPLAY}</bdi>
                </span>
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#8E96A8]">
            <span>
              © {new Date().getFullYear()} KLERMA Sérum Anti-Chute ·{" "}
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
          className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E4D9BE] bg-[#FAF8F3]/95 px-4 py-3 backdrop-blur-lg md:hidden"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="leading-tight">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#A87B22]">
                KLERMA · 100 ml
              </span>
              <span className="font-serif-luxury text-lg font-bold text-[#131D33]">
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
