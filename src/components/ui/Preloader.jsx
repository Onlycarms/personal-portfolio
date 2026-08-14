"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Track preloader state across client-side navigation within the same session
let hasLoadedOnce = false;

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(() => !hasLoadedOnce);

  useEffect(() => {
    if (!isLoading) return;

    // Lock body scroll during preloader display
    document.body.style.overflow = "hidden";

    const duration = 1600; // Total loading time in ms
    const intervalTime = 20;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            hasLoadedOnce = true;
            setIsLoading(false);
            document.body.style.overflow = "unset";
          }, 200);
          return 100;
        }
        return Math.floor(next);
      });
    }, intervalTime);

    return () => {
      clearInterval(timer);
      document.body.style.overflow = "unset";
    };
  }, [isLoading]);

  if (!isLoading) return null;

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] bg-[#f5f7fa] text-[#333333] flex flex-col items-center justify-center p-6 select-none pointer-events-auto"
        >
          {/* Centered Minimal Container */}
          <div className="w-full max-w-[320px] sm:max-w-[420px] flex flex-col items-center">
            
            {/* Big Bold Uppercase Name */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#444444] font-primary uppercase mb-4 text-center">
              MARC CARMONA
            </h1>

            {/* Thin Accent Progress Bar with Digitalized Laser Light Effect */}
            <div className="w-full h-[2.5px] bg-[#e0e0e0] rounded-full overflow-hidden relative mb-2">
              <motion.div
                className="h-full bg-primary rounded-full relative overflow-hidden shadow-[0_0_8px_rgba(37,99,235,0.5)]"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              >
                {/* Digitalized Animated Laser Beam Light */}
                <motion.div
                  className="absolute top-0 bottom-0 w-16 bg-gradient-to-r from-transparent via-white/90 to-transparent"
                  animate={{ x: ["-100%", "400%"] }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                />
              </motion.div>
            </div>

            {/* Sub-label Row: Clean LOADING & Percentage */}
            <div className="w-full flex items-center justify-between font-mono text-[10px] sm:text-xs font-semibold tracking-widest text-[#777777] uppercase px-0.5">
              <span>LOADING</span>
              <span>{progress}%</span>
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
