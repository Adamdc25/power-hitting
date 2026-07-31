export function FAQSection() {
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

  return (
    <section className="mb-32 first:mt-0 last:mb-0 scroll-mt-16">
      <div className="mb-6 text-sm font-mono text-muted">
        10
        <span className="ml-2">/</span>
      </div>
      <h2 className="text-3xl font-600 mb-8">FAQ</h2>
      <div className="space-y-0 divide-y divide-line">
        {faqs.map((faq, index) => (
          <details
            key={index}
            className="py-4 first:pt-0 last:pb-0 group cursor-pointer"
          >
            <summary className="text-base font-500 leading-relaxed list-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded px-2 -mx-2">
              {faq.q}
            </summary>
            <div className="text-base leading-relaxed text-muted mt-3">
              {faq.a}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
