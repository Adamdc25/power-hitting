import { SectionWrapper } from "../section-wrapper";

export function FinalCTASection() {
  return (
    <SectionWrapper
      number={14}
      eyebrow="14 / FINAL CTA"
      title="Stop swinging harder. Start hitting further."
      isDark={true}
    >
      <div id="section-14" className="space-y-8 text-center">
        <div className="font-mono" style={{ fontSize: "clamp(3rem, 10vw, 6rem)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 0.92 }}>
          R449
        </div>
        <button className="inline-block bg-app-primary text-app-bg hover:opacity-90 transition-opacity px-6 py-3 rounded">
          GET PART ONE — R449
        </button>
      </div>
    </SectionWrapper>
  );
}
