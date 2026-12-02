"use client";

import { useLayoutEffect } from "react";

// Opens the page at the very bottom (courtyard) so the guest climbs UP.
export function useStartAtBottom() {
  useLayoutEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }

    const go = () => {
      const root = document.documentElement;
      const previousBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      window.scrollTo(0, root.scrollHeight);
      root.style.scrollBehavior = previousBehavior;
    };

    go();
    const frame = requestAnimationFrame(go);
    const t = setTimeout(go, 300);
    window.addEventListener("load", go);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(t);
      window.removeEventListener("load", go);
    };
  }, []);
}