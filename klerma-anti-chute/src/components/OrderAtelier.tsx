"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Truck,
  User,
} from "lucide-react";
import {
  buildWhatsAppOrderMessage,
  CustomerErrors,
  CustomerForm,
  formatMAD,
  isOtherCity,
  Language,
  normalizeMoroccanPhone,
  SELLER_NUMBER,
  SERUM_PACKS,
  UNIT_PRICE,
  validateCustomer,
} from "@/lib/serum-data";
import { CitySelect } from "./CitySelect";

interface OrderAtelierProps {
  lang: Language;
  formRef?: React.RefObject<HTMLDivElement | null>;
}

export function OrderAtelier({ lang, formRef }: OrderAtelierProps) {
  const isAr = lang === "ar";
  const [quantity, setQuantity] = useState<1 | 2 | 3>(1);
  const [customer, setCustomer] = useState<CustomerForm>({
    fullName: "",
    phone: "",
    city: "",
    customCity: "",
    address: "",
    notes: "",
  });
  const [errors, setErrors] = useState<CustomerErrors>({});

  const selectedPack = SERUM_PACKS.find((p) => p.qty === quantity) ?? SERUM_PACKS[0];
  const phoneValid = Boolean(normalizeMoroccanPhone(customer.phone));
  const showCustomCity = isOtherCity(customer.city);

  const updateField = <K extends keyof CustomerForm>(key: K, value: CustomerForm[K]) => {
    setCustomer((prev) => ({
      ...prev,
      [key]: value,
      ...(key === "city" && !isOtherCity(String(value)) ? { customCity: "" } : {}),
    }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (key === "city" && errors.customCity) {
      setErrors((prev) => ({ ...prev, customCity: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCustomer(customer, lang);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    const message = buildWhatsAppOrderMessage({ lang, quantity, customer });
    const url = `https://wa.me/${SELLER_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="commander" className="px-2 sm:px-4 py-6 sm:py-8">
      <div className="relative rounded-[28px] sm:rounded-[36px] bg-gradient-to-br from-[#F3EFE3] via-[#EAE2CE] to-[#FAF8F3] border border-[#E4D9BE] px-3.5 py-7 sm:px-6 lg:px-8 lg:py-9 shadow-float">
        <div className="mx-auto max-w-[1360px]">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#E4D9BE] pb-4">
            <div>
              <span className="text-[#A87B22] text-[11px] font-bold uppercase tracking-[0.18em] block">
                {isAr ? "طلب سريع ومباشر" : "COMMANDE EXPRESS"}
              </span>
              <h2 className="font-serif-luxury text-2xl sm:text-4xl font-semibold text-[#131D33] leading-tight mt-0.5">
                {isAr ? "استلمي طلبك حتى باب المنزل" : "Recevez votre sérum à domicile"}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#525B6E] max-w-md">
              {isAr
                ? "املي استمارة التوصيل وأرسلي الطلب عبر واتساب — الدفع عند الاستلام."
                : "Complétez vos coordonnées pour confirmer votre expédition sur WhatsApp."}
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-5 flex flex-col gap-5">
              <div className="flex items-center gap-4 sm:gap-5 px-1">
                <div className="flex h-32 w-24 shrink-0 items-center justify-center">
                  <img
                    src="/images/klerma-serum.webp"
                    alt="KLERMA Sérum Capillaire Anti-Chute 100 ml"
                    className="h-full w-auto object-contain drop-shadow-[0_14px_22px_rgba(19,29,51,0.18)]"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A87B22]">
                    KLERMA · 100 ML
                  </span>
                  <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#141926] leading-tight mt-0.5">
                    {isAr ? "سيروم KLERMA ضد التساقط" : "Sérum Capillaire Anti-Chute"}
                  </h3>
                  <p className="text-xs text-[#525B6E] mt-0.5">
                    {isAr
                      ? "5 زيوت ثمينة وفيتامين E"
                      : "5 Huiles Précieuses & Vitamine E"}
                  </p>
                  <p className="font-serif-luxury text-2xl font-bold text-[#131D33] mt-1.5">
                    {formatMAD(UNIT_PRICE, lang)}{" "}
                    <span className="text-xs font-sans font-normal text-[#525B6E]">
                      / {isAr ? "للوحدة" : "par flacon"}
                    </span>
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#131D33] px-1">
                  {isAr ? "1. اختاري الكمية" : "1. Choisissez votre pack"}
                </p>
                {SERUM_PACKS.map((pack) => {
                  const active = quantity === pack.qty;
                  return (
                    <button
                      key={pack.qty}
                      type="button"
                      onClick={() => setQuantity(pack.qty)}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-2.5 text-start transition-all cursor-pointer ${
                        active
                          ? "border-[#131D33] bg-white shadow-sm ring-1 ring-[#131D33]"
                          : "border-[#E4D9BE] bg-white/60 hover:bg-white hover:border-[#A87B22]"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                            active
                              ? "border-[#131D33] bg-[#131D33] text-white"
                              : "border-[#BFC6D4] bg-white"
                          }`}
                        >
                          {active && <Check className="h-2.5 w-2.5 stroke-[2.5]" />}
                        </span>
                        <div className="min-w-0">
                          <span className="block text-xs sm:text-sm font-bold text-[#141926] leading-snug">
                            {pack.name[lang]}
                          </span>
                          <span className="block text-[11px] text-[#525B6E]">
                            {pack.sub[lang]}
                          </span>
                        </div>
                      </div>
                      <span className="ms-2 shrink-0 font-serif-luxury text-lg font-bold text-[#131D33]">
                        {formatMAD(pack.total, lang)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 px-1 pt-1 text-[11px] font-semibold text-[#131D33]">
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="h-3.5 w-3.5 text-[#A87B22]" />
                  <span>{isAr ? "توصيل 24-48 ساعة" : "Livraison 24–48 h Maroc"}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#A87B22]" />
                  <span>{isAr ? "الدفع عند الاستلام" : "Paiement à la réception"}</span>
                </span>
              </div>
            </div>

            <div ref={formRef} className="min-w-0 lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="min-w-0 rounded-[24px] border border-[#E4D9BE] bg-white p-4 sm:p-6 shadow-sm"
              >
                <div className="mb-4 border-b border-[#E4D9BE] pb-3">
                  <h3 className="font-serif-luxury text-xl font-bold text-[#131D33]">
                    {isAr ? "2. بيانات التوصيل" : "2. Vos coordonnées"}
                  </h3>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#141926]"
                    >
                      <User className="h-3.5 w-3.5 text-[#525B6E]" />
                      <span>{isAr ? "الاسم الكامل *" : "Nom complet *"}</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={customer.fullName}
                      onChange={(e) => updateField("fullName", e.target.value)}
                      placeholder={isAr ? "مثال: نادية العلوي" : "Ex : Nadia Alaoui"}
                      className={`w-full rounded-xl border bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#141926] placeholder:text-[#808899] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#A87B22]/35 ${
                        errors.fullName ? "border-red-400" : "border-[#E4D9BE]"
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-[11px] font-medium text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between">
                      <label
                        htmlFor="phone"
                        className="flex items-center gap-1.5 text-xs font-bold text-[#141926]"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#525B6E]" />
                        <span>{isAr ? "الهاتف (واتساب) *" : "Téléphone (WhatsApp) *"}</span>
                      </label>
                      {phoneValid && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#131D33]">
                          <CheckCircle2 className="h-3 w-3 text-[#A87B22]" />
                          <span>{isAr ? "صحيح" : "Valide"}</span>
                        </span>
                      )}
                    </div>
                    <input
                      id="phone"
                      type="tel"
                      dir="ltr"
                      value={customer.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      placeholder="06 12 34 56 78"
                      className={`w-full rounded-xl border bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#141926] placeholder:text-[#808899] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#A87B22]/35 ${
                        isAr ? "text-right" : "text-left"
                      } ${errors.phone ? "border-red-400" : "border-[#E4D9BE]"}`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-[11px] font-medium text-red-600">{errors.phone}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="city"
                      className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#141926]"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#525B6E]" />
                      <span>{isAr ? "المدينة *" : "Ville *"}</span>
                    </label>
                    <div
                      className={`grid gap-3 ${
                        showCustomCity ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
                      }`}
                    >
                      <div>
                        <CitySelect
                          value={customer.city}
                          onChange={(nextCity) => updateField("city", nextCity)}
                          lang={lang}
                          hasError={Boolean(errors.city)}
                        />
                        {errors.city && (
                          <p className="mt-1 text-[11px] font-medium text-red-600">{errors.city}</p>
                        )}
                      </div>

                      {showCustomCity && (
                        <div>
                          <input
                            id="customCity"
                            type="text"
                            value={customer.customCity}
                            onChange={(e) => updateField("customCity", e.target.value)}
                            placeholder={
                              isAr ? "اكتبي اسم مدينتك *" : "Saisissez le nom de votre ville *"
                            }
                            className={`w-full rounded-xl border bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#141926] placeholder:text-[#808899] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#A87B22]/35 ${
                              errors.customCity ? "border-red-400" : "border-[#E4D9BE]"
                            }`}
                          />
                          {errors.customCity && (
                            <p className="mt-1 text-[11px] font-medium text-red-600">
                              {errors.customCity}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="address"
                      className="mb-1 block text-[11px] font-bold text-[#525B6E]"
                    >
                      {isAr ? "العنوان أو الحي (اختياري)" : "Adresse / Quartier (optionnel)"}
                    </label>
                    <input
                      id="address"
                      type="text"
                      value={customer.address}
                      onChange={(e) => updateField("address", e.target.value)}
                      placeholder={isAr ? "مثال: جيليز..." : "Ex : Guéliz, Avenue…"}
                      className="w-full rounded-xl border border-[#E4D9BE] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#141926] placeholder:text-[#808899] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#A87B22]/35"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="notes"
                      className="mb-1 block text-[11px] font-bold text-[#525B6E]"
                    >
                      {isAr ? "ملاحظة (اختياري)" : "Note (optionnel)"}
                    </label>
                    <input
                      id="notes"
                      type="text"
                      value={customer.notes}
                      onChange={(e) => updateField("notes", e.target.value)}
                      placeholder={isAr ? "وقت التوصيل المناسب..." : "Créneau souhaité…"}
                      className="w-full rounded-xl border border-[#E4D9BE] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#141926] placeholder:text-[#808899] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#A87B22]/35"
                    />
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E4D9BE]">
                  <div className="mb-3 rounded-xl border border-[#E4D9BE] bg-[#F3EFE3]/75 px-4 py-2.5 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#A87B22]">
                        {isAr ? "ملخص الطلب" : "Récapitulatif"}
                      </span>
                      <span className="block text-xs sm:text-sm font-bold text-[#141926] truncate">
                        {selectedPack.name[lang]}
                      </span>
                    </div>
                    <span className="font-serif-luxury text-2xl font-bold text-[#131D33] shrink-0">
                      {formatMAD(selectedPack.total, lang)}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="btn-vinillia w-full rounded-xl py-3.5 px-5 text-xs sm:text-sm font-bold flex items-center justify-center gap-2.5 cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>
                      {isAr ? "تأكيد الطلب عبر واتساب" : "CONFIRMER SUR WHATSAPP"} ·{" "}
                      {formatMAD(selectedPack.total, lang)}
                    </span>
                    {isAr ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
