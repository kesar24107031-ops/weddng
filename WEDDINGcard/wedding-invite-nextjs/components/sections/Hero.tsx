import Reveal from "../Reveal";
import Slide from "../Slide";
import Lantern from "../Lantern";
import Countdown from "../Countdown";
import AnimatedText from "../AnimatedText";
import { wedding as w } from "@/lib/wedding";

export default function Hero() {
  return (
    <Slide id="hero" tone="light" className="slide--hero" backdrop={w.images.hero}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hero__corner hero__corner--left" src={w.images.cornerAccent} alt="" aria-hidden="true" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hero__corner hero__corner--right" src={w.images.cornerAccent} alt="" aria-hidden="true" />
      <Lantern className="lantern--left" />
      <Lantern className="lantern--right" delay={2} />

      <Reveal><p className="eyebrow">The Summit · Two Hearts, One Palace</p></Reveal>
      <Reveal delay={0.12}>
        <h1 className="hero__names">
          {w.couple.groom.toUpperCase()}
          <span>weds</span>
          {w.couple.bride.toUpperCase()}
        </h1>
      </Reveal>
      <Reveal delay={0.24}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero__toran" src={w.images.toran} alt="" aria-hidden="true" />
        <p className="hero__date">{w.dates.label}</p>
        <p className="hero__venue">{w.venue.name}</p>
      </Reveal>
      <Reveal delay={0.36}>
        <Countdown />
      </Reveal>
      <AnimatedText as="p" className="hero__tagline" text="Counting the moments until we celebrate together" delay={0.3} stagger={0.08} />
    </Slide>
  );
}
