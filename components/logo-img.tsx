"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Renders a brand/organization logo from /public/logos.
 * If the file is missing (not added yet), it silently renders nothing,
 * so the text name below acts as a graceful fallback — no broken-image icon.
 * Drop the matching file into public/logos/ and it appears automatically.
 */
export function LogoImg({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // Images that 404 before hydration never fire onError, so re-check on mount.
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img ref={ref} src={src} alt={alt} onError={() => setFailed(true)} className={className} />
  );
}
