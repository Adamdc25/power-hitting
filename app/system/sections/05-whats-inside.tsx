"use client";

import { useEffect, useRef } from "react";

export function WhatsInsideSection() {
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
      className="section-dark -mx-4 mb-20 md:mb-32 py-16 md:py-32 px-4 scroll-mt-16"
    >
      <div className="mx-auto max-w-[720px]">
        <div className="border-t border-app-line pt-4 mb-4">
          <span className="mono-label text-app-muted">
            05
            <span className="ml-2">/</span>
          </span>
        </div>
        <h2 className="h2 mb-12">Six modules. One sequence.</h2>
        <div className="space-y-8">
          <div className="border-t border-app-line pt-6">
            <div className="mono-label text-app-muted mb-3">01</div>
            <p className="body">Where your power goes — The kinetic chain, and how to spot your own leak on video.</p>
          </div>
          <div className="border-t border-app-line pt-6">
            <div className="mono-label text-app-muted mb-3">02</div>
            <p className="body">Ground up — How force starts at the floor. Base, weight shift, and why the hands come last.</p>
          </div>
          <div className="border-t border-app-line pt-6">
            <div className="mono-label text-app-muted mb-3">03</div>
            <p className="body">Load — Storing energy before the ball arrives. The coil position.</p>
          </div>
          <div className="border-t border-app-line pt-6">
            <div className="mono-label text-app-muted mb-3">04</div>
            <p className="body">The hitting zone — [DEFINITION PENDING]</p>
          </div>
          <div className="border-t border-app-line pt-6">
            <div className="mono-label text-app-muted mb-3">05</div>
            <p className="body">Release — Transferring stored force at the right moment.</p>
          </div>
          <div className="border-t border-app-line pt-6">
            <div className="mono-label text-app-muted mb-3">06</div>
            <p className="body">Measure it — Taking a baseline, retesting, and reading the number honestly.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
