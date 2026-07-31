export function WhatThisIsNotSection() {
  const exclusions = [
    "Not general batting coaching — one specific thing, done properly.",
    "Not a live 1-on-1 booking with Julian.",
    "Not a promise about your next innings.",
  ];

  return (
    <section className="mb-32 first:mt-0 last:mb-0 scroll-mt-16">
      <div className="mb-6 text-sm font-mono text-muted">
        09
        <span className="ml-2">/</span>
      </div>
      <h2 className="text-3xl font-600 mb-8">What this is not</h2>
      <div className="space-y-4">
        {exclusions.map((exclusion, index) => (
          <div key={index} className="text-base leading-relaxed">
            {exclusion}
          </div>
        ))}
      </div>
    </section>
  );
}
