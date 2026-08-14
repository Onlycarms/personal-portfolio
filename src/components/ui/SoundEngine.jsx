"use client";

import { useEffect } from "react";
import { playHoverSound, playClickSound, unlockAudio } from "@/lib/sound";

export function SoundEngine() {
  useEffect(() => {
    // 1. Immediately unlock browser Web Audio API on first user gesture
    const handleUnlock = () => {
      unlockAudio();
    };

    window.addEventListener("pointerdown", handleUnlock, { passive: true });
    window.addEventListener("click", handleUnlock, { passive: true });
    window.addEventListener("keydown", handleUnlock, { passive: true });
    window.addEventListener("touchstart", handleUnlock, { passive: true });
    window.addEventListener("mousemove", handleUnlock, { once: true, passive: true });

    // 2. Interactive elements selector
    const interactiveSelector = "button, a, [role='button'], .cursor-pointer, input, select, textarea, [data-interactive]";

    let currentInteractive = null;

    const handleMouseOver = (e) => {
      // Ignore elements explicitly marked with data-no-sound
      if (e.target.closest("[data-no-sound='true']")) {
        return;
      }

      const target = e.target.closest(interactiveSelector);

      if (!target) {
        currentInteractive = null;
        return;
      }

      // If we are still moving within the same interactive container or its children, DO NOT re-trigger
      if (currentInteractive && (currentInteractive === target || currentInteractive.contains(target))) {
        return;
      }

      // We have entered a new interactive element
      currentInteractive = target;
      playHoverSound();
    };

    const handleMouseOut = (e) => {
      if (!currentInteractive) return;
      const related = e.relatedTarget;
      // If the mouse has moved completely outside the current interactive element
      if (!related || !currentInteractive.contains(related)) {
        currentInteractive = null;
      }
    };

    const handleClick = (e) => {
      if (e.target.closest("[data-no-sound='true']")) {
        return;
      }
      const target = e.target.closest(interactiveSelector);
      if (target) {
        playClickSound();
      }
    };

    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.addEventListener("mouseout", handleMouseOut, { passive: true });
    document.addEventListener("click", handleClick, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", handleUnlock);
      window.removeEventListener("click", handleUnlock);
      window.removeEventListener("keydown", handleUnlock);
      window.removeEventListener("touchstart", handleUnlock);
      window.removeEventListener("mousemove", handleUnlock);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      document.removeEventListener("click", handleClick);
    };
  }, []);

  return null;
}
