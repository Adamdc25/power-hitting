import { SectionWrapper } from "../section-wrapper";
import { ImagePlaceholder } from "../image-placeholder";

export function JulianIsInItSection() {
  return (
    <SectionWrapper
      number={6}
      eyebrow="06 / Coach"
      title="He teaches it himself."
    >
      <div id="section-06" className="space-y-8">
        <ImagePlaceholder
          label="Julian teaching"
          width={1200}
          height={1500}
          className="w-full sm:w-1/2"
        />
        <div className="space-y-4 text-base leading-relaxed">
          <p>
            A welcome from Julian. Every module taught by Julian. Written notes in his own words. Check-ins as you work through the sequence.
          </p>
          <p>
            Not a course about his method. His method, taught by him.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
