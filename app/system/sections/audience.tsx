import { SectionWrapper } from "../section-wrapper";

export function AudienceSection() {
  const audiences = [
    "The club batsman whose strike rate has stopped moving.",
    "The younger player who has outgrown throwdowns and wants to hit properly.",
    "The coach who wants a system to teach, not a drill to copy.",
  ];

  return (
    <SectionWrapper
      number={10}
      eyebrow="10 / WHO THIS IS FOR"
      title="Built for players who have hit a ceiling."
    >
      <div id="section-10" className="space-y-4">
        {audiences.map((audience, index) => (
          <div key={index} className="text-base leading-relaxed flex gap-4">
            <span className="text-primary flex-shrink-0">—</span>
            <p>{audience}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
