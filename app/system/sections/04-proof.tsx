export function ProofSection() {
  return (
    <section className="mb-20 md:mb-32 first:mt-0 last:mb-0 scroll-mt-16">
      <div className="border-t border-line mb-6"></div>
      <div className="mono-label text-muted mb-6">
        04
        <span className="ml-2">/</span>
      </div>
      <h2 className="mb-8">Proof</h2>

      <div className="mb-8">
        <div className="mb-4 mono-label text-muted">01 / The verdict</div>
        <blockquote className="mb-4 flower-quote">
          "[FLOWER QUOTE]"
        </blockquote>
        <p className="mono-label text-muted">Andy Flower — former England Head Coach</p>
      </div>

      <p className="mb-8 body">
        Wisden calls Julian Wood the premier power-hitting coach in the game. His work has been featured by BBC News and filmed by Punjab Kings.
      </p>

      <div className="mb-8">
        <div className="mb-4 mono-label text-muted">02 / Where Julian Wood has coached</div>
        <p className="body">
          National batting coach, Sri Lanka Batting specialist — Punjab Kings, England T20, England Women, Sydney Thunder, Multan Sultans
        </p>
      </div>

      <div>
        <div className="mb-4 mono-label text-muted">03 / Players he has worked with</div>
        <p className="body">
          Ben Stokes · Joe Root · Jonny Bairstow · Liam Livingstone · Sam Billings · Carlos Brathwaite
        </p>
      </div>
    </section>
  );
}
