"use client";

import { useEffect, useRef } from "react";

export function PriceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("fade-in-up");
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="mb-20 md:mb-32 first:mt-0 last:mb-0 scroll-mt-16 border-t border-line pt-8 md:pt-16"
    >
      <div className="eyebrow mb-4">
        08
        <span className="ml-2">/</span>
      </div>
      <h2 className="h2 mb-8">Part One</h2>
      <div className="space-y-6">
        <div className="body space-y-4">
          <p>
            The full sequence, taught by Julian Wood. 6 modules, written notes, instant access, yours permanently.
          </p>
          <p>
            The method comes from a programme that has sold for £500 and up with Julian's time attached. This is the method without the 1:1.
          </p>
        </div>
        <div className="h1 font-mono">R449</div>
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
