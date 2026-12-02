"use client";
import { useRef, useState, type CSSProperties } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionStyle } from "framer-motion";
import { wedding as w } from "@/lib/wedding";

// Index used by CSS to stagger each text line's reveal (see .rv in globals.css).
const step = (i: number) => ({ "--i": i }) as CSSProperties;

function Puppet({ side }: { side: "bride" | "groom" }) {
  const isBride = side === "bride";
  return (
    <div className={`puppet puppet--${side}`} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={isBride ? w.images.puppetBride : w.images.puppetGroom} alt="" draggable={false} />
    </div>
  );
}

// Bottom slide. A tall track holds a sticky full-screen stage. Scrolling UP through the track
// drives --t from 0 to 1: the bride and groom puppets slide apart along the rail and the text fades in.
export default function Base({ onOpenRsvp }: { onOpenRsvp: () => void }) {
  const track = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const reveal = useTransform(scrollYProgress, (v) => 1 - v); // 0 at the very bottom of the page, 1 once scrolled up
  const [textLive, setTextLive] = useState(false);
  useMotionValueEvent(reveal, "change", (v) => setTextLive(v > 0.6));

  const stageStyle = ({ "--t": reduceMotion ? 1 : reveal }) as unknown as MotionStyle;
  const interactive = reduceMotion || textLive;

  return (
    <section id="base" ref={track} className="base" aria-labelledby="base-title">
      <motion.div className="base__stage" style={stageStyle} data-live={interactive}>
        <div className="base__bg" style={{ backgroundImage: `url(${w.images.mandala})` }} aria-hidden="true" />
        <div className="base__rail" aria-hidden="true" />
        <Puppet side="bride" />
        <Puppet side="groom" />

        <div className="base__content">
          <div className="base__card">
            <p className="chapter rv" style={step(0)}>The royal courtyard · First stop</p>
            <span className="ornament rv" style={step(0)} aria-hidden="true">✦</span>
            <h2 id="base-title" className="slide__title rv" style={step(1)}>Baraat Welcome</h2>
            <p className="event__datetime rv" style={step(2)}>11 December 2026 · Before the 4:30 PM pheras</p>
            <p className="event__description rv" style={step(3)}>
              Join the drumbeats as the royal baraat arrives, and welcome the couple with your blessings.
            </p>
            <div className="rv" style={step(4)}>
              <p className="card__line">{w.venue.name}</p>
              <p className="card__line">{w.venue.address}</p>
            </div>
            <div className="rv" style={step(5)}>
              <a className="pill pill--primary" href={w.venue.mapsUrl} target="_blank" rel="noopener noreferrer">View Venue Route</a>
              <p className="card__line">
                <a className="card__mail" href={`mailto:${w.contact.email}`}>{w.contact.email}</a>
              </p>
            </div>
            <div className="actions rv" style={step(6)}>
              <button className="pill pill--whatsapp" type="button" onClick={onOpenRsvp}>RSVP on WhatsApp</button>
              <a className="pill" href={w.contact.instagram} target="_blank" rel="noopener noreferrer">{w.hashtag}</a>
            </div>
            <p className="blessing rv" style={step(7)}>{w.blessingSubtitle}</p>
          </div>
        </div>

        <p className="base__cue">Scroll Up to Climb the Palace ↑</p>
      </motion.div>
    </section>
  );
}
