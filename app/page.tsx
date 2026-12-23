import Features from "@/components/landing/Features";
import Footer from "@/components/landing/Footer";
import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import SmoothScroll from "@/components/landing/SmoothScroll";
import Steps from "@/components/landing/Steps";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="min-h-dvh overflow-hidden bg-[#071b1c] text-[#f4f8f4]">
        <Header />
        <Hero />
        <Features />
        <Steps />
        <Footer />
      </main>
    </SmoothScroll>
  );
}
