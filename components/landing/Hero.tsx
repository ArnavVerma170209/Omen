import { geistPixel } from "@/lib/fonts";
import ParallaxMockup from "./ParallaxMockup";
import ParallaxVideo from "./ParallaxVideo";

export default function Hero() {
  return (
    <section className="relative isolate mx-auto grid min-h-[100vh] w-full max-w-7xl place-items-center overflow-hidden px-5 py-16 text-center sm:px-8 lg:px-10">
      <ParallaxVideo />
      <div
        className="pointer-events-none absolute -left-56 -top-32 z-0 size-[520px] rounded-full bg-[#1c6657]/20 blur-[120px]"
        aria-hidden="true"
      />
      <div className="relative mb-20  z-10 mx-auto max-w-5xl">
        <h1
          className={`${geistPixel.className} capitalize text-[clamp(3.35rem,10vw,6rem)] leading-[0.94] tracking-tighter`}
        >
          Make modular forms
          <br />
          <span className="text-[#a5f2d5]">Your Way.</span>
        </h1>
        <p
          className={`${geistPixel.className} mx-auto  max-w-lg text-base mt-7 text-[#b3c7c0] leading-[1]  sm:text-sm `}
        >
          Create thoughtful forms, share them with the world, and make space
          for the answers that move you forward.
        </p>
      </div>

      <ParallaxMockup />

    </section>
  );
}
