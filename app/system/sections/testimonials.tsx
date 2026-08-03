export function TestimonialsSection() {
  const testimonials = Array(6).fill(null).map((_, i) => i + 1);

  return (
    <section className="mb-20 md:mb-32 first:mt-0 last:mb-0 scroll-mt-16">
      <div className="border-t border-line mb-6"></div>
      <div className="mono-label text-muted mb-6">
        05
        <span className="ml-2">/</span>
      </div>
      <h2 className="mb-6">Players who have done the work.</h2>
      <p className="mb-8 lead">
        Internationals and county professionals on what changed.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((index) => (
          <div
            key={index}
            className="aspect-video bg-surface rounded-lg border border-line flex items-center justify-center"
          >
            <div className="text-center">
              <div className="mono-label text-muted mb-2">Video</div>
              <p className="text-muted">Testimonial {index}</p>
            </div>
          </div>
        ))}
      </div>
      <button className="mt-8 cta-button">
        GET PART ONE — R449
      </button>
    </section>
  );
}
