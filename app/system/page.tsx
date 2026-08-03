import type { Metadata } from "next";
import { HeroSection } from "./sections/01-hero";
import { TheProblemSection } from "./sections/02-the-problem";
import { OriginSection } from "./sections/03-origin";
import { ProofSection } from "./sections/04-proof";
import { WhatsInsideSection } from "./sections/05-whats-inside";
import { JulianIsInItSection } from "./sections/06-julian-is-in-it";
import { MeasureItSection } from "./sections/07-measure-it";
import { PriceSection } from "./sections/08-price";
import { WhatThisIsNotSection } from "./sections/09-what-this-is-not";
import { FAQSection } from "./sections/10-faq";
import { FinalCTASection } from "./sections/11-final-cta";
import { FooterSection } from "./sections/12-footer";
import { StickyNav } from "./sticky-nav";

export const metadata: Metadata = {
  title: "Julian Wood Power Hitting — The Power Hitting System",
  description:
    "Cricket has never taught batsmen how to generate force. Baseball has done nothing else for a century. Julian Wood's power-hitting method, taught online.",
  alternates: {
    canonical: "https://julianwoodpowerhitting.com/system",
  },
  openGraph: {
    url: "https://julianwoodpowerhitting.com/system",
    title: "Julian Wood Power Hitting — The Power Hitting System",
    description:
      "Cricket has never taught batsmen how to generate force. Baseball has done nothing else for a century. Julian Wood's power-hitting method, taught online.",
    type: "website",
    // TODO: Replace with real OG image when available
    images: [
      {
        url: "/og-placeholder.png",
        width: 1200,
        height: 630,
        alt: "The Power Hitting System",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@jwpowerhitting",
    title: "Julian Wood Power Hitting — The Power Hitting System",
    description:
      "Cricket has never taught batsmen how to generate force. Baseball has done nothing else for a century. Julian Wood's power-hitting method, taught online.",
  },
};

export default function SystemPage() {
  return (
    <>
      <StickyNav />
      <main className="bg-bg text-ink font-display w-full">
        <HeroSection />
        <TheProblemSection />
        <OriginSection />
        <ProofSection />
        <WhatsInsideSection />
        <JulianIsInItSection />
        <MeasureItSection />
        <PriceSection />
        <WhatThisIsNotSection />
        <FAQSection />
        <FinalCTASection />
        <FooterSection />
      </main>
    </>
  );
}
