"use client";

import { useEffect, useRef, useState } from "react";
import { useStartAtBottom } from "@/hooks/useStartAtBottom";
import StoryPanel from "@/components/StoryPanel";
import Petals from "@/components/Petals";
import MusicToggle from "@/components/MusicToggle";
import InvitationOpening from "@/components/InvitationOpening";
import Hero from "@/components/sections/Hero";
import ThingsToKnow from "@/components/sections/ThingsToKnow";
import Events from "@/components/sections/Events";
import MeetCouple from "@/components/sections/MeetCouple";
import Base from "@/components/sections/Base";
import RsvpModal from "@/components/RsvpModal";

// DOM order = TOP -> BOTTOM of the tower. The page opens at the bottom.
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

  return (
    <>
      <div ref={contentRef} aria-hidden={!invitationOpen}>
        <Petals />
        <MusicToggle />
        <div className="split-layout mobile-story-layout">
          <StoryPanel />
          <main className="right-panel pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
            <Hero />
            <ThingsToKnow />
            <Events onOpenRsvp={() => setRsvpOpen(true)} />
            <MeetCouple />
            <Base onOpenRsvp={() => setRsvpOpen(true)} />
          </main>
        </div>
      </div>
      <InvitationOpening isOpen={!invitationOpen} onEnter={enterInvitation} />
      <RsvpModal isOpen={rsvpOpen} onClose={() => setRsvpOpen(false)} />
    </>
  );
}