"use client";

import { useEffect, useRef } from "react";

export function MeasureItSection() {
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
        07
        <span className="ml-2">/</span>
      </div>
      <h2 className="h2 mb-8">Put a number on it.</h2>
      <div className="body space-y-4">
        <p>
          Get a bat-speed or distance reading before you start. Get one after. That's the point of the system — not a feeling, a number.
        </p>
        <p>
          Log yours as you go and watch the line move.
        </p>
      </div>
    </section>
  );
}
