import { SectionWrapper } from "../section-wrapper";

export function FinalCTASection() {
  return (
    <SectionWrapper
      number={11}
      eyebrow="11 / Order"
      title="The Power Hitting System"
    >
      <div className="space-y-8">
        <div className="space-y-4 text-base leading-relaxed">
          <p>
            The full sequence, taught by Julian Wood. Six modules, written notes, instant access, yours permanently.
          </p>
          <p>
            The method comes from a programme that has sold for £500 and up with Julian's time attached. This is the method without the 1:1.
          </p>
        </div>
        <div className="font-mono" style={{ fontSize: "clamp(3rem, 10vw, 6rem)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 0.92 }}>
          R1499
        </div>
        <button className="inline-block bg-primary text-primary-fg font-600 px-6 py-3 rounded hover:opacity-90 transition-opacity">
          Get the System — R1499
        </button>
      </div>
    </SectionWrapper>
  );
}
