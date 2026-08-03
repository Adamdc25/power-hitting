"use client";

import { useEffect, useRef } from "react";

export function JulianIsInItSection() {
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
        06
        <span className="ml-2">/</span>
      </div>
      <h2 className="h2 mb-8">He teaches it himself.</h2>
      <div className="body space-y-4">
        <p>
          A welcome from Julian. Every module taught by Julian. Written notes in his own words. Check-ins as you work through the sequence.
        </p>
        <p>
          Not a course about his method. His method, taught by him.
        </p>
      </div>
    </section>
  );
}
