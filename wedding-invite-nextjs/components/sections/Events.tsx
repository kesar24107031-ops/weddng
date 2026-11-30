"use client";

import { motion, useReducedMotion } from "framer-motion";
import { wedding as w, weddingEvents } from "@/lib/wedding";

function toSlug(title: string, fallbackIndex: number) {
  const cleaned = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return cleaned || `celebration-${fallbackIndex + 1}`;
}

export default function Events({ onOpenRsvp }: { onOpenRsvp: () => void }) {
  const shouldReduceMotion = useReducedMotion();
  const eventsList = Array.isArray(weddingEvents) ? weddingEvents : [];
  const floors = [...eventsList].reverse();

  return (
    <>
      {floors.map((event, index) => {
        const title = event.title || `Celebration ${index + 1}`;
        const slug = toSlug(title, index);
        const climbChapter = floors.length - index;
        const prevFloor = index > 0 ? floors[index - 1] : null;
        const nextFloor = index < floors.length - 1 ? floors[index + 1] : null;

        const nextUp = prevFloor
          ? `#event-${toSlug(prevFloor.title || `Celebration ${index}`, index - 1)}`
          : "#hero";

        const nextDown = nextFloor
          ? `#event-${toSlug(nextFloor.title || `Celebration ${index + 2}`, index + 1)}`
          : "#base";

        return (
          <motion.section
            key={`${slug}-${index}`}
            id={`event-${slug}`}
            className={`event-stage event-stage--${slug}`}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
            aria-labelledby={`event-${slug}-title`}
          >
            <div className="event-stage__content">
              <p className="event-stage__chapter">
                Palace level {climbChapter} · Celebration {climbChapter}
              </p>
              <span className="event-stage__ornament" aria-hidden="true">✦</span>
              <h2 id={`event-${slug}-title`} className="event-stage__title">
                {title}
              </h2>
              <p className="event-stage__datetime">
                {event.date}
                {event.date && event.time ? <span aria-hidden="true"> · </span> : null}
                {event.time}
              </p>
              <p className="event-stage__venue">{event.venue}</p>
              <p className="event-stage__description">{event.description}</p>
              <div className="event-stage__actions">
                {w.venue?.mapsUrl ? (
                  <a
                    className="event-stage__action event-stage__action--primary"
                    href={w.venue.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View route
                  </a>
                ) : null}
                <button className="event-stage__action" type="button" onClick={onOpenRsvp}>
                  RSVP
                </button>
                {w.contact?.instagram ? (
                  <a
                    className="event-stage__action"
                    href={w.contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {w.hashtag}
                  </a>
                ) : null}
              </div>
              <nav className="event-stage__navigation" aria-label={`${title} chapter navigation`}>
                <a href={nextUp}>Next celebration ↑</a>
                <a href={nextDown}>
                  {index === floors.length - 1 ? "Courtyard ↓" : "Previous celebration ↓"}
                </a>
              </nav>
            </div>
          </motion.section>
        );
      })}
    </>
  );
}