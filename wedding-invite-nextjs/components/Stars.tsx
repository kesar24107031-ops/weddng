"use client";
import { useEffect, useRef } from "react";

export default function Stars() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, cx = cv.getContext("2d")!;
    let stars: { x: number; y: number; r: number; p: number }[] = [], raf = 0;
    const size = () => {
      cv.width = innerWidth; cv.height = innerHeight;
      stars = Array.from({ length: 90 }, () => ({ x: Math.random() * cv.width, y: Math.random() * cv.height, r: Math.random() * 1.4 + 0.3, p: Math.random() * 6 }));
    };
    const draw = (t: number) => {
      cx.clearRect(0, 0, cv.width, cv.height);
      stars.forEach((s) => { cx.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(t / 1200 + s.p)); cx.fillStyle = "#fff3c4"; cx.beginPath(); cx.arc(s.x, s.y, s.r, 0, 7); cx.fill(); });
      raf = requestAnimationFrame(draw);
    };
    size(); addEventListener("resize", size); raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", size); };
  }, []);
  return <canvas ref={ref} className="fixed inset-0 -z-[1] pointer-events-none" />;
}
