import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Julian Wood Power Hitting — The Power Hitting System",
  description:
    "Cricket has never taught batsmen how to generate force. Baseball has done nothing else for a century. Julian Wood's power-hitting method, taught online.",
  alternates: {
    canonical: "https://julianwoodpowerhitting.com/system",
  },
  openGraph: {
    url: "https://julianwoodpowerhitting.com/system",
    title: "Julian Wood Power Hitting — The Power Hitting System",
    description:
      "Cricket has never taught batsmen how to generate force. Baseball has done nothing else for a century. Julian Wood's power-hitting method, taught online.",
    type: "website",
    images: [
      {
        url: "https://via.placeholder.com/1200x630?text=Power+Hitting+System",
        width: 1200,
        height: 630,
        alt: "The Power Hitting System",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@jwpowerhitting",
    title: "Julian Wood Power Hitting — The Power Hitting System",
    description:
      "Cricket has never taught batsmen how to generate force. Baseball has done nothing else for a century. Julian Wood's power-hitting method, taught online.",
  },
};

const sections = [
  { number: "01", title: "Hero" },
  { number: "02", title: "The problem" },
  { number: "03", title: "Origin" },
  { number: "04", title: "Proof" },
  { number: "05", title: "What's inside" },
  { number: "06", title: "Julian is in it" },
  { number: "07", title: "Measure it" },
  { number: "08", title: "Price" },
  { number: "09", title: "What this is not" },
  { number: "10", title: "FAQ" },
  { number: "11", title: "Final CTA" },
  { number: "12", title: "Footer" },
];

export default function SystemPage() {
  return (
    <main className="bg-bg text-ink font-display">
      <div className="mx-auto max-w-[720px] px-4 py-16">
        {sections.map((section) => (
          <section
            key={section.number}
            className="mb-32 first:mt-0 last:mb-0 scroll-mt-16"
          >
            <div className="mb-6 text-sm font-mono text-muted">
              {section.number}
              <span className="ml-2">/</span>
            </div>
            <h2 className="text-3xl font-600">{section.title}</h2>
          </section>
        ))}
      </div>
    </main>
  );
}
