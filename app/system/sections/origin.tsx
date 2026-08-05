import { SectionWrapper } from "../section-wrapper";
import { ImagePlaceholder } from "../image-placeholder";

export function OriginSection() {
  return (
    <SectionWrapper
      number={3}
      eyebrow="03 / ORIGIN"
      title="Where this came from."
      isDark={true}
    >
      <div id="section-03" className="space-y-8">
        <ImagePlaceholder
          label="Julian Wood with Scott Coolbaugh"
          width={1600}
          height={1000}
          className="w-full"
        />
        <div className="space-y-4 text-base leading-relaxed">
          <p>
            Baseball spent a century solving one problem: how a human being generates maximum force through a bat. Cricket never asked the question.
          </p>
          <p>
            Julian Wood spent four years with Scott Coolbaugh, hitting coach for the Texas Rangers, learning how Major League hitters produce bat speed — from the ground, through the hips and torso, with the hands arriving last. Then he rebuilt it for a cricket bat, a moving ball, and 360 degrees of field.
          </p>
          <p>
            That is where power hitting in cricket comes from. Everything else in the sport is still coaching the hands.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
