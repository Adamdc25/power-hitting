"use client";

import { useEffect, useRef } from "react";

export function HeroSection() {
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
      className="relative -mx-4 mb-32 h-[70vh] md:h-[85vh] flex flex-col justify-end scroll-mt-16 overflow-hidden"
    >
      {/* Image placeholder - full bleed */}
      <div className="absolute inset-0 flex items-center justify-center bg-app-surface border-b border-app-line">
        <span className="mono-label text-app-muted">
          [ IMAGE — Julian coaching, landscape · 2000×1125 ]
        </span>
      </div>

      {/* Scrim gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[rgba(12,13,15,.92)] to-[rgba(12,13,15,0)]" />

      {/* Content */}
      <div className="relative z-10 px-4 pb-16 text-app-text">
        <h1 className="h1 mb-6">POWER IS A SEQUENCE.</h1>
        <button className="inline-block px-6 py-3 rounded bg-app-primary text-app-bg font-600 hover:opacity-90 transition-opacity">
          START HERE — R449
        </button>
      </div>
    </section>
  );
}
