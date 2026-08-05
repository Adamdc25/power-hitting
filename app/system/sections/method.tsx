import { SectionWrapper } from "../section-wrapper";

export function MethodSection() {
  const methods = [
    {
      title: "Sequence",
      description:
        "Force starts at the ground and reaches the hands last. Out of order, it leaks.",
    },
    {
      title: "Load",
      description:
        "Energy stored before the ball arrives. Nothing loaded, nothing to release.",
    },
    {
      title: "Release",
      description:
        "Stored force transferred at contact, not before it.",
    },
  ];

  return (
    <SectionWrapper
      number={6}
      eyebrow="06 / THE METHOD"
      title="Sequence. Load. Release."
      lead="Every powerful swing does three things, in this order."
    >
      <div id="section-06" className="space-y-8">
        {methods.map((method, index) => (
          <div key={index} className="space-y-2">
            <div className="mono-label text-muted">{String(index + 1).padStart(2, "0")}</div>
            <h3>{method.title}</h3>
            <p className="text-base leading-relaxed">{method.description}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
