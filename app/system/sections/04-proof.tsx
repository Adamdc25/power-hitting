import { SectionWrapper } from "../section-wrapper";
import { ImagePlaceholder } from "../image-placeholder";

export function ProofSection() {
  return (
    <SectionWrapper
      number={4}
      eyebrow="04 / Proof"
      title="Proof"
    >
      <div id="section-04" className="space-y-8">
        <div className="flex gap-6 items-start">
          <ImagePlaceholder
            label="Andy Flower"
            width={400}
            height={400}
            className="w-24 h-24 flex-shrink-0"
          />
          <div>
            <blockquote className="mb-4 text-base leading-relaxed">
              "[FLOWER QUOTE]"
            </blockquote>
            <p className="text-base text-muted">Andy Flower — former England Head Coach</p>
          </div>
        </div>

        <p className="text-base leading-relaxed">
          Wisden calls Julian Wood the premier power-hitting coach in the game. His work has been featured by BBC News and filmed by Punjab Kings.
        </p>

        <div>
          <div className="mono-label text-muted mb-4">01 / Where Julian Wood has coached</div>
          <p className="text-base leading-relaxed">
            National batting coach, Sri Lanka Batting specialist — Punjab Kings, England T20, England Women, Sydney Thunder, Multan Sultans
          </p>
        </div>

        <div>
          <div className="mono-label text-muted mb-4">02 / Players he has worked with</div>
          <p className="text-base leading-relaxed">
            Ben Stokes · Joe Root · Jonny Bairstow · Liam Livingstone · Sam Billings · Carlos Brathwaite
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
