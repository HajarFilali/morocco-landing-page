"use client";

import { useCallback, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import type { Language } from "@/lib/klerma-data";

interface BeforeAfterSliderProps {
  lang: Language;
}

export function BeforeAfterSlider({ lang }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const [active, setActive] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const isAr = lang === "ar";
  const beforeLabel = isAr ? "قبل" : "Avant";
  const afterLabel = isAr ? "بعد" : "Après";

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(94, Math.max(6, raw)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    setActive(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
    setActive(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((prev) => Math.max(6, prev - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((prev) => Math.min(94, prev + 5));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(6);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(94);
    }
  };

  return (
    <div className="space-y-3" dir="ltr">
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label={
          isAr ? "مقارنة قبل وبعد — اسحب للمقارنة" : "Comparaison Avant / Après — glisser pour comparer"
        }
        aria-valuemin={6}
        aria-valuemax={94}
        aria-valuenow={Math.round(position)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="relative aspect-[4/4.2] w-full select-none overflow-hidden rounded-[28px] border border-[#E7DED3] bg-[#EFE8DC] cursor-ew-resize touch-none shadow-float focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5C6B3C] sm:aspect-[16/11]"
      >
        <img
          src="/images/after.jpg"
          alt={afterLabel}
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover object-top"
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src="/images/before.jpg"
            alt={beforeLabel}
            draggable={false}
            className="h-full w-full object-cover object-top"
          />
        </div>

        <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-[#241F1C]/80 px-4 py-1.5 text-xs font-bold tracking-wider uppercase text-white backdrop-blur-md">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-[#2E371D]/85 px-4 py-1.5 text-xs font-bold tracking-wider uppercase text-white backdrop-blur-md">
          {afterLabel}
        </span>

        <div
          className="pointer-events-none absolute inset-y-0 w-[2px] bg-white shadow-[0_0_16px_rgba(36,31,28,0.45)]"
          style={{ left: `${position}%` }}
        >
          <div
            className={`absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E7DED3] bg-white text-[#2E371D] shadow-xl transition-transform duration-150 ${
              active ? "scale-110 ring-4 ring-[#5C6B3C]/30" : "scale-100"
            }`}
          >
            <MoveHorizontal className="h-4 w-4 stroke-[2]" />
          </div>
        </div>
      </div>

      <div
        className="flex items-center justify-between px-2 text-xs font-medium text-[#6C625B]"
        dir={isAr ? "rtl" : "ltr"}
      >
        <span>{isAr ? "اسحبي المؤشر للمقارنة" : "Glissez le curseur pour comparer"}</span>
        <span className="tabular-nums text-[#2E371D] font-semibold">
          {beforeLabel} {Math.round(position)}% · {afterLabel} {100 - Math.round(position)}%
        </span>
      </div>
    </div>
  );
}
