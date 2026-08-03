"use client";

import { useEffect, useState } from "react";

interface NavLink {
  number: number;
  label: string;
}

const navLinks: NavLink[] = Array.from({ length: 13 }, (_, i) => ({
  number: i + 2,
  label: `${String(i + 2).padStart(2, "0")}`,
}));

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
              href={`#section-${link.number}`}
              className="mono-label text-ink hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
