"use client";
import { motion } from "framer-motion";

export default function Lantern({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div className={`absolute w-4 h-6 rounded-md rounded-b-xl bg-[radial-gradient(#fff3b0,#F59E0B)] shadow-[0_0_22px_8px_rgba(245,158,11,.55)] ${className}`}
      animate={{ y: [0, -22, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }} />
  );
}
