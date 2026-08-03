import { Motion } from "./motion";

interface SectionWrapperProps {
  number: number;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}

const surfaceSections = [2, 6, 10, 13];

export function SectionWrapper({ number, eyebrow, title, children }: SectionWrapperProps) {
  const isSurface = surfaceSections.includes(number);
  const bgColor = isSurface ? "bg-surface" : "bg-bg";

  return (
    <Motion>
      <section className={`${bgColor} w-screen -mx-[50vw] left-[50%] relative px-[50vw] right-[50%]`}>
        <div className="max-w-full px-4 sm:px-6">
          <div className="pt-20 sm:pt-32 pb-20 sm:pb-32 max-w-[720px] mx-auto">
            <div className="border-t border-line mb-3"></div>
            <div className="mono-label text-muted mb-4">{eyebrow}</div>
            <h2 className="mb-8">{title}</h2>
            <div>{children}</div>
          </div>
        </div>
      </section>
    </Motion>
  );
}
