"use client";

import { useEffect, useRef } from "react";

export function FooterSection() {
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
        12
        <span className="ml-2">/</span>
      </div>
      <div className="border-t border-line pt-8">
        <div className="mb-8 text-sm text-muted">
          <p className="mb-2">[COMPANY NAME]</p>
          <p>Registration: [REGISTRATION NUMBER]</p>
        </div>

        <div className="mb-8 text-sm">
          <nav className="flex flex-wrap gap-4">
            <a href="/terms" className="text-ink hover:underline transition-colors">
              Terms
            </a>
            <span className="text-muted">·</span>
            <a href="/privacy" className="text-ink hover:underline transition-colors">
              Privacy
            </a>
            <span className="text-muted">·</span>
            <a href="/cookies" className="text-ink hover:underline transition-colors">
              Cookies
            </a>
            <span className="text-muted">·</span>
            <a href="/refunds" className="text-ink hover:underline transition-colors">
              Refunds
            </a>
            <span className="text-muted">·</span>
            <a href="/disclaimer" className="text-ink hover:underline transition-colors">
              Disclaimer
            </a>
          </nav>
        </div>

        <div className="text-sm">
          <a
            href="https://twitter.com/jwpowerhitting"
            className="text-ink hover:underline transition-colors"
          >
            @jwpowerhitting
          </a>
        </div>
      </div>
    </section>
  );
}
