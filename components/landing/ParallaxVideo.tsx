"use client";

import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";

export default function ParallaxVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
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
    const video = videoRef.current;
    if (!container || !video) return;

    const top = container.getBoundingClientRect().top;
    if (initialTop.current === null) initialTop.current = top;

    const scrollDelta = initialTop.current - top;
    const offset = prefersReducedMotion.current
      ? 0
      : Math.min(Math.max(scrollDelta * 0.18, 0), 100);
    video.style.transform = `translate3d(0, ${offset}px, 0)`;
  });

  return (
    <div
      ref={containerRef}
      className="absolute inset-y-0 left-1/2 z-0 h-full w-screen max-w-none -translate-x-1/2 overflow-hidden"
      aria-hidden="true"
    >
      <video
        ref={videoRef}
        className="absolute left-0 top-[-10%] h-[120%] w-full object-cover object-center"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
      >
        <source src="/landing-bg04.webm" type="video/webm" />
      </video>
    </div>
  );
}
