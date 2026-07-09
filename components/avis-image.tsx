"use client";

import { useEffect, useRef, useState } from "react";

function useImageFailed(src?: string) {
  const [failed, setFailed] = useState(!src);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  return { failed, setFailed, ref };
}

/** Small round avatar. Falls back to initials on a navy circle if the image is missing. */
export function AvatarImg({ src, name, className = "" }: { src?: string; name: string; className?: string }) {
  const { failed, setFailed, ref } = useImageFailed(src);
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(-2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  if (failed || !src) {
    return (
      <div className={`flex shrink-0 items-center justify-center rounded-full bg-navy-800 font-display font-semibold text-white ${className}`}>
        {initials}
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      alt={name}
      onError={() => setFailed(true)}
      className={`shrink-0 rounded-full object-cover ${className}`}
    />
  );
}

/** Product/project screenshot. Falls back to a soft placeholder card if missing. */
export function ProductImg({ src, alt, className = "" }: { src?: string; alt: string; className?: string }) {
  const { failed, setFailed, ref } = useImageFailed(src);

  if (failed || !src) {
    return (
      <div className={`flex items-center justify-center rounded-xl border border-dashed border-paper-200 bg-paper-50 text-xs font-medium text-slate-400 ${className}`}>
        Ảnh sản phẩm sắp cập nhật
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={`rounded-xl object-cover ${className}`}
    />
  );
}
