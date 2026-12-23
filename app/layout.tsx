import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Big_Shoulders, Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const spaceGrotesk = Space_Grotesk({subsets:['latin'],variable:'--font-sans'});
const bigShouldersDisplay = Big_Shoulders({
  weight: "variable",
  subsets: ["latin"],
  variable: "--font-big-shoulders-display",
  axes: ["opsz"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Omen — Make room for better answers",
  description:
    "Create thoughtful forms, share them with the world, and collect the answers that move you forward.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, bigShouldersDisplay.variable, "font-sans", spaceGrotesk.variable)}
    >
      <body className="min-h-full flex flex-col">
       <ClerkProvider
        signUpForceRedirectUrl="/create-user"
        signInForceRedirectUrl="/create-user"
      >
  {children}
</ClerkProvider>
      </body>
    </html>
  );
}
