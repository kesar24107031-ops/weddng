"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { wedding as w, weddingEvents } from "@/lib/wedding";

type RsvpModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function RsvpModal({ isOpen, onClose }: RsvpModalProps) {
  const [guestName, setGuestName] = useState("");
  const [attending, setAttending] = useState("Joyfully accepting");
  const [guestCount, setGuestCount] = useState("2");
  const [selectedEvent, setSelectedEvent] = useState("All celebrations");
  const [note, setNote] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen, onClose]);

  const submitRsvp = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = [
      `Namaste! RSVP for ${w.couple.groom} weds ${w.couple.bride} (${w.dates.label} · ${w.venue.name})`,
      `Guest name: ${guestName.trim()}`,
      `Attendance: ${attending}`,
      `Number of guests: ${guestCount}`,
      `Functions: ${selectedEvent}`,
      note.trim() ? `Note: ${note.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    const url = `https://wa.me/${w.contact.whatsapp}?text=${encodeURIComponent(message)}`;
    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="rsvp-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.section
            className="rsvp-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="rsvp-modal-title"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
          >
            <button type="button" className="rsvp-modal__close" onClick={onClose} aria-label="Close RSVP form">
              ×
            </button>
            <p className="eyebrow">Your Presence Is Our Greatest Blessing</p>
            <h2 id="rsvp-modal-title" className="font-display text-[#5C0A1E] text-2xl text-center mt-2">
              Royal RSVP
            </h2>
            <p className="text-center mt-2">Share your attendance details for {w.venue.name}.</p>

            <form className="rsvp-form" onSubmit={submitRsvp}>
              <label>
                Guest or family name
                <input
                  required
                  value={guestName}
                  onChange={(event) => setGuestName(event.target.value)}
                  autoComplete="name"
                  placeholder="Your name"
                />
              </label>

              <fieldset>
                <legend>Attendance</legend>
                <div className="rsvp-form__choices">
                  {["Joyfully accepting", "Unable to attend"].map((choice) => (
                    <label className="rsvp-form__choice" key={choice}>
                      <input
                        type="radio"
                        name="attendance"
                        value={choice}
                        checked={attending === choice}
                        onChange={() => setAttending(choice)}
                      />
                      {choice}
                    </label>
                  ))}
                </div>
              </fieldset>

              <label>
                Number of guests
                <select value={guestCount} onChange={(event) => setGuestCount(event.target.value)}>
                  {[1, 2, 3, 4, 5, 6, 8, 10].map((count) => (
                    <option key={count} value={count}>{count} {count === 1 ? "guest" : "guests"}</option>
                  ))}
                </select>
              </label>

              <label>
                Functions
                <select value={selectedEvent} onChange={(event) => setSelectedEvent(event.target.value)}>
                  <option>All celebrations</option>
                  {weddingEvents.map((weddingEvent) => (
                    <option key={weddingEvent.title}>
                      {weddingEvent.title} · {weddingEvent.date} · {weddingEvent.time}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Arrival note or blessings <span>(optional)</span>
                <input value={note} onChange={(event) => setNote(event.target.value)} />
              </label>

              <button type="submit" className="rsvp-form__submit">Prepare RSVP on WhatsApp</button>
              {whatsappUrl && (
                <p className="rsvp-form__fallback">
                  If WhatsApp did not open, <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">continue to your prepared message</a>.
                </p>
              )}
            </form>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
