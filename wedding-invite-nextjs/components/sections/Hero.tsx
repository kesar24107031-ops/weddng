import Reveal from "../Reveal";
import Lantern from "../Lantern";
import Countdown from "../Countdown";
import CharacterSlot from "../CharacterSlot";
import { wedding as w } from "@/lib/wedding";

export default function Hero() {
  return (
    <section id="hero" className="relative text-center pt-24 pb-14 hero-invitation">
      {/* Latest V2 corner details and toran divider, contained inside the existing hero. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hero-corner-accent hero-corner-accent-left" src="/images/jharokha-corner-accent.png" alt="" aria-hidden="true" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hero-corner-accent hero-corner-accent-right" src="/images/jharokha-corner-accent.png" alt="" aria-hidden="true" />
      <Lantern className="left-[6%] top-[70px]" /><Lantern className="right-[4%] top-[150px]" delay={2} />
      <Reveal><p className="eyebrow">The Summit · Two Hearts, One Palace</p></Reveal>
      <Reveal className="mt-5"><CharacterSlot label="INSERT_BRIDE_CHARACTER" src={w.images.brideCharacter} display="cutout" className="w-[190px] h-[260px]" /></Reveal>
      <Reveal className="mt-6">
        <h1 className="font-display text-gold text-[clamp(2.2rem,10vw,3.6rem)] leading-tight drop-shadow-[0_0_30px_rgba(212,175,55,.5)]">{w.couple.groom.toUpperCase()}</h1>
        <div className="font-serif italic text-3xl">weds</div>
        <h1 className="font-display text-gold text-[clamp(2.2rem,10vw,3.6rem)] leading-tight">{w.couple.bride.toUpperCase()}</h1>
      </Reveal>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="jharokha-toran-divider" src="/images/jharokha-toran-divider.png" alt="" aria-hidden="true" />
      <p className="font-display">{w.dates.label}</p>
      <p className="font-serif text-xl">{w.venue.name}</p>
      <Reveal><Countdown /></Reveal>
      <p className="font-serif italic">Counting the moments until we celebrate together</p>
    </section>
  );
}
