"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { wedding } from "@/lib/wedding";

// Any of these counts as the guest's first interaction; browsers block autoplay until one happens.
const GESTURES = ["pointerdown", "click", "touchstart", "touchend", "keydown", "wheel", "scroll"] as const;

export default function MusicToggle() {
  const audio = useRef<HTMLAudioElement>(null);
  const userPaused = useRef(false);
  const [on, setOn] = useState(false);

  const tryPlay = useCallback(() => {
    const a = audio.current;
    if (!a || userPaused.current || !a.paused) return;
    a.play().catch(() => {
      /* blocked until a real gesture; the listeners below retry */
    });
  }, []);

  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    a.loop = true;

    const unlock = (e: Event) => {
      if ((e.target as Element | null)?.closest?.("[data-music-toggle]")) return; // the button handles itself
      tryPlay();
    };
    const detach = () => GESTURES.forEach((g) => window.removeEventListener(g, unlock));
    const onPlay = () => {
      setOn(true);
      detach();
    };
    const onPause = () => setOn(false);

    a.addEventListener("play", onPlay);
    a.addEventListener("pause", onPause);
    GESTURES.forEach((g) => window.addEventListener(g, unlock, { passive: true }));
    tryPlay(); // succeeds when the browser allows autoplay

    return () => {
      detach();
      a.removeEventListener("play", onPlay);
      a.removeEventListener("pause", onPause);
    };
  }, [tryPlay]);

  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) {
      userPaused.current = false;
      a.play().catch(() => {});
    } else {
      userPaused.current = true;
      a.pause();
    }
  };

  return (
    <>
      <audio ref={audio} src={wedding.music} loop preload="auto" />
      <button
        type="button"
        data-music-toggle
        className="music-toggle"
        onClick={toggle}
        aria-pressed={on}
        aria-label={on ? "Turn music off" : "Turn music on"}
      >
        <span aria-hidden="true">{on ? "🔊" : "🔇"}</span>
        <span>{on ? "Music On" : "Music Off"}</span>
      </button>
    </>
  );
}
