"use client";
import { Fragment } from "react";
import { motion } from "framer-motion";

type Props = {
  text: string;
  as?: "h2" | "p";
  className?: string;
  /** "word" suits sentences; "char" suits short display titles. */
  split?: "word" | "char";
  /** Seconds before the first piece appears. */
  delay?: number;
  /** Seconds between pieces. */
  stagger?: number;
};

const EASE = [0.22, 1, 0.36, 1] as const;
const piece = {
  hidden: { opacity: 0, y: 14, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)" },
};

// Soft reveal: each word (or letter) rises out of a blur, once, when it scrolls into view.
// Words are split on spaces only, so Devanagari conjuncts stay intact.
export default function AnimatedText({ text, as = "p", className, split = "word", delay = 0, stagger = 0.07 }: Props) {
  const Tag = (as === "h2" ? motion.h2 : motion.p) as typeof motion.p;
  const words = text.split(" ");
  const item = (content: string, key: number) => (
    <motion.span key={key} className="aw" variants={piece} transition={{ duration: 0.9, ease: EASE }} aria-hidden="true">
      {content}
    </motion.span>
  );

  return (
    <Tag
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      transition={{ delayChildren: delay, staggerChildren: stagger }}
    >
      {words.map((word, wi) => (
        <Fragment key={wi}>
          <span className="aw-word">{split === "char" ? [...word].map((ch, ci) => item(ch, ci)) : item(word, 0)}</span>
          {wi < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
