import type { Metadata } from "next";
import { HeroSection } from "./sections/hero";
import { ProblemSection } from "./sections/problem";
import { OriginSection } from "./sections/origin";
import { ProofSection } from "./sections/proof";
import { TestimonialsSection } from "./sections/testimonials";
import { MethodSection } from "./sections/method";
import { ModulesSection } from "./sections/modules";
import { CoachSection } from "./sections/coach";
import { MeasureSection } from "./sections/measure";
import { AudienceSection } from "./sections/audience";
import { OfferSection } from "./sections/offer";
import { ScopeSection } from "./sections/scope";
import { FAQSection } from "./sections/faq";
import { FinalCTASection } from "./sections/final-cta";
import { FooterSection } from "./sections/footer";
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
        <ProblemSection />
        <OriginSection />
        <ProofSection />
        <TestimonialsSection />
        <MethodSection />
        <ModulesSection />
        <CoachSection />
        <MeasureSection />
        <AudienceSection />
        <OfferSection />
        <ScopeSection />
        <FAQSection />
        <FinalCTASection />
        <FooterSection />
      </main>
    </>
  );
}
