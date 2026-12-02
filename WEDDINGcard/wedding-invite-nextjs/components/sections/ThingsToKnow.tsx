import Reveal from "../Reveal";
import Slide from "../Slide";
import AnimatedText from "../AnimatedText";
import { wedding as w } from "@/lib/wedding";

export default function ThingsToKnow() {
  return (
    <Slide id="things-to-know" tone="dark">
      <Reveal>
        <p className="eyebrow">Level 3</p>
      </Reveal>
      <AnimatedText as="h2" className="slide__title" text="Things to Know" delay={0.1} stagger={0.1} />
      <span className="orn" aria-hidden="true" />
      <div className="tiles">
        {w.hospitality.map((item, i) => (
          <Reveal key={item.title} className="tile" delay={i * 0.1}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </Reveal>
        ))}
      </div>
    </Slide>
  );
}
