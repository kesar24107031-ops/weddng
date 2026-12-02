"use client";
import { motion } from "framer-motion";
import Reveal from "../Reveal";
import Slide from "../Slide";
import AnimatedText from "../AnimatedText";
import PhotoCarousel from "../PhotoCarousel";
import { wedding as w } from "@/lib/wedding";

const EASE = [0.22, 1, 0.36, 1] as const;

// Light tan-beige slide (like the scrapbook paper) sitting above the dark courtyard. Text rises word by word; the scrapbook "pins" in.
export default function MeetCouple() {
  const monogram = `${w.couple.groom[0]} & ${w.couple.bride[0]}`;
  return (
    <Slide id="meet-couple" tone="light">
      <Reveal><p className="eyebrow">Level 1</p></Reveal>
      <AnimatedText as="p" className="invocation" text={w.invocation} delay={0.1} stagger={0.16} />
      <motion.span
        className="orn"
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, delay: 0.5, ease: EASE }}
      />
      <AnimatedText as="h2" className="slide__title" text="Meet the Bride & Groom" delay={0.5} stagger={0.12} />

      <motion.div
        initial={{ opacity: 0, y: 48, rotate: 4 }}
        whileInView={{ opacity: 1, y: 0, rotate: -1.5 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.2, ease: EASE }}
      >
        <PhotoCarousel photos={w.gallery} monogram={monogram} frameSrc={w.images.scrapbook} />
      </motion.div>

      <div className="note">
        <AnimatedText as="p" text={w.familyInvitation} stagger={0.035} />
        <Reveal delay={0.3}><p className="note__sign">— {w.couple.groom} &amp; {w.couple.bride}</p></Reveal>
      </div>
    </Slide>
  );
}
