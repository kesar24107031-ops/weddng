"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import { useStartAtBottom } from "@/hooks/useStartAtBottom";
import Petals from "@/components/Petals";
import MusicToggle from "@/components/MusicToggle";
import InvitationOpening from "@/components/InvitationOpening";
import RsvpModal from "@/components/RsvpModal";
import Hero from "@/components/sections/Hero";
import ThingsToKnow from "@/components/sections/ThingsToKnow";
import Events from "@/components/sections/Events";
import MeetCouple from "@/components/sections/MeetCouple";
import Base from "@/components/sections/Base";

// DOM order = TOP -> BOTTOM of the palace. The page opens at the bottom (courtyard), guests scroll up.
export default function Page() {
  useStartAtBottom();
  const [invitationOpen, setInvitationOpen] = useState(false);
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    contentRef.current?.toggleAttribute("inert", !invitationOpen);
  }, [invitationOpen]);

  const enterInvitation = () => {
    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, root.scrollHeight);
    root.style.scrollBehavior = previousBehavior;
    setInvitationOpen(true);
  };

  const openRsvp = () => setRsvpOpen(true);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={contentRef} aria-hidden={!invitationOpen}>
        <Petals />
        <MusicToggle />
        <main className="slides">
          <Hero />
          <ThingsToKnow />
          <Events onOpenRsvp={openRsvp} />
          <MeetCouple />
          <Base onOpenRsvp={openRsvp} />
        </main>
      </div>
      <InvitationOpening isOpen={!invitationOpen} onEnter={enterInvitation} />
      <RsvpModal isOpen={rsvpOpen} onClose={() => setRsvpOpen(false)} />
    </MotionConfig>
  );
}
