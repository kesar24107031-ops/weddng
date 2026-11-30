import Reveal from "../Reveal";
import { wedding as w } from "@/lib/wedding";

export default function ThingsToKnow() {
  return (
    <section id="things-to-know" className="py-14">
      <Reveal className="text-center mb-6"><p className="eyebrow">Level 3</p><h2 className="font-display text-gold text-3xl mt-1">Things to Know</h2><span className="orn" /></Reveal>
      <div className="grid grid-cols-2 gap-3.5">
        {w.hospitality.map((c) => (
          <Reveal key={c.title} className="tile"><h4 className="font-display text-gold text-[0.95rem] mb-1">{c.title}</h4><p className="text-[0.82rem]">{c.body}</p></Reveal>
        ))}
      </div>
    </section>
  );
}
