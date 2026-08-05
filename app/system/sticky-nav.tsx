"use client";

import { useEffect, useState } from "react";

interface NavLink {
  number: number;
  label: string;
  title: string;
}

const navLinks: NavLink[] = [
  { number: 1, label: "01", title: "Power is a sequence" },
  { number: 2, label: "02", title: "You were never taught the sequence" },
  { number: 3, label: "03", title: "Where this came from" },
  { number: 4, label: "04", title: "Proof" },
  { number: 5, label: "05", title: "Players who have done the work" },
  { number: 6, label: "06", title: "Sequence. Load. Release" },
  { number: 7, label: "07", title: "Six modules. One sequence" },
  { number: 8, label: "08", title: "He teaches it himself" },
  { number: 9, label: "09", title: "Put a number on it" },
  { number: 10, label: "10", title: "Built for players who have hit a ceiling" },
  { number: 11, label: "11", title: "Part One" },
  { number: 12, label: "12", title: "What this is not" },
  { number: 13, label: "13", title: "FAQ" },
  { number: 14, label: "14", title: "Stop swinging harder. Start hitting further" },
];

export function StickyNav() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroSection = document.querySelector("[data-section='01']");
    if (!heroSection) return;

    const observer = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting);
    });

    observer.observe(heroSection);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <nav className="hidden md:block fixed top-0 right-0 left-0 z-40 bg-bg border-b border-line shadow-overlay">
      <div className="mx-auto max-w-full px-4">
        <div className="flex items-center justify-center gap-6 py-4">
          {navLinks.map((link) => (
            <a
              key={link.number}
              href={`#section-${String(link.number).padStart(2, "0")}`}
              className="mono-label text-ink hover:text-primary transition-colors group relative"
              title={link.title}
            >
              {link.label}
              <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-surface text-ink text-xs rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {link.title}
              </span>
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
