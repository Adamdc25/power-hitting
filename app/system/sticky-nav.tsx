"use client";

import { useEffect, useState } from "react";

interface NavLink {
  number: number;
  label: string;
  title: string;
}

const navLinks: NavLink[] = [
  { number: 2, label: "02", title: "The Problem" },
  { number: 3, label: "03", title: "Origin" },
  { number: 4, label: "04", title: "Proof" },
  { number: 5, label: "05", title: "What's Inside" },
  { number: 6, label: "06", title: "Julian's In It" },
  { number: 7, label: "07", title: "Measure It" },
  { number: 8, label: "08", title: "Price" },
  { number: 9, label: "09", title: "What This Is Not" },
  { number: 10, label: "10", title: "FAQ" },
  { number: 11, label: "11", title: "Final CTA" },
  { number: 12, label: "12", title: "Footer" },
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
        <div className="flex items-center justify-center gap-8 py-4">
          {navLinks.map((link) => (
            <a
              key={link.number}
              href={`#section-${link.number}`}
              className="mono-label text-ink hover:text-primary transition-colors relative group"
              title={link.title}
            >
              {link.label}
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs text-muted opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {link.title}
              </span>
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
