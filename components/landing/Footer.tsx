import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-6 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 text-xs text-[#829b92] sm:flex-row sm:items-center sm:justify-between">
        <p>Omen. Make room for better answers.</p>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 transition hover:text-white"
        >
          Open your workspace
          <ArrowRight size={13} aria-hidden="true" />
        </Link>
      </div>
    </footer>
  );
}
