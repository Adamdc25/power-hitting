import { SectionWrapper } from "../section-wrapper";

export function OfferSection() {
  return (
    <SectionWrapper
      number={11}
      eyebrow="11 / OFFER"
      title="Part One"
    >
      <div id="section-11" className="space-y-8">
        <div className="space-y-4 text-base leading-relaxed">
          <p>
            The full sequence, taught by Julian Wood. 6 modules, written notes, instant access, yours permanently.
          </p>
          <p>
            The method comes from a programme that has sold for £500 and up with Julian's time attached. This is the method without the 1:1.
          </p>
        </div>
        <div className="font-mono text-5xl font-600">R449</div>
        <button className="inline-block rounded px-6 py-3 bg-primary text-primary-fg font-600 hover:opacity-90 transition-opacity">
          GET PART ONE
        </button>
        <div className="text-sm text-base">
          Full refund within 30 days, no reason required.{' '}
          <a href="/legal/refunds" className="underline hover:opacity-70">
            Refund terms
          </a>
        </div>
      </div>
    </SectionWrapper>
  );
}
