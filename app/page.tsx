import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import Image from "next/image";
import { Suspense } from "react";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <header className="flex w-full max-w-3xl items-center justify-center gap-3 px-6 py-6">
        <Suspense fallback={<div className="h-10 w-40" aria-hidden="true" />}>
          <Show when="signed-out">
            <SignInButton mode="redirect">
              <button className="rounded-full px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-black/[.06] dark:text-zinc-200 dark:hover:bg-white/[.08]">
                Sign in
              </button>
            </SignInButton>
            <SignUpButton mode="redirect">
              <button className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300">
                Sign up
              </button>
            </SignUpButton>
          </Show>
          <Show when="signed-in">
            <UserButton />
          </Show>
        </Suspense>
      </header>
    </div>
  );
}
