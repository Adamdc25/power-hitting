export function AudienceSection() {
  const audiences = [
    "The club batsman whose strike rate has stopped moving.",
    "The younger player who has outgrown throwdowns and wants to hit properly.",
    "The coach who wants a system to teach, not a drill to copy.",
  ];

  return (
    <section className="mb-20 md:mb-32 first:mt-0 last:mb-0 scroll-mt-16">
      <div className="border-t border-line mb-6"></div>
      <div className="mono-label text-muted mb-6">
        10
        <span className="ml-2">/</span>
      </div>
      <h2 className="mb-8">Built for players who have hit a ceiling.</h2>
      <div className="space-y-4">
        {audiences.map((audience, index) => (
          <div key={index} className="body">
            — {audience}
          </div>
        ))}
      </div>
    </section>
  );
}
