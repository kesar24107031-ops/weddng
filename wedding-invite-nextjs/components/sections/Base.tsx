import { wedding as w } from "@/lib/wedding";

export default function Base({ onOpenRsvp }: { onOpenRsvp: () => void }) {
  return (
    <section
      id="base"
      className="base-courtyard text-center pt-14 pb-12 min-h-[100vh] flex flex-col justify-center"
    >
      <div className="base-courtyard-art" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/baraat-wide.png" alt="" />
      </div>
      <div className="base-courtyard-veil" aria-hidden="true" />
      <div className="base-content">
        <p className="event-stage__chapter">The royal courtyard · First stop</p>
        <span className="event-stage__ornament" aria-hidden="true">✦</span>
        <h2 className="font-display text-[#2A1A10] text-3xl mt-4">Baraat Welcome</h2>
        <p className="event-stage__datetime mt-4">
          11 December 2026 · Before the 4:30 PM pheras
        </p>
        <p className="font-serif text-xl leading-relaxed mt-4 text-[#4B3425]">
          Join the drumbeats as the royal baraat arrives, and welcome the couple with your blessings.
        </p>
        <p className="mt-3 text-sm text-[#4B3425]">{w.venue.name}</p>
        <p className="mt-3 text-sm text-[#4B3425]">{w.venue.address}</p>
        <a
          className="jharokha-route mt-4"
          href={w.venue.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          View Venue Route
        </a>
        <p className="mt-4 text-sm">
          <a
            className="text-[#5C0A1E] underline underline-offset-4"
            href={`mailto:${w.contact.email}`}
          >
            {w.contact.email}
          </a>
        </p>
        <div className="my-6 font-display text-[#7A571B] tracking-[0.14em] text-sm animate-bounce drop-shadow-[0_0_14px_rgba(212,175,55,.9)]">
          Scroll Up to Climb the Palace ↑
        </div>
        <div className="flex flex-wrap gap-3 justify-center">
          <button
            className="btn !bg-[#1fa855] !border-[#1fa855] !text-white"
            type="button"
            onClick={onOpenRsvp}
          >
            RSVP on WhatsApp
          </button>
          <a
            className="btn"
            href={w.contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            {w.hashtag}
          </a>
        </div>
        <p className="text-xs tracking-[0.22em] mt-8">{w.blessingSubtitle}</p>
        {/* Latest V2 peacock artwork is anchored at the very bottom of the courtyard. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="footer-peacock"
          src="/images/bottom-royal-peacock.png"
          alt="Royal Rajasthani peacock"
        />
      </div>
    </section>
  );
}