export function OfferSection() {
  return (
    <section className="mb-20 md:mb-32 first:mt-0 last:mb-0 scroll-mt-16">
      <div className="border-t border-line mb-6"></div>
      <div className="mono-label text-muted mb-6">
        11
        <span className="ml-2">/</span>
      </div>
      <div className="mb-8">
        <h2 className="mb-4">Part One</h2>
        <p className="body">
          The full sequence, taught by Julian Wood. [X] modules, written notes, instant access, yours permanently.
        </p>
        <p className="body text-muted mt-4">
          The method comes from a programme that has sold for £500 and up with Julian's time attached. This is the method without the 1:1.
        </p>
      </div>
      <h1 style={{ fontFamily: 'var(--font-mono)' }} className="mb-8">R449</h1>
      <button className="mb-4 cta-button">
        GET PART ONE — R449
      </button>
      <p className="text-sm text-muted">
        Refund terms: <a href="/refunds" className="underline hover:no-underline">LINK</a>
      </p>
    </section>
  );
}
