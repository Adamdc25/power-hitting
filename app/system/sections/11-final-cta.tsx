"use client";

import { useEffect, useRef } from "react";

export function FinalCTASection() {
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
        <div className="border-t border-app-line pt-4 mb-8">
          <span className="mono-label text-app-muted">
            11
            <span className="ml-2">/</span>
          </span>
        </div>
        <div className="text-center">
          <h2 className="h2 mb-4">Stop swinging harder.</h2>
          <p className="h2 mb-8">Start hitting further.</p>
          <button className="inline-block bg-app-primary text-app-bg font-600 px-6 py-3 rounded hover:opacity-90 transition-opacity">
            GET PART ONE — R449
          </button>
        </div>
      </div>
    </section>
  );
}
