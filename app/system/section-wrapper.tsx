import { Motion } from "./motion";

interface SectionWrapperProps {
  number: number;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}

const surfaceSections = [2, 6, 10];

export function SectionWrapper({ number, eyebrow, title, children }: SectionWrapperProps) {
  const isSurface = surfaceSections.includes(number);
  const bgColor = isSurface ? "bg-surface" : "bg-bg";

  return (
    <Motion>
      <section id={`section-${number}`} className={`${bgColor} py-20 md:py-32`}>
        <div className="max-w-[720px] mx-auto px-4 sm:px-6">
          <div className="border-t border-line mb-3"></div>
          <div className="mono-label text-muted mb-4">{eyebrow}</div>
          <h2 className="mb-8">{title}</h2>
          <div>{children}</div>
        </div>
      </section>
    </Motion>
  );
}
