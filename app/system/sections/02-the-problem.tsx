"use client";

import { useEffect, useRef } from "react";

export function TheProblemSection() {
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
        02
        <span className="ml-2">/</span>
      </div>
      <h2 className="h2 mb-8">You were never taught the sequence.</h2>
      <div className="body space-y-4">
        <p>
          Cricket coaching has always been about the hands. Watch the ball. Keep your shape. Play straight. All of it useful, none of it about generating force.
        </p>
        <p>
          So power gets treated as something you either have or you don't — a function of size, or strength, or the gym. It isn't. It's a function of order.
        </p>
        <p>
          When your feet, hips, torso and hands fire out of sequence — even slightly — the energy your body produces never fully reaches the ball. It leaks. You feel it as hollow contact: the shot that should have cleared the rope and died at mid-on instead.
        </p>
        <p>
          You don't need to swing harder. You need to stop leaking.
        </p>
      </div>
    </section>
  );
}
