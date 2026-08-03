"use client";

import { useState, useEffect } from "react";

export function StickyNav() {
  const [isVisible, setIsVisible] = useState(false);

  const sections = [
    { id: "02", label: "Problem" },
    { id: "03", label: "Origin" },
    { id: "04", label: "Proof" },
    { id: "05", label: "Inside" },
    { id: "06", label: "Method" },
    { id: "07", label: "Measure" },
    { id: "08", label: "Price" },
    { id: "09", label: "Not" },
    { id: "10", label: "FAQ" },
    { id: "11", label: "CTA" },
    { id: "12", label: "Footer" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Show nav after hero section (approximately)
      const heroHeight = window.innerHeight > 768
        ? window.innerHeight * 0.85
        : window.innerHeight * 0.7;
      setIsVisible(window.scrollY > heroHeight - 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <nav
      className="hidden md:fixed md:right-4 md:top-20 md:flex md:flex-col md:gap-3 md:bg-bg md:border-b md:border-line md:shadow-overlay md:p-4 md:rounded z-40"
      aria-label="Section navigation"
    >
      {sections.map((section) => (
        <a
          key={section.id}
          href={`#section-${section.id}`}
          className="mono-label text-muted hover:text-ink transition-colors whitespace-nowrap"
          title={section.label}
        >
          {section.id}
        </a>
      ))}
    </nav>
  );
}
