import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScrollProvider } from "@/components/primitives/SmoothScrollProvider";
import { CursorFollower } from "@/components/primitives/CursorFollower";
import { GrainOverlay } from "@/components/primitives/GrainOverlay";

const headingFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const bodyFont = Outfit({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Makwo — Mobile Auto Repair Kampala | 24/7 Mechanic at Your Location",
  description:
    "Kampala's trusted mobile mechanic service since 2018. We come to you — 24/7. Engine repair, brakes, diagnostics, fleet management, towing. No waiting rooms, no towing needed.",
  keywords: [
    "mobile mechanic Kampala",
    "auto repair Uganda",
    "car mechanic Makindye",
    "24/7 car repair Kampala",
    "mobile car service",
    "Makwo",
    "Kibuye mechanic",
    "Entebbe Road auto repair",
  ],
  openGraph: {
    title: "Makwo — Your Car. Your Location. Our Mechanics.",
    description:
      "Mobile auto repair across Kampala. We come to you — 24/7. No towing needed.",
    type: "website",
    locale: "en_UG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${headingFont.variable} ${bodyFont.variable} ${monoFont.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[var(--background)] text-[var(--foreground)] font-body">
        <SmoothScrollProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CursorFollower />
          <GrainOverlay />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
