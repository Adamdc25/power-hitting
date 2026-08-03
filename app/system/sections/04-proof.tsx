"use client";

import { useEffect, useRef } from "react";

export function ProofSection() {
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
        04
        <span className="ml-2">/</span>
      </div>
      <h2 className="h2 mb-12">Proof</h2>

      {/* Flower quote with image */}
      <div className="mb-12 flex gap-6 items-start">
        {/* Image placeholder */}
        <div className="flex-shrink-0 w-24 h-24 flex items-center justify-center bg-surface border border-line rounded">
          <span className="mono-label text-muted text-center px-2">
            [ IMAGE<br />Andy Flower<br />400×400 ]
          </span>
        </div>

        {/* Quote */}
        <div className="flex-1">
          <div className="eyebrow mb-3">01 / The verdict</div>
          <blockquote className="mb-3 text-[1.5rem] font-400 leading-[1.6]">
            "[FLOWER QUOTE]"
          </blockquote>
          <p className="mono-label text-muted">Andy Flower — former England Head Coach</p>
        </div>
      </div>

      <p className="body mb-12">
        Wisden calls Julian Wood the premier power-hitting coach in the game. His work has been featured by BBC News and filmed by Punjab Kings.
      </p>

      <div className="mb-12 border-t border-line pt-8 md:pt-12">
        <div className="eyebrow mb-4">02 / Where Julian Wood has coached</div>
        <p className="body">
          National batting coach, Sri Lanka Batting specialist — Punjab Kings, England T20, England Women, Sydney Thunder, Multan Sultans
        </p>
      </div>

      <div className="border-t border-line pt-8 md:pt-12">
        <div className="eyebrow mb-4">03 / Players he has worked with</div>
        <div className="mono-label space-y-2">
          <p>Ben Stokes</p>
          <p>Joe Root</p>
          <p>Jonny Bairstow</p>
          <p>Liam Livingstone</p>
          <p>Sam Billings</p>
          <p>Carlos Brathwaite</p>
        </div>
      </div>
    </section>
  );
}
