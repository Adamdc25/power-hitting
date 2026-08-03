import { SectionWrapper } from "../section-wrapper";

export function WhatsInsideSection() {
  const modules = [
    "Where your power goes — The kinetic chain, and how to spot your own leak on video.",
    "Ground up — How force starts at the floor. Base, weight shift, and why the hands come last.",
    "Load — Storing energy before the ball arrives. The coil position.",
    "The hitting zone — [DEFINITION PENDING]",
    "Release — Transferring stored force at the right moment.",
    "Measure it — Taking a baseline, retesting, and reading the number honestly.",
  ];

  return (
    <SectionWrapper
      number={5}
      eyebrow="05 / Inside"
      title="Six modules. One sequence."
    >
      <div id="section-05" className="space-y-6">
        {modules.map((module, index) => (
          <div key={index} className="flex gap-6">
            <div className="mono-label text-muted flex-shrink-0 w-8">{String(index + 1).padStart(2, "0")}</div>
            <p className="text-base leading-relaxed">{module}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
