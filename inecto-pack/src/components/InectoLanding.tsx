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
  ITEM_PRICE,
  Language,
  PACK_PRICE,
  ROUTINE_STEPS,
  SELLER_DISPLAY,
  SELLER_NUMBER,
  SHOWCASE_ITEMS,
  SkuId,
} from "@/lib/inecto-data";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { OrderAtelier } from "./OrderAtelier";

export function InectoLanding() {
  const [lang, setLang] = useState<Language>("fr");
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [selectedId, setSelectedId] = useState<string>(SHOWCASE_ITEMS[0].id);
  const [skuId, setSkuId] = useState<SkuId>("pack");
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
      ? "INECTO Golden Keratin — المجموعة 399 درهم / المنتج 149 درهم"
      : "INECTO Golden Keratin & Top Protein — Pack 399 DH / Unité 149 DH";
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
      ? "السلام عليكم، أرغب في الاستفسار عن INECTO Golden Keratin (المجموعة 399 درهم / المنتج 149 درهم)."
      : "Bonjour, je souhaite des informations sur INECTO Golden Keratin (Pack 399 DH / Produit 149 DH)."
  )}`;

  const tickerItems = [
    {
      Icon: PackageCheck,
      text: isAr
        ? "المجموعة الكاملة 399 درهم · أو منتج فردي بـ 149 درهم"
        : "Pack complet 399 DH · Ou soin individuel à 149 DH",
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
      className="min-h-screen flex flex-col bg-[#FCF9F4] text-[#241D15]"
      dir={isAr ? "rtl" : "ltr"}
    >
      {/* Top Continuous Looping Ticker Bar */}
      <div className="relative z-40 overflow-hidden bg-[#5A3F14] text-[#FCF9F4] py-2.5 border-b border-[#9E7022]/30">
        <div className="animate-top-marquee items-center">
          {[0, 1, 2, 3].map((copyIdx) => (
            <div key={copyIdx} className="flex items-center shrink-0">
              {tickerItems.map(({ Icon, text }, idx) => (
                <div
                  key={`${copyIdx}-${idx}`}
                  className="inline-flex items-center gap-2 px-6 text-[11px] font-semibold tracking-wider uppercase whitespace-nowrap"
                >
                  <Icon className="h-3.5 w-3.5 text-[#F3E4C6] shrink-0" />
                  <span>{text}</span>
                  <span className="ms-6 text-[#D8B46D]">•</span>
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
            ? "glass-panel border-b border-[#EADCC0] shadow-sm"
            : "bg-[#FCF9F4]/80 backdrop-blur-md border-b border-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-4">
          <a href="#hero" className="flex items-center gap-3 shrink-0">
            <span className="font-serif-luxury flex h-9 w-9 items-center justify-center rounded-full bg-[#5A3F14] text-lg font-semibold text-white">
              I
            </span>
            <div className="leading-tight">
              <span className="block text-sm font-bold tracking-[0.2em] uppercase text-[#241D15]">
                INECTO
              </span>
              <span className="block text-[10px] font-semibold tracking-[0.14em] uppercase text-[#9E7022]">
                {isAr ? "الكيراتين الذهبي" : "Golden Keratin"}
              </span>
            </div>
          </a>

          <nav
            aria-label={isAr ? "القائمة الرئيسية" : "Navigation principale"}
            className="hidden md:flex items-center gap-4 lg:gap-8 text-xs lg:text-sm font-semibold text-[#6E6254] whitespace-nowrap"
          >
            <a href="#formule" className="hover:text-[#5A3F14] transition-colors">
              {isAr ? "المنتجات" : "La gamme"}
            </a>
            <a href="#rituel" className="hover:text-[#5A3F14] transition-colors">
              {isAr ? "الروتين" : "Le rituel"}
            </a>
            <a href="#resultats" className="hover:text-[#5A3F14] transition-colors">
              {isAr ? "النتائج" : "Avant / Après"}
            </a>
            <a href="#faq" className="hover:text-[#5A3F14] transition-colors">
              {isAr ? "الأسئلة" : "FAQ"}
            </a>
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3.5">
            <div className="flex items-center rounded-full bg-white/90 p-1 border border-[#EADCC0]">
              <button
                type="button"
                onClick={() => switchLanguage("fr")}
                aria-pressed={!isAr}
                className={`px-2.5 sm:px-3 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  !isAr ? "bg-[#5A3F14] text-white" : "text-[#6E6254] hover:text-[#241D15]"
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => switchLanguage("ar")}
                aria-pressed={isAr}
                className={`px-2.5 sm:px-3 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  isAr ? "bg-[#5A3F14] text-white" : "text-[#6E6254] hover:text-[#241D15]"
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
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#EADCC0] bg-white text-[#5A3F14] md:hidden cursor-pointer"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-[#EADCC0] bg-[#FCF9F4] px-5 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-semibold">
              <a
                href="#formule"
                onClick={() => setMenuOpen(false)}
                className="border-b border-[#EADCC0] pb-2.5 text-[#241D15]"
              >
                {isAr ? "المنتجات" : "La gamme"}
              </a>
              <a
                href="#rituel"
                onClick={() => setMenuOpen(false)}
                className="border-b border-[#EADCC0] pb-2.5 text-[#241D15]"
              >
                {isAr ? "الروتين" : "Le rituel"}
              </a>
              <a
                href="#resultats"
                onClick={() => setMenuOpen(false)}
                className="border-b border-[#EADCC0] pb-2.5 text-[#241D15]"
              >
                {isAr ? "النتائج" : "Avant / Après"}
              </a>
              <a
                href="#commander"
                onClick={() => setMenuOpen(false)}
                className="btn-vinillia mt-1 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold"
              >
                <span>
                  {isAr ? "اطلبي الآن" : "Commander"} · {formatMAD(PACK_PRICE, lang)}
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
          <div className="lg:hidden rounded-[26px] md:rounded-[32px] bg-[#FAF3E3]/80 border border-[#EADCC0] p-3 sm:p-5 md:p-6 shadow-lg flex flex-col gap-4 md:gap-5">
            <div className="relative w-full aspect-[3/2] rounded-[18px] md:rounded-[24px] overflow-hidden border border-[#EADCC0] bg-[#F5ECD7] flex items-center justify-center">
              <img
                src="/images/hero-desktop.webp"
                alt="Pack INECTO Golden Keratin & Top Protein"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="flex flex-col items-center text-center px-2 pb-1 space-y-2.5 md:space-y-3">
              <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-[#5A3F14] border border-[#EADCC0]">
                {isAr ? "INECTO GOLDEN KERATIN · 3 منتجات" : "INECTO PROFESSIONAL · 3 SOINS"}
              </span>

              <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl leading-[1.1] text-[#5A3F14]">
                {isAr ? (
                  <>
                    روتين الكيراتين الذهبي،
                    <br />
                    <span className="font-bold text-[#9E7022]">مجموعة كاملة أو منتج واحد.</span>
                  </>
                ) : (
                  <>
                    Golden Keratin &amp; Protéine.
                    <br />
                    <span className="italic font-semibold text-[#9E7022]">
                      Le rituel en trois temps.
                    </span>
                  </>
                )}
              </h1>

              <p className="text-xs sm:text-sm md:text-base text-[#6E6254] max-w-sm md:max-w-md leading-relaxed">
                {isAr
                  ? "شامبو 850 مل، ماسك 1000 مل وسيروم 100 مل. اختاري المجموعة بـ 399 درهم أو أي منتج بـ 149 درهم."
                  : "Shampooing 850 ml, Masque 1000 ml et Sérum 100 ml. Le pack complet à 399 DH ou chaque soin à 149 DH."}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2.5 w-full max-w-md pt-1">
                <a
                  href="#commander"
                  onClick={() => setSkuId("pack")}
                  className="inline-flex items-center gap-2 rounded-full border border-[#9E7022]/40 bg-[#FAF3E3] px-4 py-3 text-xs sm:text-sm font-bold text-[#5A3F14] whitespace-nowrap"
                >
                  <span>{isAr ? "المجموعة :" : "Pack :"} {formatMAD(PACK_PRICE, lang)}</span>
                  <span className="opacity-50">|</span>
                  <span>{isAr ? "للوحدة :" : "Unité :"} {formatMAD(ITEM_PRICE, lang)}</span>
                </a>

                <a
                  href="#commander"
                  className="btn-vinillia inline-flex flex-1 min-w-[180px] items-center justify-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap"
                >
                  <span>{isAr ? "اطلبي الآن" : "Commander maintenant"}</span>
                  <span className="w-5 h-5 rounded-full bg-[#F3E4C6] text-[#5A3F14] flex items-center justify-center">
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* DESKTOP HERO (>= lg) */}
          <div className="hidden lg:flex items-center relative rounded-[36px] overflow-hidden h-[500px] xl:h-[560px] bg-gradient-to-r from-[#FCF9F4] via-[#FAF2E4] to-[#F2E3C8] border border-[#EADCC0] shadow-xl">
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
                src="/images/hero-desktop.webp"
                alt="Pack INECTO Golden Keratin & Top Protein"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="relative z-10 w-full max-w-[570px] px-8 xl:px-12 py-10">
              <div className="inline-flex items-center rounded-full bg-white border border-[#EADCC0] px-3.5 py-1 text-[10px] font-bold tracking-[0.16em] uppercase text-[#5A3F14] mb-4 shadow-2xs">
                {isAr ? "INECTO · مجموعة الكيراتين الذهبي" : "INECTO PROFESSIONAL · GOLDEN KERATIN"}
              </div>

              <h1 className="font-serif-luxury text-[42px] xl:text-[50px] leading-[1.08] tracking-tight text-[#5A3F14]">
                {isAr ? (
                  <>
                    الكيراتين الذهبي.
                    <br />
                    <span className="font-bold text-[#9E7022]">روتين متكامل أو منتج واحد.</span>
                  </>
                ) : (
                  <>
                    Golden Keratin &amp; Protéine.
                    <br />
                    <span
                      className="italic font-semibold inline-block pb-1"
                      style={{
                        background:
                          "linear-gradient(180deg, #5A3F14 10%, #9E7022 65%, #C6933A 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      Le rituel en trois temps.
                    </span>
                  </>
                )}
              </h1>

              <p className="mt-4 text-sm xl:text-[15px] text-[#6E6254] leading-relaxed max-w-md">
                {isAr
                  ? "شامبو 850 مل، ماسك 1000 مل وسيروم 100 مل. اطلبي المجموعة الكاملة بـ 399 درهم أو أي منتج على حدة بـ 149 درهم."
                  : "Shampooing 850 ml, Masque 1000 ml et Sérum 100 ml. Choisissez le pack complet à 399 DH ou chaque produit séparément à 149 DH."}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#commander"
                  onClick={() => setSkuId("pack")}
                  className="inline-flex items-center gap-2 rounded-full border border-[#5A3F14]/25 bg-[#FAF3E3] hover:bg-[#F3E4C6] px-5 py-3.5 text-xs xl:text-sm font-bold text-[#5A3F14] transition-colors whitespace-nowrap"
                >
                  <span>{isAr ? "المجموعة :" : "Pack :"} {formatMAD(PACK_PRICE, lang)}</span>
                  <span className="opacity-45">/</span>
                  <span>{isAr ? "للوحدة :" : "Unité :"} {formatMAD(ITEM_PRICE, lang)}</span>
                </a>

                <a
                  href="#commander"
                  className="btn-vinillia inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs xl:text-sm font-bold whitespace-nowrap"
                >
                  <span>{isAr ? "اطلبي الآن" : "Commander maintenant"}</span>
                  <span className="w-6 h-6 rounded-full bg-[#F3E4C6] text-[#5A3F14] flex items-center justify-center">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 02 — INTERACTIVE PRODUCT SHOWCASE */}
        <section id="formule" className="py-10 sm:py-12 px-4 sm:px-6">
          <div className="mx-auto max-w-[1360px]">
            <div className="text-center max-w-2xl mx-auto mb-7">
              <span className="text-[#9E7022] text-[11px] font-bold uppercase tracking-[0.2em] block mb-1.5">
                {isAr ? "تشكيلة INECTO" : "LA GAMME GOLDEN KERATIN"}
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#5A3F14]">
                {isAr
                  ? "ثلاث خطوات في باقة واحدة أو بالقطعة"
                  : "Trois soins essentiels, ensemble ou à l’unité"}
              </h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-7 flex">
                <div className="w-full h-full grid sm:grid-cols-12 overflow-hidden rounded-[28px] border border-[#EADCC0] bg-white shadow-float">
                  <div
                    className={`sm:col-span-5 relative aspect-[4/3] sm:aspect-auto sm:min-h-0 overflow-hidden ${
                      selectedItem.id === "texture" ? "bg-[#FAF3E3]" : "bg-white"
                    }`}
                  >
                    <img
                      src={selectedItem.image}
                      alt={selectedItem.title[lang]}
                      className={`transition-all duration-500 ${
                        selectedItem.id === "texture"
                          ? "sm:absolute sm:inset-0 h-full w-full object-cover object-center"
                          : "sm:absolute sm:inset-0 h-full w-auto mx-auto object-contain"
                      }`}
                    />
                    <span className="absolute top-3 start-3 z-10 rounded-full bg-white/92 px-2.5 py-0.5 text-[11px] font-bold text-[#5A3F14] shadow-xs">
                      {selectedItem.step}
                    </span>
                  </div>

                  <div className="sm:col-span-7 p-4 sm:p-5 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9E7022]">
                        {selectedItem.tag[lang]}
                      </span>
                      <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#241D15] mt-1">
                        {selectedItem.title[lang]}
                      </h3>
                      <p className="mt-2.5 text-xs sm:text-sm font-semibold text-[#241D15] leading-relaxed">
                        {selectedItem.subtitle[lang]}
                      </p>
                      <p className="mt-2 text-xs text-[#6E6254] leading-relaxed">
                        {selectedItem.detail[lang]}
                      </p>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-[#EADCC0] flex items-center justify-between gap-3">
                      <a
                        href="#commander"
                        onClick={() => {
                          if (selectedItem.id === "shampoo" || selectedItem.id === "mask" || selectedItem.id === "serum") {
                            setSkuId(selectedItem.id);
                          } else {
                            setSkuId("pack");
                          }
                        }}
                        className="btn-vinillia inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold"
                      >
                        <span>
                          {selectedItem.id === "texture"
                            ? `${isAr ? "اختاري الباقة" : "Choisir le pack"} · ${formatMAD(PACK_PRICE, lang)}`
                            : `${isAr ? "اطلبي هذا المنتج" : "Commander"} · ${formatMAD(ITEM_PRICE, lang)}`}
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
                        item.id === "texture" ? "bg-[#FAF3E3]" : "bg-white flex items-center justify-center"
                      } ${
                        active
                          ? "border-[#5A3F14] ring-2 ring-[#5A3F14] shadow-md"
                          : "border-[#EADCC0] hover:border-[#9E7022]"
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.title[lang]}
                        className={`transition-transform duration-500 group-hover:scale-105 ${
                          item.id === "texture"
                            ? "h-full w-full object-cover object-center"
                            : "h-full w-auto mx-auto object-contain"
                        }`}
                      />

                      <span
                        className={`absolute top-2.5 start-2.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold transition-colors ${
                          active
                            ? "bg-[#5A3F14] text-white"
                            : "bg-white/90 text-[#241D15]"
                        }`}
                      >
                        {item.step}
                      </span>

                      <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#38260B]/85 via-[#38260B]/25 to-transparent p-3 opacity-100 lg:opacity-0 transition-opacity duration-300 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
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
          <div className="rounded-[28px] sm:rounded-[36px] bg-[#FAF3E3]/75 border border-[#EADCC0] py-8 sm:py-10 px-3.5 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[1360px]">
              <div className="text-center max-w-2xl mx-auto mb-7">
                <span className="text-[#9E7022] text-[11px] font-bold uppercase tracking-[0.2em] block mb-1.5">
                  {isAr ? "روتين INECTO" : "LA ROUTINE INECTO"}
                </span>
                <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#5A3F14] mb-2">
                  {isAr ? "روتينك المتكامل في 3 خطوات" : "Votre rituel en 3 étapes"}
                </h2>
                <p className="text-xs sm:text-sm text-[#6E6254]">
                  {isAr
                    ? "من التنظيف بالشامبو إلى اللمسة النهائية بالسيروم الذهبي."
                    : "Du nettoyage doux au sérum de finition, en suivant les indications de chaque soin."}
                </p>
              </div>

              <div className="grid gap-5 grid-cols-1 md:grid-cols-3">
                {ROUTINE_STEPS.map((step) => (
                  <div
                    key={step.step}
                    className="group relative bg-white rounded-[26px] p-5 lg:p-6 border border-[#EADCC0] shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1.5 overflow-hidden flex flex-col justify-between"
                  >
                    <div
                      className={`absolute -top-5 ${
                        isAr ? "-right-3" : "-left-3"
                      } text-[110px] font-black text-[#FAF3E3] z-0 select-none group-hover:scale-110 group-hover:text-[#F3E4C6] transition-transform duration-700 leading-none`}
                    >
                      {step.step}
                    </div>

                    <div className="relative z-10">
                      <div className="flex items-center gap-2.5 mb-3.5">
                        <span className="w-7 h-7 rounded-full bg-[#5A3F14] text-white flex items-center justify-center text-xs font-bold shadow-sm">
                          {step.step}
                        </span>
                        <span className="text-[#9E7022] text-[11px] font-bold uppercase tracking-widest">
                          {step.tag[lang]}
                        </span>
                      </div>

                      <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#241D15] mb-1.5 group-hover:text-[#5A3F14] transition-colors">
                        {step.title[lang]}
                      </h3>
                      <p className="text-xs text-[#6E6254] leading-relaxed mb-4">
                        {step.desc[lang]}
                      </p>
                    </div>

                    <div className="relative z-10 w-full aspect-[16/10] bg-[#FCF9F4] rounded-xl overflow-hidden border border-[#EADCC0] mt-auto">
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
              <span className="text-[#9E7022] text-[11px] font-bold uppercase tracking-[0.2em] block mb-2">
                {isAr ? "مقارنة بصرية" : "INSPIRATION DE FINITION"}
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#5A3F14] leading-[1.1]">
                {isAr
                  ? "عناية متكاملة لنعومة ولمعان شعرك"
                  : "Douceur, brillance et souplesse au quotidien"}
              </h2>
              <p className="mt-3 text-sm text-[#6E6254] leading-relaxed">
                {isAr
                  ? "حرّكي المؤشر للمقارنة بين الشعر الجاف وإلهام النتيجة النهائية مع روتين INECTO."
                  : "Glissez le curseur pour comparer l’aspect d’une fibre sèche avec l’inspiration d’une chevelure soignée par la routine INECTO."}
              </p>

              <ul className="mt-5 space-y-2.5 border-y border-[#EADCC0] py-4 text-sm font-medium text-[#241D15]">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#9E7022] shrink-0" />
                  <span>{isAr ? "تنظيف لطيف دون جفاف" : "Nettoyage doux avec le Shampooing 850 ml"}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#9E7022] shrink-0" />
                  <span>{isAr ? "تغذية عميقة بالماسك" : "Nutrition intense grâce au Masque 1000 ml"}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#9E7022] shrink-0" />
                  <span>{isAr ? "لمعان فوري مع السيروم" : "Finition brillante avec le Sérum 100 ml"}</span>
                </li>
              </ul>

              <details className="group mt-4 rounded-2xl border border-[#EADCC0] bg-white px-5 py-3.5">
                <summary className="flex cursor-pointer items-center justify-between text-xs font-bold uppercase tracking-wider text-[#5A3F14]">
                  <span>
                    {isAr
                      ? "قائمة المكونات الكاملة (INCI)"
                      : "Liste complète des ingrédients (INCI)"}
                  </span>
                  <ChevronDown className="h-4 w-4 text-[#9E7022] transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="mt-2.5 text-xs leading-relaxed text-[#6E6254]">
                  {isAr
                    ? "تظهر قائمة المكونات الكاملة على عبوة كل منتج من منتجات INECTO. يمكنك طلبها عبر واتساب قبل الإرسال."
                    : "La liste intégrale INCI figure sur chaque flacon et étui INECTO reçu. Vous pouvez aussi la demander sur WhatsApp avant expédition."}
                </p>
              </details>

              <p className="mt-3 text-[11px] text-[#8D7F6E]">
                {isAr
                  ? "صور توضيحية للإلهام فقط؛ تختلف النتائج الفعلية حسب طبيعة الشعر وطريقة التطبيق."
                  : "Visuels d’inspiration générés à titre illustratif ; les résultats varient selon la nature du cheveu."}
              </p>
            </div>
          </div>
        </section>

        {/* 05 — EXPRESS CHECKOUT */}
        <OrderAtelier
          lang={lang}
          skuId={skuId}
          onSkuChange={setSkuId}
          formRef={orderFormRef}
        />

        {/* 06 — COMPACT FAQ */}
        <section id="faq" className="py-10 sm:py-14 px-4 sm:px-6">
          <div className="mx-auto max-w-4xl">
            <div className="text-center mb-7">
              <span className="text-[#9E7022] text-[11px] font-bold uppercase tracking-[0.2em] block mb-1.5">
                {isAr ? "الأسئلة الشائعة" : "QUESTIONS FRÉQUENTES"}
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#5A3F14]">
                {isAr ? "كل ما تحتاجين معرفته" : "Tout savoir avant de commander"}
              </h2>
            </div>

            <div className="space-y-2.5">
              {FAQ_ITEMS.map((item) => (
                <details
                  key={item.q.fr}
                  className="group rounded-2xl border border-[#EADCC0] bg-white px-5 py-3.5"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 text-start">
                    <span className="text-sm font-bold text-[#241D15]">{item.q[lang]}</span>
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#9E7022] transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <p className="mt-2.5 pt-2.5 border-t border-[#EADCC0] text-xs sm:text-sm text-[#6E6254] leading-relaxed">
                    {item.a[lang]}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* INFORMATIVE FOOTER */}
      <footer className="bg-[#241D15] text-[#FCF9F4] pt-12 pb-24 sm:pb-10 px-4 sm:px-6">
        <div className="mx-auto max-w-[1360px]">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 border-b border-white/12 pb-10">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="font-serif-luxury flex h-8 w-8 items-center justify-center rounded-full bg-[#9E7022] text-base font-bold text-white">
                  I
                </span>
                <span className="font-serif-luxury text-xl font-bold tracking-wider text-white">
                  INECTO
                </span>
              </div>
              <p className="text-xs text-[#CCC0B0] leading-relaxed">
                {isAr
                  ? "مجموعة Golden Keratin & Top Protein للعناية بالشعر: شامبو 850 مل، ماسك 1000 مل وسيروم 100 مل."
                  : "Gamme Golden Keratin & Top Protein : Shampooing 850 ml, Masque 1000 ml et Sérum 100 ml."}
              </p>
              <p className="mt-3 text-xs font-bold text-[#F3E4C6]">
                {isAr
                  ? `المجموعة: ${formatMAD(PACK_PRICE, "ar")} · للوحدة: ${formatMAD(ITEM_PRICE, "ar")}`
                  : `Pack : ${formatMAD(PACK_PRICE, "fr")} · Unité : ${formatMAD(ITEM_PRICE, "fr")}`}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#F3E4C6] mb-3.5">
                {isAr ? "روابط سريعة" : "Navigation rapide"}
              </h3>
              <ul className="space-y-2 text-xs text-[#DFD5C7]">
                <li>
                  <a href="#formule" className="hover:text-white transition-colors">
                    {isAr ? "تشكيلة المنتجات" : "La gamme INECTO"}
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

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#F3E4C6] mb-3.5">
                {isAr ? "التوصيل والأداء بالمغرب" : "Livraison & Paiement"}
              </h3>
              <ul className="space-y-2.5 text-xs text-[#CCC0B0] leading-relaxed">
                <li className="flex items-start gap-2">
                  <Truck className="h-4 w-4 text-[#F3E4C6] shrink-0 mt-0.5" />
                  <span>
                    {isAr
                      ? "توصيل لجميع المدن المغربية خلال 24 إلى 48 ساعة عمل."
                      : "Expédition vers toutes les villes du Maroc sous 24 à 48 h ouvrables."}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#F3E4C6] shrink-0 mt-0.5" />
                  <span>
                    {isAr
                      ? "الدفع نقداً عند الاستلام بعد تأكيد المجموع الإجمالي."
                      : "Paiement uniquement en espèces à la réception, après confirmation du total."}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <PackageCheck className="h-4 w-4 text-[#F3E4C6] shrink-0 mt-0.5" />
                  <span>
                    {isAr
                      ? "قائمة المكونات INCI متوفرة على العبوة الرسمية."
                      : "Liste complète INCI imprimée sur chaque emballage officiel."}
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#F3E4C6] mb-3.5">
                {isAr ? "تواصل مباشر" : "Service Client"}
              </h3>
              <p className="text-xs text-[#CCC0B0] leading-relaxed mb-4">
                {isAr
                  ? "هل لديك سؤال حول الباقة أو اختيار منتج واحد؟ فريقنا يجيبك مباشرة."
                  : "Une question sur le pack complet ou les produits à l’unité ? Écrivez-nous."}
              </p>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#F3E4C6]/40 bg-[#5A3F14] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#9E7022] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#F3E4C6]" />
                <span>
                  <bdi>{SELLER_DISPLAY}</bdi>
                </span>
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#9E9180]">
            <span>
              © {new Date().getFullYear()} INECTO Golden Keratin ·{" "}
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
          className="fixed inset-x-0 bottom-0 z-40 border-t border-[#EADCC0] bg-[#FCF9F4]/95 px-4 py-3 backdrop-blur-lg md:hidden"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="leading-tight">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#9E7022]">
                INECTO · Pack / Unité
              </span>
              <span className="font-serif-luxury text-lg font-bold text-[#5A3F14]">
                {formatMAD(PACK_PRICE, lang)} / {formatMAD(ITEM_PRICE, lang)}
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
