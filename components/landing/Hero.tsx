import { ArrowDownRight } from "lucide-react";
import AuthActions from "./AuthActions";
import ParallaxVideo from "./ParallaxVideo";

export default function Hero() {
  return (
    <section className="relative isolate mx-auto grid w-full max-w-7xl items-center gap-16 px-5 pb-28 pt-16 sm:px-8 sm:pb-36 sm:pt-20 lg:grid-cols-[1fr_1fr] lg:gap-10 lg:px-10 lg:pb-40 lg:pt-24">
      <ParallaxVideo />
      <div
        className="pointer-events-none absolute -left-56 -top-32 z-0 size-[520px] rounded-full bg-[#1c6657]/20 blur-[120px]"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-2xl">
 
        <h1 className="text-[clamp(3.35rem,8vw,6.8rem)] font-semibold leading-[0.94] tracking-[-0.075em]">
          Good questions
          <br />
          <span className="text-[#a5f2d5]">make things</span>
          <br />
          happen.
        </h1>
        <p className="mt-7 max-w-lg text-base leading-7 text-[#b3c7c0] sm:text-lg sm:leading-8">
          Create thoughtful forms, share them with the world, and make space
          for the answers that move you forward.
        </p>
        <div className="mt-8">
          <AuthActions variant="hero" />
        </div>
     
      </div>

      {/* <div className="relative z-10 px-2 pb-10 pt-2 sm:px-8 lg:px-2 lg:py-8">
        <FormMockup />
      </div> */}

      <a
        className="absolute bottom-8 left-5 hidden items-center gap-2 text-xs text-[#7f9a91] transition hover:text-[#d9e7e2] sm:flex lg:left-10"
        href="#features"
      >
        Explore what you can make
        <ArrowDownRight size={14} aria-hidden="true" />
      </a>
    </section>
  );
}
