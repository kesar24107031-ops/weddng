"use client";
import { useRef, useState } from "react";
import { wedding } from "@/lib/wedding";

export default function MusicToggle() {
  const audio = useRef<HTMLAudioElement>(null);
  const [on, setOn] = useState(false);
  const toggle = async () => {
    const a = audio.current!;
    try { if (on) a.pause(); else await a.play(); setOn(!on); } catch { /* add /public/audio/rajasthani.mp3 */ }
  };
  return (
    <>
      <audio ref={audio} src={wedding.music} loop preload="none" />
      <button onClick={toggle} aria-label={on ? "Mute music" : "Play music"}
        className="fixed right-3.5 top-3.5 z-30 w-11 h-11 rounded-full border border-gold bg-indigo-royal/80 text-gold text-lg backdrop-blur">
        {on ? "🔊" : "🔇"}
      </button>
    </>
  );
}
