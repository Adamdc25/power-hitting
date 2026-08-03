export function MethodSection() {
  const steps = [
    {
      number: "01",
      title: "Sequence",
      description: "Force starts at the ground and reaches the hands last. Out of order, it leaks.",
    },
    {
      number: "02",
      title: "Load",
      description: "Energy stored before the ball arrives. Nothing loaded, nothing to release.",
    },
    {
      number: "03",
      title: "Release",
      description: "Stored force transferred at contact, not before it.",
    },
  ];

  return (
    <section className="mb-20 md:mb-32 first:mt-0 last:mb-0 scroll-mt-16">
      <div className="border-t border-line mb-6"></div>
      <div className="mono-label text-muted mb-6">
        06
        <span className="ml-2">/</span>
      </div>
      <h2 className="mb-6">Sequence. Load. Release.</h2>
      <p className="mb-8 lead">
        Every powerful swing does three things, in this order.
      </p>
      <div className="space-y-0 divide-y divide-line">
        {steps.map((step) => (
          <div key={step.number} className="py-6 first:pt-0 last:pb-0">
            <div className="mb-2 mono-label text-muted">{step.number}</div>
            <h3 className="mb-2">{step.title}</h3>
            <p className="body text-muted">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
