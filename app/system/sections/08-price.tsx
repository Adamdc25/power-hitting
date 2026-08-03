export function PriceSection() {
  return (
    <section className="mb-32 first:mt-0 last:mb-0 scroll-mt-16">
      <div className="mb-6 text-sm font-mono text-muted">
        08
        <span className="ml-2">/</span>
      </div>
      <h2 className="mb-6 text-3xl font-600">Part One</h2>
      <div className="space-y-6">
        <div className="space-y-4 text-base leading-relaxed">
          <p>
            The full sequence, taught by Julian Wood. 6 modules, written notes, instant access, yours permanently.
          </p>
          <p>
            The method comes from a programme that has sold for £500 and up with Julian's time attached. This is the method without the 1:1.
          </p>
        </div>
        <div className="text-5xl font-600 font-mono">R449</div>
        <button className="inline-block rounded px-6 py-3 bg-primary text-primary-fg font-600 hover:opacity-90 transition-opacity">
          GET PART ONE
        </button>
        <div className="text-sm">
          Full refund within 30 days, no reason required.{' '}
          <a href="/legal/refunds" className="underline hover:opacity-70">
            Refund terms
          </a>
        </div>
      </div>
    </section>
  );
}
