"use client";

import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { ArrowRight, ArrowUpRight, User } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

type AuthActionsProps = {
  variant?: "header" | "hero";
};

export default function AuthActions({ variant = "header" }: AuthActionsProps) {
  const isHero = variant === "hero";

  return (
    <Suspense
      fallback={
        <div
          className={isHero ? "h-12 w-48" : "h-10 w-36"}
          aria-hidden="true"
        />
      }
    >
      <Show when="signed-out">
        <div className={`flex items-center ${isHero ? "gap-3" : "gap-2"}`}>
          <SignInButton mode="redirect">
            <button
              className={
                isHero
                  ? "rounded-full px-5 py-3 text-sm font-medium text-[#d9e7e2] transition hover:bg-white/[0.06]"
                  : "rounded-full px-4 py-2.5 text-sm font-medium text-[#d9e7e2] transition hover:bg-white/[0.06]"
              }
            >
              Sign in
            </button>
          </SignInButton>
          <SignUpButton mode="redirect">
            <button
              className={
                isHero
                  ? "group inline-flex items-center gap-2 rounded-full bg-[#a5f2d5] px-6 py-2 text-sm font-semibold text-[#06211f] transition hover:bg-[#c1ffe7]"
                  : "group inline-flex items-center gap-2 rounded-full bg-[#a5f2d5] px-5 py-2 text-sm font-semibold text-[#06211f] transition hover:bg-[#c1ffe7]"
              }
            >
              {isHero ? "Create your first form" : "Get started"}
              <ArrowUpRight
                size={16}
                className="group-hover:rotate-45 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </SignUpButton>
        </div>
      </Show>
      <Show when="signed-in">
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-full bg-[#a5f2d5] px-5 py-2 text-sm font-semibold text-[#06211f] transition hover:bg-[#c1ffe7]"
          >
            Go to dashboard
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          {isHero ?  " " : <UserButton />} 
        </div>
      </Show>
    </Suspense>
  );
}
