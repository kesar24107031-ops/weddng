"use client";
import { motion } from "framer-motion";

export default function Lantern({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.span
      className={`lantern ${className}`.trim()}
      aria-hidden="true"
      animate={{ y: [0, -18, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}
    />
  );
}
