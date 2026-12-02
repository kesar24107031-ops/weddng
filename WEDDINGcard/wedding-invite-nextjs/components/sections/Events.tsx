import type { CSSProperties } from "react";
import Reveal from "../Reveal";
import Slide from "../Slide";
import AnimatedText from "../AnimatedText";
import { wedding as w, weddingEvents } from "@/lib/wedding";

const slugify = (text: string) => text.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

// Rendered in reverse so scrolling UP the palace follows the celebration timeline.
// Tones alternate dark / light, counted up from the courtyard: Meet (light) sits right below Mehendi (dark).
export default function Events({ onOpenRsvp }: { onOpenRsvp: () => void }) {
  const floors = [...weddingEvents].reverse();
  const ids = floors.map((event) => `event-${slugify(event.title)}`);
  const backdrops = w.images.eventBackdrops;

  return (
    <>
      {floors.map((event, index) => {
        const chapter = floors.length - index;
        const isFirstFloor = index === floors.length - 1;
        const tone = chapter % 2 === 1 ? "dark" : "light";
        const tilt = chapter % 2 === 1 ? "-.7deg" : ".7deg";
        const up = index > 0 ? `#${ids[index - 1]}` : "#hero";
        const down = isFirstFloor ? "#base" : `#${ids[index + 1]}`;

        return (
          <Slide key={ids[index]} id={ids[index]} tone={tone} className="slide--event" backdrop={backdrops[index % backdrops.length]}>
            <div className="paper" style={{ "--tilt": tilt } as CSSProperties}>
              <Reveal>
                <p className="chapter">Palace level {chapter} · Celebration {chapter}</p>
                <span className="ornament" aria-hidden="true">✦</span>
              </Reveal>
              <AnimatedText as="h2" className="event__title" text={event.title} split="char" delay={0.15} stagger={0.07} />
              <Reveal delay={0.5}>
                <p className="event__datetime">{event.date} <span aria-hidden="true">·</span> {event.time}</p>
                <p className="event__venue">{event.venue}</p>
              </Reveal>
              <AnimatedText as="p" className="event__description" text={event.description} delay={0.7} stagger={0.03} />
              <Reveal delay={1}>
                <div className="actions">
                  <a className="pill pill--primary" href={w.venue.mapsUrl} target="_blank" rel="noopener noreferrer">View route</a>
                  <button className="pill" type="button" onClick={onOpenRsvp}>RSVP</button>
                  <a className="pill" href={w.contact.instagram} target="_blank" rel="noopener noreferrer">{w.hashtag}</a>
                </div>
                <nav className="event__nav" aria-label={`${event.title} chapter navigation`}>
                  <a href={up}>Next celebration ↑</a>
                  <a href={down}>{isFirstFloor ? "Courtyard ↓" : "Previous celebration ↓"}</a>
                </nav>
              </Reveal>
            </div>
          </Slide>
        );
      })}
    </>
  );
}
