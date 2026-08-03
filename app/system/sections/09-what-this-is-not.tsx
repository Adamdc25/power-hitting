"use client";

import { useEffect, useRef } from "react";

export function WhatThisIsNotSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const exclusions = [
    "Not general batting coaching — one specific thing, done properly.",
    "Not a live 1-on-1 booking with Julian.",
    "Not a promise about your next innings.",
  ];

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
            09
            <span className="ml-2">/</span>
          </span>
        </div>
        <h2 className="h2 mb-8">What this is not</h2>
        <div className="space-y-6">
          {exclusions.map((exclusion, index) => (
            <div key={index} className="border-t border-app-line pt-6">
              <p className="body">{exclusion}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
