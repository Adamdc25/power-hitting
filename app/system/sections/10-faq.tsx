"use client";

import { useEffect, useRef } from "react";

export function FAQSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const faqs = [
    {
      q: "Do I need to be big or strong?",
      a: "No. Power comes from sequence, not size. Timing and leverage are what the system teaches, and they work at any build.",
    },
    {
      q: "Will this wreck the technique I've built?",
      a: "No. It doesn't rebuild your game. It identifies where your kinetic chain is leaking force and fixes those points. Your technique stays yours.",
    },
    {
      q: "Do I need a cage or special equipment?",
      a: "No. The drills work in a net, in a garden, or against a wall.",
    },
    {
      q: "How much time does it take?",
      a: "It doesn't add training hours. It gives the ones you already do a purpose.",
    },
    {
      q: "How is this different from coaching videos online?",
      a: "Videos show you what a good swing looks like. This shows you the order your body has to move in to produce one, and where yours currently breaks.",
    },
    {
      q: "Do I get access to Julian?",
      a: "Julian teaches every module and checks in through the course. There's no live 1-on-1 booking.",
    },
    {
      q: "Is there a refund?",
      a: "[TERMS]",
    },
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
      className="mb-20 md:mb-32 first:mt-0 last:mb-0 scroll-mt-16 border-t border-line pt-8 md:pt-16"
    >
      <div className="eyebrow mb-4">
        10
        <span className="ml-2">/</span>
      </div>
      <h2 className="h2 mb-8">FAQ</h2>
      <div className="space-y-0 divide-y divide-line">
        {faqs.map((faq, index) => (
          <details
            key={index}
            className="py-6 first:pt-0 last:pb-0 group cursor-pointer"
          >
            <summary className="h3 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded px-2 -mx-2">
              {faq.q}
            </summary>
            <div className="body mt-3 text-muted">
              {faq.a}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
