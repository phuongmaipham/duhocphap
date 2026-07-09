"use client";

import { useState } from "react";

export type GalleryImage = { src: string; alt: string };

function GallerySlide({ image }: { image: GalleryImage }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative w-[260px] shrink-0 snap-start overflow-hidden rounded-2xl shadow-card sm:w-[320px]">
      {failed ? (
        <div className="flex h-[190px] w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-blue-100 to-paper-200 px-5 text-center sm:h-[220px]">
          <span className="text-xs font-semibold uppercase tracking-wide text-blue-600/70">Ảnh minh hoạ</span>
          <span className="text-xs leading-5 text-slate-500">{image.alt}</span>
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image.src}
          alt={image.alt}
          onError={() => setFailed(true)}
          onLoad={(e) => {
            if (e.currentTarget.naturalWidth === 0) setFailed(true);
          }}
          className="h-[190px] w-full object-cover sm:h-[220px]"
        />
      )}
    </div>
  );
}

export function GallerySlider({
  eyebrow,
  title,
  subtitle,
  images,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  images: GalleryImage[];
}) {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mx-auto max-w-2xl text-center">
        {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-blue-600">{eyebrow}</p>}
        <h2 className="font-display text-[28px] font-semibold leading-9 text-navy-800 md:text-[34px]">{title}</h2>
        {subtitle && <p className="mt-3 text-sm leading-6 text-slate-500">{subtitle}</p>}
      </div>
      <p className="mt-8 text-center text-sm text-slate-400">← Kéo để xem thêm ảnh →</p>
      <div className="mt-3 flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 pb-4 [-webkit-overflow-scrolling:touch] [scrollbar-width:thin]">
        {images.map((img) => (
          <GallerySlide key={img.src} image={img} />
        ))}
      </div>
    </div>
  );
}
