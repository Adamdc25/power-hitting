import type { Metadata } from "next";
import { StickyNav } from "./sticky-nav";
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
    <main className="bg-bg text-ink font-display">
      <StickyNav />
      <HeroSection />
      <div className="mx-auto max-w-[720px] px-4">
        <div id="section-02">
          <TheProblemSection />
        </div>
        <div id="section-03">
          <OriginSection />
        </div>
        <div id="section-04">
          <ProofSection />
        </div>
        <div id="section-05">
          <WhatsInsideSection />
        </div>
        <div id="section-06">
          <JulianIsInItSection />
        </div>
        <div id="section-07">
          <MeasureItSection />
        </div>
        <div id="section-08">
          <PriceSection />
        </div>
        <div id="section-09">
          <WhatThisIsNotSection />
        </div>
        <div id="section-10">
          <FAQSection />
        </div>
        <div id="section-11">
          <FinalCTASection />
        </div>
        <div id="section-12">
          <FooterSection />
        </div>
      </div>
    </main>
  );
}
