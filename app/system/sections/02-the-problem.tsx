import { SectionWrapper } from "../section-wrapper";

export function TheProblemSection() {
  return (
    <SectionWrapper
      number={2}
      eyebrow="02 / The problem"
      title="You were never taught the sequence."
    >
      <div id="section-02" className="space-y-4 text-base leading-relaxed">
        <p>
          Cricket coaching has always been about the hands. Watch the ball. Keep your shape. Play straight. All of it useful, none of it about generating force.
        </p>
        <p>
          So power gets treated as something you either have or you don't — a function of size, or strength, or the gym. It isn't. It's a function of order.
        </p>
        <p>
          When your feet, hips, torso and hands fire out of sequence — even slightly — the energy your body produces never fully reaches the ball. It leaks. You feel it as hollow contact: the shot that should have cleared the rope and died at mid-on instead.
        </p>
        <p>
          You don't need to swing harder. You need to stop leaking.
        </p>
      </div>
    </SectionWrapper>
  );
}
