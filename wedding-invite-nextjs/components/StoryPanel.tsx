"use client";

import { ChangeEvent, useEffect, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";

export default function StoryPanel() {
  const [isCompactViewport, setIsCompactViewport] = useState(false);
  const [climbProgress, setClimbProgress] = useState(0);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 24, mass: 0.35 });

  const climbY = useTransform(progress, [0, 1], isCompactViewport ? [0, -22] : [18, -130]);
  const climbScale = useTransform(progress, [0, 1], isCompactViewport ? [1, 1.02] : [1.02, 1.08]);
  const startOpacity = useTransform(progress, [0.68, 0.82, 1], [0, 0.35, 1]);
  const waitingOpacity = useTransform(progress, [0.58, 0.68, 0.78, 0.88], [0, 1, 1, 0]);
  const climbOpacity = useTransform(progress, [0.32, 0.42, 0.52, 0.62], [0, 1, 1, 0]);
  const coupleOpacity = useTransform(progress, [0, 0.18, 0.30], [1, 1, 0]);
  const coupleScale = useTransform(progress, [0, 0.32], [1.11, 1.04]);
  const coupleY = useTransform(progress, [0, 0.32], [0, 18]);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setClimbProgress(Math.round((1 - value) * 100));
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1023px)");
    const updateViewport = () => setIsCompactViewport(mediaQuery.matches);
    updateViewport();
    mediaQuery.addEventListener("change", updateViewport);

    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);

  useEffect(() => {
    setClimbProgress(Math.round((1 - scrollYProgress.get()) * 100));
  }, [scrollYProgress]);

  const scrubClimb = (event: ChangeEvent<HTMLInputElement>) => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const previousBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, maxScroll * (1 - Number(event.target.value) / 100));
    document.documentElement.style.scrollBehavior = previousBehavior;
  };

  return (
    <aside className="story-panel" aria-label="Royal palace wedding story">
      <motion.div className="story-image" style={{ opacity: startOpacity }}>
        <img src="/images/strt.jpg" alt="Groom standing at the palace courtyard ready to climb" />
      </motion.div>
      <motion.div className="story-image" style={{ opacity: waitingOpacity }}>
        <img src="/images/waiting.png" alt="The bride waiting in the palace jharokha" />
      </motion.div>
      <motion.div
        className="story-image story-climbing"
        style={{ y: climbY, scale: climbScale, opacity: climbOpacity }}
      >
        <img src="/images/climbing.png" alt="The groom climbing the palace with a marigold garland" />
        <motion.div className="groom-sway" />
      </motion.div>
      <motion.div
        className="story-image"
        style={{ opacity: coupleOpacity, y: coupleY, scale: coupleScale }}
      >
        <img src="/images/meet.png" alt="The bride and groom reunited on the palace balcony" />
      </motion.div>
      <div className="story-vignette" />
      <div className="story-petal-burst" aria-hidden="true" />
      <label className="story-scrubber">
        <span className="story-scrubber__label">Courtyard</span>
        <input
          type="range"
          min="0"
          max="100"
          step="1"
          value={climbProgress}
          onChange={scrubClimb}
          aria-label="Scrub the groom's climb from the courtyard to the summit"
          aria-valuetext={`${climbProgress}% of the climb`}
        />
        <span className="story-scrubber__label">Summit</span>
      </label>
    </aside>
  );
}