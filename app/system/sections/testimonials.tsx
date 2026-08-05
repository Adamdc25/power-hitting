import { SectionWrapper } from "../section-wrapper";
import { ImagePlaceholder } from "../image-placeholder";

export function TestimonialsSection() {
  const testimonials = [
    {
      label: "Player 1 testimonial",
    },
    {
      label: "Player 2 testimonial",
    },
    {
      label: "Player 3 testimonial",
    },
    {
      label: "Player 4 testimonial",
    },
    {
      label: "Player 5 testimonial",
    },
    {
      label: "Player 6 testimonial",
    },
  ];

  return (
    <SectionWrapper
      number={5}
      eyebrow="05 / TESTIMONIALS"
      title="Players who have done the work."
      lead="Internationals and county professionals on what changed."
      isDark={true}
    >
      <div id="section-05" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((testimonial, index) => (
          <div key={index}>
            <ImagePlaceholder
              label={testimonial.label}
              width={400}
              height={300}
              className="w-full"
            />
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
