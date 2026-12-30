import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { portfolioData } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${portfolioData.personal.fullName} — Design • Content Creation • Creative Direction • Visual Thinking`,
    template: `%s | ${portfolioData.personal.displayName}`,
  },
  description:
    "Swiss Minimalist portfolio of Fatimah Azzahra Almuhdar, a Digital Business student in Bondowoso, East Java crafting brand packaging, UI/UX design, short-form content, and digital strategy.",
  keywords: [
    "Fatimah Azzahra Almuhdar",
    "Fatimah Azzahra",
    "Digital Business Portfolio",
    "Bondowoso",
    "Packaging Design",
    "UI/UX Design",
    "Content Creation",
    "Swiss Minimalist Portfolio",
    "DOA Coffee",
  ],
  authors: [{ name: portfolioData.personal.fullName }],
  creator: portfolioData.personal.fullName,
  openGraph: {
    title: `${portfolioData.personal.fullName} — Portfolio`,
    description:
      "Ideas shaped into visuals with a pulse. Brand packaging, UI/UX, short-form content, and Digital Business strategy.",
    type: "website",
    locale: "en_US",
    siteName: portfolioData.personal.fullName,
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioData.personal.fullName} — Portfolio`,
    description:
      "Creative Digital Strategist & Visual Storyteller. Brand, Packaging, UI/UX & Content — Digital Business.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: ReactNode;
  modal: ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#F6F5F0] text-[#111111] antialiased flex flex-col"
      >
        <a
          href="#main-content"
          className="visually-hidden fixed left-4 top-4 z-50 border border-[#111111] bg-[#1B3B8C] px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] text-[#F6F5F0]"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          {modal}
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
