import Image from "next/image";
import Link from "next/link";
import AuthActions from "./AuthActions";

export default function Header() {
  return (
    <header className="absolute bg-[#00000000] z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
      <Link
        href="/"
        className="flex items-center gap-2.5"
        aria-label="Omen home"
      >
        <Image src="/omen.svg" width={30} height={30} alt="" priority />
        <span className="text-xl font-semibold tracking-[-0.06em]">omen</span>
      </Link>
      {/* <nav className="hidden items-center gap-8 text-sm text-[#b3c7c0] md:flex">
        <a className="transition hover:text-white" href="#features">
          Why Omen
        </a>
        <a className="transition hover:text-white" href="#how-it-works">
          How it works
        </a>
      </nav> */}
      <AuthActions />
    </header>
  );
}
