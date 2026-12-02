"use client";

import { useEffect, useRef, useState } from "react";
import { wedding as w } from "@/lib/wedding";

export default function InvitationOpening({
  isOpen,
  onEnter,
}: {
  isOpen: boolean;
  onEnter: () => void;
}) {
  const [isOpening, setIsOpening] = useState(false);
  const openingTimer = useRef<number | null>(null);

  useEffect(() => () => {
    if (openingTimer.current !== null) window.clearTimeout(openingTimer.current);
  }, []);

  const startOpening = () => {
    if (isOpening) return;

    setIsOpening(true);
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1100;
    openingTimer.current = window.setTimeout(() => {
      openingTimer.current = null;
      onEnter();
    }, delay);
  };

  if (!isOpen) return null;

  return (
    <div
      className={`invitation-opening${isOpening ? " invitation-opening--opening" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="invitation-opening-title"
    >
      <video
        className="invitation-opening__video"
        src="/media/cover.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div className="invitation-opening__veil" aria-hidden="true" />
      <div
        className="invitation-opening__curtain invitation-opening__curtain--left"
        aria-hidden="true"
      />
      <div
        className="invitation-opening__curtain invitation-opening__curtain--right"
        aria-hidden="true"
      />

      <section className="invitation-opening__content">
        <p className="invitation-opening__invocation font-deva text-xl">{w.invocation}</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="invitation-opening__ganesha"
          src="/images/GANESHA-transparent.png"
          alt="Gold Ganesha"
        />
        <h1 id="invitation-opening-title" className="invitation-opening__names">
          {w.couple.groom.toUpperCase()} <span>weds</span> {w.couple.bride.toUpperCase()}
        </h1>
        <p className="invitation-opening__details">{w.dates.label}</p>
        <p className="invitation-opening__details">{w.venue.name}</p>
        <button
          type="button"
          className="invitation-opening__button"
          onClick={startOpening}
          disabled={isOpening}
        >
          Open the Invitation
        </button>
      </section>
    </div>
  );
}