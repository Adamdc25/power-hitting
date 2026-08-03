"use client";

import { useEffect, useRef } from "react";

export function OriginSection() {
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
        <div className="border-t border-app-line pt-4 mb-4">
          <span className="mono-label text-app-muted">
            03
            <span className="ml-2">/</span>
          </span>
        </div>

        {/* Image placeholder */}
        <div className="mb-8 aspect-[16/10] flex items-center justify-center bg-app-surface border border-app-line rounded">
          <span className="mono-label text-app-muted text-center px-4">
            [ IMAGE — Julian Wood with Scott Coolbaugh · 1600×1000 ]
          </span>
        </div>

        <h2 className="h2 mb-8">Where this came from.</h2>
        <div className="body space-y-4">
          <p>
            Baseball spent a century solving one problem: how a human being generates maximum force through a bat. Cricket never asked the question.
          </p>
          <p>
            Julian Wood spent four years with Scott Coolbaugh, hitting coach for the Texas Rangers, learning how Major League hitters produce bat speed — from the ground, through the hips and torso, with the hands arriving last. Then he rebuilt it for a cricket bat, a moving ball, and 360 degrees of field.
          </p>
          <p>
            That is where power hitting in cricket comes from. Everything else in the sport is still coaching the hands.
          </p>
        </div>
      </div>
    </section>
  );
}
