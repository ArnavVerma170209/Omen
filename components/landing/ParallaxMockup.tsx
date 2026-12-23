"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";

export default function ParallaxMockup() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const initialTop = useRef<number | null>(null);
  const prefersReducedMotion = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      prefersReducedMotion.current = mediaQuery.matches;
    };

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useLenis(() => {
    const container = containerRef.current;
    const image = imageRef.current;
    if (!container || !image) return;

    const top = container.getBoundingClientRect().top;
    if (initialTop.current === null) initialTop.current = top;

    const scrollDelta = initialTop.current - top;
    const offset = prefersReducedMotion.current
      ? 0
      : Math.min(Math.max(scrollDelta * 0.08, 0), 100);
    image.style.transform = `translate3d(0, ${offset}px, 0)`;
  });

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute -bottom-[18vh] left-1/2 z-10 w-[145vw] max-w-[1000px] -translate-x-1/2 sm:-bottom-[35vh] sm:w-[70vw]"
      aria-hidden="true"
    >
      <Image
        ref={imageRef}
        src="/mockup2.png"
        alt=""
        width={1920}
        height={981}
        priority
        className="h-auto w-full rounded-t-xl border border-white/10 shadow-[0_0_80px_rgba(0,0,0,0.35)]"
      />
    </div>
  );
}
