"use client";

import { useEffect, useRef } from "react";

interface MotionProps {
  children: React.ReactNode;
  staggerChildren?: boolean;
  className?: string;
}

export function Motion({ children, staggerChildren = false, className = "" }: MotionProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (staggerChildren) {
            const children = entry.target.querySelectorAll("[data-motion-item]");
            children.forEach((child, index) => {
              setTimeout(() => {
                child.classList.add("visible");
              }, index * 60);
            });
          }
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [staggerChildren]);

  return (
    <div ref={ref} className={`fade-in-rise ${className}`}>
      {children}
    </div>
  );
}
