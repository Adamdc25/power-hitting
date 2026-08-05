import { SectionWrapper } from "../section-wrapper";

export function ScopeSection() {
  const exclusions = [
    "Not general batting coaching — one specific thing, done properly.",
    "Not a live 1-on-1 booking with Julian.",
    "Not a promise about your next innings.",
  ];

  return (
    <SectionWrapper
      number={12}
      eyebrow="12 / SCOPE"
      title="What this is not"
    >
      <div id="section-12" className="space-y-4">
        {exclusions.map((exclusion, index) => (
          <div key={index} className="text-base leading-relaxed">
            {exclusion}
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
