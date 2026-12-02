"use client";
import { useEffect, useState } from "react";
import { wedding } from "@/lib/wedding";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Countdown() {
  const [remaining, setRemaining] = useState<number | null>(null); // null until mounted, avoids hydration mismatch

  useEffect(() => {
    const target = new Date(wedding.dates.countdownTo).getTime();
    const tick = () => setRemaining(Math.max(0, target - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const ms = remaining ?? 0;
  const parts: [string, number][] = [
    ["Days", Math.floor(ms / 864e5)],
    ["Hours", Math.floor(ms / 36e5) % 24],
    ["Mins", Math.floor(ms / 6e4) % 60],
    ["Secs", Math.floor(ms / 1e3) % 60],
  ];

  return (
    <div className="countdown" role="timer" aria-label="Countdown to the first celebration">
      {parts.map(([label, value]) => (
        <div key={label} className="countdown__cell">
          <b>{pad(value)}</b>
          <small>{label}</small>
        </div>
      ))}
    </div>
  );
}
