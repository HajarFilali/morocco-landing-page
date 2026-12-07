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
  CATALOG_SKUS,
  CustomerErrors,
  CustomerForm,
  formatMAD,
  isOtherCity,
  Language,
  normalizeMoroccanPhone,
  SELLER_NUMBER,
  SkuId,
  validateCustomer,
} from "@/lib/inecto-data";
import { CitySelect } from "./CitySelect";

interface OrderAtelierProps {
  lang: Language;
  skuId: SkuId;
  onSkuChange: (sku: SkuId) => void;
  formRef?: React.RefObject<HTMLDivElement | null>;
}

export function OrderAtelier({ lang, skuId, onSkuChange, formRef }: OrderAtelierProps) {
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

  const selectedSku = CATALOG_SKUS.find((s) => s.id === skuId) ?? CATALOG_SKUS[0];
  const total = selectedSku.price * quantity;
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
    const message = buildWhatsAppOrderMessage({ lang, skuId, quantity, customer });
    const url = `https://wa.me/${SELLER_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="commander" className="px-2 sm:px-4 py-6 sm:py-8">
      <div className="relative rounded-[28px] sm:rounded-[36px] bg-gradient-to-br from-[#FAF3E3] via-[#F7ECDA] to-[#FCF9F4] border border-[#EADCC0] px-3.5 py-7 sm:px-6 lg:px-8 lg:py-9 shadow-float">
        <div className="mx-auto max-w-[1360px]">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#EADCC0] pb-4">
            <div>
              <span className="text-[#9E7022] text-[11px] font-bold uppercase tracking-[0.18em] block">
                {isAr ? "طلب سريع ومباشر" : "COMMANDE EXPRESS"}
              </span>
              <h2 className="font-serif-luxury text-2xl sm:text-4xl font-semibold text-[#5A3F14] leading-tight mt-0.5">
                {isAr
                  ? "اختاري المجموعة أو المنتج الفردي"
                  : "Pack complet ou soin à l’unité"}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#6E6254] max-w-md">
              {isAr
                ? "المجموعة الكاملة بـ 399 درهم أو أي منتج فردي بـ 149 درهم — الدفع عند الاستلام."
                : "Pack complet à 399 DH ou produit individuel à 149 DH — paiement à la réception."}
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Bottle/Pack + Title + Price cleanly without enclosing white card */}
            <div className="min-w-0 lg:col-span-5 flex flex-col gap-5">
              <div className="flex items-center gap-5 px-1">
                <div className="flex h-32 w-28 shrink-0 items-center justify-center">
                  <img
                    src={selectedSku.image}
                    alt={selectedSku.name[lang]}
                    className="h-full w-auto object-contain drop-shadow-[0_14px_22px_rgba(90,63,20,0.16)]"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9E7022]">
                    INECTO PROFESSIONAL
                  </span>
                  <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#241D15] leading-tight mt-0.5">
                    {selectedSku.name[lang]}
                  </h3>
                  <p className="text-xs text-[#6E6254] mt-0.5">{selectedSku.detail[lang]}</p>
                  <p className="font-serif-luxury text-2xl font-bold text-[#5A3F14] mt-1.5">
                    {formatMAD(selectedSku.price, lang)}
                  </p>
                </div>
              </div>

              {/* SKU Selection (Pack 399 DH or Individual 149 DH each) */}
              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#5A3F14] px-1">
                  {isAr ? "1. اختاري الباقة أو المنتج" : "1. Sélectionnez votre formule"}
                </p>
                {CATALOG_SKUS.map((sku) => {
                  const active = skuId === sku.id;
                  return (
                    <button
                      key={sku.id}
                      type="button"
                      onClick={() => onSkuChange(sku.id)}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-2.5 text-start transition-all cursor-pointer ${
                        active
                          ? "border-[#5A3F14] bg-white shadow-sm ring-1 ring-[#5A3F14]"
                          : "border-[#EADCC0] bg-white/60 hover:bg-white hover:border-[#9E7022]"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                            active
                              ? "border-[#5A3F14] bg-[#5A3F14] text-white"
                              : "border-[#CBBFA8] bg-white"
                          }`}
                        >
                          {active && <Check className="h-2.5 w-2.5 stroke-[2.5]" />}
                        </span>
                        <div className="min-w-0">
                          <span className="block text-xs sm:text-sm font-bold text-[#241D15] leading-snug">
                            {sku.name[lang]}
                          </span>
                          <span className="block text-[11px] text-[#6E6254]">
                            {sku.detail[lang]}
                          </span>
                        </div>
                      </div>
                      <span className="ms-2 shrink-0 font-serif-luxury text-lg font-bold text-[#5A3F14]">
                        {formatMAD(sku.price, lang)}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Quantity Stepper */}
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-bold text-[#5A3F14]">
                  {isAr ? "الكمية :" : "Quantité :"}
                </span>
                <div className="inline-flex items-center gap-1.5">
                  {([1, 2, 3] as const).map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => setQuantity(q)}
                      className={`h-8 w-10 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                        quantity === q
                          ? "border-[#5A3F14] bg-[#5A3F14] text-white"
                          : "border-[#EADCC0] bg-white text-[#241D15] hover:border-[#9E7022]"
                      }`}
                    >
                      ×{q}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 px-1 pt-1 text-[11px] font-semibold text-[#5A3F14]">
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="h-3.5 w-3.5 text-[#9E7022]" />
                  <span>{isAr ? "توصيل 24-48 ساعة" : "Livraison 24–48 h Maroc"}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#9E7022]" />
                  <span>{isAr ? "الدفع عند الاستلام" : "Paiement à la réception"}</span>
                </span>
              </div>
            </div>

            {/* Right Column: Clean Form Card */}
            <div ref={formRef} className="min-w-0 lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="min-w-0 rounded-[24px] border border-[#EADCC0] bg-white p-4 sm:p-6 shadow-sm"
              >
                <div className="mb-4 border-b border-[#EADCC0] pb-3">
                  <h3 className="font-serif-luxury text-xl font-bold text-[#5A3F14]">
                    {isAr ? "2. بيانات التوصيل" : "2. Vos coordonnées"}
                  </h3>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#241D15]"
                    >
                      <User className="h-3.5 w-3.5 text-[#6E6254]" />
                      <span>{isAr ? "الاسم الكامل *" : "Nom complet *"}</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={customer.fullName}
                      onChange={(e) => updateField("fullName", e.target.value)}
                      placeholder={isAr ? "مثال: سلمى بناني" : "Ex : Salma Bennani"}
                      className={`w-full rounded-xl border bg-[#FCF9F4] px-3.5 py-2.5 text-sm text-[#241D15] placeholder:text-[#9E9180] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9E7022]/35 ${
                        errors.fullName ? "border-red-400" : "border-[#EADCC0]"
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
                        className="flex items-center gap-1.5 text-xs font-bold text-[#241D15]"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#6E6254]" />
                        <span>{isAr ? "الهاتف (واتساب) *" : "Téléphone (WhatsApp) *"}</span>
                      </label>
                      {phoneValid && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#5A3F14]">
                          <CheckCircle2 className="h-3 w-3 text-[#9E7022]" />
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
                      className={`w-full rounded-xl border bg-[#FCF9F4] px-3.5 py-2.5 text-sm text-[#241D15] placeholder:text-[#9E9180] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9E7022]/35 ${
                        isAr ? "text-right" : "text-left"
                      } ${errors.phone ? "border-red-400" : "border-[#EADCC0]"}`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-[11px] font-medium text-red-600">{errors.phone}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="city"
                      className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#241D15]"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#6E6254]" />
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
                            className={`w-full rounded-xl border bg-[#FCF9F4] px-3.5 py-2.5 text-sm text-[#241D15] placeholder:text-[#9E9180] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9E7022]/35 ${
                              errors.customCity ? "border-red-400" : "border-[#EADCC0]"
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
                      className="mb-1 block text-[11px] font-bold text-[#6E6254]"
                    >
                      {isAr ? "العنوان أو الحي (اختياري)" : "Adresse / Quartier (optionnel)"}
                    </label>
                    <input
                      id="address"
                      type="text"
                      value={customer.address}
                      onChange={(e) => updateField("address", e.target.value)}
                      placeholder={isAr ? "مثال: المعاريف..." : "Ex : Maarif, Rue…"}
                      className="w-full rounded-xl border border-[#EADCC0] bg-[#FCF9F4] px-3.5 py-2.5 text-sm text-[#241D15] placeholder:text-[#9E9180] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9E7022]/35"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="notes"
                      className="mb-1 block text-[11px] font-bold text-[#6E6254]"
                    >
                      {isAr ? "ملاحظة (اختياري)" : "Note (optionnel)"}
                    </label>
                    <input
                      id="notes"
                      type="text"
                      value={customer.notes}
                      onChange={(e) => updateField("notes", e.target.value)}
                      placeholder={isAr ? "وقت التوصيل المناسب..." : "Créneau souhaité…"}
                      className="w-full rounded-xl border border-[#EADCC0] bg-[#FCF9F4] px-3.5 py-2.5 text-sm text-[#241D15] placeholder:text-[#9E9180] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9E7022]/35"
                    />
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#EADCC0]">
                  <div className="mb-3 rounded-xl border border-[#EADCC0] bg-[#FAF3E3]/75 px-4 py-2.5 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#9E7022]">
                        {isAr ? "ملخص الطلب" : "Récapitulatif"}
                      </span>
                      <span className="block text-xs sm:text-sm font-bold text-[#241D15] truncate">
                        {selectedSku.name[lang]} × {quantity}
                      </span>
                    </div>
                    <span className="font-serif-luxury text-2xl font-bold text-[#5A3F14] shrink-0">
                      {formatMAD(total, lang)}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="btn-vinillia w-full rounded-xl py-3.5 px-5 text-xs sm:text-sm font-bold flex items-center justify-center gap-2.5 cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>
                      {isAr ? "تأكيد الطلب عبر واتساب" : "CONFIRMER SUR WHATSAPP"} ·{" "}
                      {formatMAD(total, lang)}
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
