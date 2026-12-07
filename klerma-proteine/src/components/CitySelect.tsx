"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, MapPin, Search, X } from "lucide-react";
import { isOtherCity, Language, MOROCCAN_CITIES } from "@/lib/klerma-data";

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
      {/* Styled Trigger Button */}
      <button
        id="city"
        type="button"
        role="combobox"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-controls="city-listbox"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex w-full items-center justify-between rounded-xl border bg-[#FBF8F4] px-3.5 py-2.5 text-sm transition-all cursor-pointer focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5C6B3C]/35 ${
          isOpen ? "border-[#2E371D] bg-white ring-2 ring-[#5C6B3C]/25" : ""
        } ${hasError ? "border-red-400" : "border-[#E7DED3] hover:border-[#5C6B3C]/60"}`}
      >
        <span className={value ? "font-medium text-[#241F1C]" : "text-[#9C9188]"}>
          {value || (isAr ? "اختاري مدينة التوصيل" : "Choisissez votre ville")}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#5C6B3C] transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Custom Stylized Dropdown Panel */}
      {isOpen && (
        <div className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-[#DCE3CE] bg-white shadow-[0_20px_50px_-14px_rgba(46,55,29,0.24)]">
          {/* Search Bar inside Popover */}
          <div className="flex items-center gap-2 border-b border-[#E7DED3] bg-[#FBF8F4] px-3 py-2.5">
            <Search className="h-3.5 w-3.5 shrink-0 text-[#5C6B3C]" />
            <input
              ref={searchInputRef}
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setActiveIndex(0);
              }}
              placeholder={isAr ? "ابحثي عن مدينتك..." : "Rechercher une ville…"}
              className="w-full bg-transparent text-xs sm:text-sm text-[#241F1C] placeholder:text-[#9C9188] focus:outline-none"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Effacer"
                className="rounded-full p-0.5 text-[#6C625B] hover:bg-[#E7DED3]/60 hover:text-[#241F1C] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Styled Options List */}
          <ul
            ref={listRef}
            id="city-listbox"
            role="listbox"
            className="max-h-56 overflow-y-auto p-1.5 space-y-0.5"
          >
            {filteredOptions.length === 0 ? (
              <li className="px-3 py-4 text-center text-xs text-[#6C625B]">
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
                        ? "bg-[#2E371D] font-semibold text-white"
                        : focused
                          ? "bg-[#EEF2E6] font-medium text-[#2E371D]"
                          : isOther
                            ? "mt-1 border-t border-[#E7DED3] pt-2.5 text-[#5C6B3C] font-semibold hover:bg-[#EEF2E6]"
                            : "text-[#241F1C] hover:bg-[#EEF2E6] hover:text-[#2E371D]"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <MapPin
                        className={`h-3.5 w-3.5 shrink-0 ${
                          selected ? "text-[#C8D3AE]" : "text-[#5C6B3C]/75"
                        }`}
                      />
                      <span>{city}</span>
                    </span>
                    {selected && <Check className="h-3.5 w-3.5 text-[#C8D3AE]" />}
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
