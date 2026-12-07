"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, MapPin, Search, X } from "lucide-react";
import { isOtherCity, Language, MOROCCAN_CITIES } from "@/lib/inecto-data";

interface CitySelectProps {
  value: string;
  onChange: (city: string) => void;
  lang: Language;
  hasError?: boolean;
}

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export function CitySelect({ value, onChange, lang, hasError }: CitySelectProps) {
  const isAr = lang === "ar";
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const options = useMemo(
    () => MOROCCAN_CITIES.map(([fr, ar]) => (isAr ? ar : fr)),
    [isAr]
  );

  const filteredOptions = useMemo(() => {
    const q = normalizeText(search);
    if (!q) return options;
    const starts = options.filter((c) => normalizeText(c).startsWith(q));
    if (starts.length > 0) return starts;
    return options.filter((c) => normalizeText(c).includes(q));
  }, [options, search]);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 40);
    } else {
      setSearch("");
      setActiveIndex(-1);
    }
  }, [isOpen]);

  const handleSelect = (city: string) => {
    onChange(city);
    setIsOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setIsOpen(false);
      return;
    }
    if (!isOpen) {
      if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setIsOpen(true);
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev < filteredOptions.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : filteredOptions.length - 1));
    } else if (e.key === "Enter" && activeIndex >= 0 && filteredOptions[activeIndex]) {
      e.preventDefault();
      handleSelect(filteredOptions[activeIndex]);
    }
  };

  useEffect(() => {
    if (activeIndex >= 0 && listRef.current) {
      const el = listRef.current.children[activeIndex] as HTMLElement | undefined;
      el?.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex]);

  return (
    <div ref={containerRef} className="relative" onKeyDown={handleKeyDown}>
      <button
        id="city"
        type="button"
        role="combobox"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-controls="city-listbox"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex w-full items-center justify-between rounded-xl border bg-[#FCF9F4] px-3.5 py-2.5 text-sm transition-all cursor-pointer focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9E7022]/35 ${
          isOpen ? "border-[#5A3F14] bg-white ring-2 ring-[#9E7022]/25" : ""
        } ${hasError ? "border-red-400" : "border-[#EADCC0] hover:border-[#9E7022]/60"}`}
      >
        <span className={value ? "font-medium text-[#241D15]" : "text-[#9E9180]"}>
          {value || (isAr ? "اختاري مدينة التوصيل" : "Choisissez votre ville")}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#9E7022] transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-[#EADCC0] bg-white shadow-[0_20px_50px_-14px_rgba(90,63,20,0.24)]">
          <div className="flex items-center gap-2 border-b border-[#EADCC0] bg-[#FCF9F4] px-3 py-2.5">
            <Search className="h-3.5 w-3.5 shrink-0 text-[#9E7022]" />
            <input
              ref={searchInputRef}
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setActiveIndex(0);
              }}
              placeholder={isAr ? "ابحثي عن مدينتك..." : "Rechercher une ville…"}
              className="w-full bg-transparent text-xs sm:text-sm text-[#241D15] placeholder:text-[#9E9180] focus:outline-none"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Effacer"
                className="rounded-full p-0.5 text-[#6E6254] hover:bg-[#FAF3E3] hover:text-[#241D15] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <ul
            ref={listRef}
            id="city-listbox"
            role="listbox"
            className="max-h-56 overflow-y-auto p-1.5 space-y-0.5"
          >
            {filteredOptions.length === 0 ? (
              <li className="px-3 py-4 text-center text-xs text-[#6E6254]">
                {isAr
                  ? 'لا توجد نتائج — اختاري "مدينة أخرى بالمغرب"'
                  : 'Aucun résultat — choisissez « Autre ville au Maroc »'}
              </li>
            ) : (
              filteredOptions.map((city, idx) => {
                const selected = value === city;
                const focused = activeIndex === idx;
                const isOther = isOtherCity(city);
                return (
                  <li
                    key={city}
                    role="option"
                    aria-selected={selected}
                    onClick={() => handleSelect(city)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs sm:text-sm transition-colors cursor-pointer ${
                      selected
                        ? "bg-[#5A3F14] font-semibold text-white"
                        : focused
                          ? "bg-[#FAF3E3] font-medium text-[#5A3F14]"
                          : isOther
                            ? "mt-1 border-t border-[#EADCC0] pt-2.5 text-[#9E7022] font-semibold hover:bg-[#FAF3E3]"
                            : "text-[#241D15] hover:bg-[#FAF3E3] hover:text-[#5A3F14]"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <MapPin
                        className={`h-3.5 w-3.5 shrink-0 ${
                          selected ? "text-[#F3E4C6]" : "text-[#9E7022]/80"
                        }`}
                      />
                      <span>{city}</span>
                    </span>
                    {selected && <Check className="h-3.5 w-3.5 text-[#F3E4C6]" />}
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
