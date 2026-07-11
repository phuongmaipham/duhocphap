"use client";

import { useRef } from "react";
import { AddOnSessionCard } from "@/components/services";
import type { AddOn } from "@/lib/services";

export function AddOnSlider({ addOns }: { addOns: AddOn[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.firstElementChild as HTMLElement | null;
    const step = (card?.offsetWidth ?? 340) + 24;
    track.scrollBy({ left: step * direction, behavior: "smooth" });
  };

  return (
    <div className="relative mx-auto max-w-6xl">
      <div className="flex items-center justify-center gap-3">
        <p className="text-center text-sm text-slate-400">← Kéo hoặc bấm mũi tên để xem thêm dịch vụ →</p>
      </div>

      <div className="relative mt-4">
        {/* Edge fades hint that content continues off-screen */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent sm:w-14" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent sm:w-14" />

        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-1 pb-4 [-webkit-overflow-scrolling:touch] [scrollbar-width:thin]"
        >
          {addOns.map((addon) => (
            <div key={addon.name} className="h-full w-[320px] shrink-0 snap-start sm:w-[360px]">
              <AddOnSessionCard addon={addon} />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          aria-label="Xem dịch vụ trước"
          className="absolute left-1 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-paper-200 bg-white text-navy-800 shadow-card hover:bg-blue-50 sm:flex"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          aria-label="Xem dịch vụ tiếp theo"
          className="absolute right-1 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-paper-200 bg-white text-navy-800 shadow-card hover:bg-blue-50 sm:flex"
        >
          ›
        </button>
      </div>
    </div>
  );
}
