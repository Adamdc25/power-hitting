import { SectionWrapper } from "../section-wrapper";

export function FinalCTASection() {
  return (
    <SectionWrapper
      number={11}
      eyebrow="11 / Order"
      title="Stop swinging harder. Start hitting further."
    >
      <div id="section-11" className="space-y-8 text-center">
        <div className="font-mono" style={{ fontSize: "clamp(3rem, 10vw, 6rem)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 0.92 }}>
          R449
        </div>
        <button className="inline-block bg-primary text-primary-fg font-600 px-6 py-3 rounded hover:opacity-90 transition-opacity">
          GET PART ONE
        </button>
      </div>
    </SectionWrapper>
  );
}
