import { Motion } from "./motion";

interface SectionWrapperProps {
  number: number;
  eyebrow: string;
  title: string;
  lead?: string;
  children: React.ReactNode;
  isDark?: boolean;
}

export function SectionWrapper({ number, eyebrow, title, lead, children, isDark = false }: SectionWrapperProps) {
  const bgClass = isDark ? "section-dark" : "bg-bg";
  const textColorClass = isDark ? "text-app-text" : "text-ink";
  const borderColorClass = isDark ? "border-app-line" : "border-line";
  const labelColorClass = isDark ? "text-app-muted" : "text-muted";

  return (
    <Motion>
      <section className={`${bgClass} py-20 md:py-32`}>
        <div className="max-w-[720px] mx-auto px-4 sm:px-6">
          <div className={textColorClass}>
            <div className={`border-t ${borderColorClass} mb-3`}></div>
            <div className={`mono-label ${labelColorClass} mb-4`}>{eyebrow}</div>
            <h2 className="mb-4">{title}</h2>
            {lead && <p className="lead mb-8">{lead}</p>}
            <div>{children}</div>
          </div>
        </div>
      </section>
    </Motion>
  );
}
