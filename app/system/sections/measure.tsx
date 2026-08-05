import { SectionWrapper } from "../section-wrapper";

export function MeasureSection() {
  return (
    <SectionWrapper
      number={9}
      eyebrow="09 / MEASURE"
      title="Put a number on it."
      isDark={true}
    >
      <div id="section-09" className="space-y-0 divide-y" style={{ borderColor: "var(--color-app-line)" }}>
        <div className="flex gap-6 py-6 first:pt-0 last:pb-0">
          <div className="mono-label text-app-muted flex-shrink-0 w-12">01</div>
          <p className="text-base leading-relaxed">
            Get a bat-speed or distance reading before you start. Get one after. That's the point of the system — not a feeling, a number.
          </p>
        </div>
        <div className="flex gap-6 py-6 first:pt-0 last:pb-0">
          <div className="mono-label text-app-muted flex-shrink-0 w-12">02</div>
          <p className="text-base leading-relaxed">
            Log yours as you go and watch the line move.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
