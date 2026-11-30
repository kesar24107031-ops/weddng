"use client";
import { useEffect, useState } from "react";
import { wedding } from "@/lib/wedding";

const pad = (n: number) => String(n).padStart(2, "0");
export default function Countdown() {
  const [t, setT] = useState<number | null>(null); // null until mounted → no hydration mismatch
  useEffect(() => {
    const target = new Date(wedding.dates.countdownTo).getTime();
    const tick = () => setT(Math.max(0, target - Date.now()));
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id);
  }, []);
  const v = t ?? 0;
  const parts = [["Days", Math.floor(v / 864e5)], ["Hours", Math.floor(v / 36e5) % 24], ["Mins", Math.floor(v / 6e4) % 60], ["Secs", Math.floor(v / 1e3) % 60]] as const;
  return (
    <div className="flex gap-2.5 justify-center my-6">
      {parts.map(([label, n]) => (
        <div key={label} className="flex-1 max-w-[82px] border border-gold rounded-t-2xl rounded-b-[40px] pt-3 pb-3.5 bg-indigo-royal/65">
          <b className="block font-display text-3xl text-gold">{pad(n)}</b>
          <small className="text-[0.62rem] tracking-[0.2em] uppercase">{label}</small>
        </div>
      ))}
    </div>
  );
}
