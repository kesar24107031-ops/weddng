"use client";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

// Golden marigold garland that fills as you climb; the groom marker rides it up.
export default function ClimbRail() {
  const { scrollYProgress } = useScroll(); // 0 = top, 1 = bottom
  const climb = useSpring(useTransform(scrollYProgress, (v) => 1 - v), { stiffness: 120, damping: 24 });
  const height = useTransform(climb, (v) => `${v * 100}%`);
  const bottom = useTransform(climb, (v) => `${6 + v * 88}%`);
  return (
    <div className="fixed left-1.5 inset-y-0 w-9 z-20 pointer-events-none">
      <div className="absolute left-[15px] top-[6%] bottom-[6%] w-1 rounded bg-gold/20">
        <motion.div style={{ height }} className="absolute bottom-0 w-full rounded shadow-[0_0_12px_#F59E0B]
          bg-[repeating-linear-gradient(#F59E0B_0_10px,#D4AF37_10px_14px,#9B1B30_14px_18px)]" />
      </div>
      <motion.div style={{ bottom }} className="absolute -left-px w-9 h-9 rounded-full bg-indigo-royal border-2 border-gold
        grid place-items-center translate-y-1/2 shadow-[0_0_14px_#D4AF37]">
        <svg viewBox="0 0 24 24" className="w-6 h-6"><circle cx="12" cy="7" r="4" fill="#F59E0B" />
          <path d="M8 4q4-4 8 0" stroke="#9B1B30" strokeWidth="3" fill="none" /><path d="M5 22q0-9 7-9t7 9z" fill="#D4AF37" /></svg>
      </motion.div>
    </div>
  );
}
