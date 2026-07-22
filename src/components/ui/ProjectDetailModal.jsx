"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function ProjectDetailModal({ project, isOpen, onClose }) {
  const [activeSlide, setActiveSlide] = useState(0);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  // Reset slide index when opening a new project
  useEffect(() => {
    if (project) {
      setActiveSlide(0);
    }
  }, [project]);

  if (!isOpen || !project) return null;

  // Rich mock slides if custom images array is not provided
  const slides = project.images && project.images.length > 0 ? project.images : [
    { title: "Dashboard & Main Interface", type: "dashboard" },
    { title: "Interactive Features & Controls", type: "features" },
    { title: "Mobile & Responsive View", type: "mobile" },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 overflow-hidden bg-black">
        {/* Fullscreen Modal Container (Instant Fade Appearance - No Slide or Pop) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="relative w-screen h-screen bg-[#0d0d0e] flex flex-col md:flex-row overflow-hidden"
        >
          {/* Left Area: Fullscreen Mockup Showcase */}
          <div className="w-full md:w-[70%] lg:w-[73%] h-[55vh] md:h-full bg-[#0d0d0e] relative flex flex-col items-center justify-between p-6 sm:p-10 select-none overflow-hidden border-b md:border-b-0 md:border-r border-gray-800/80">
            
            {/* Top Mockup Header Bar */}
            <div className="w-full flex items-center justify-between text-gray-400 text-xs font-mono mb-4 z-10">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
                <span className="ml-2 text-gray-500 font-sans text-xs hidden sm:inline-block">
                  {project.title} — Live Preview
                </span>
              </div>
              {/* Page/Slide Indicator Badge (matching X button border radius) */}
              <span className="bg-[#18181c] border border-gray-800 text-gray-300 px-3.5 py-1.5 rounded-lg text-[11px] font-mono font-semibold">
                Slide {activeSlide + 1} of {slides.length}
              </span>
            </div>

            {/* Central Mockup Display Canvas (with Soft Rounded Square Navigation Arrows) */}
            <div className="w-full flex-1 flex items-center justify-center relative my-2 px-2 sm:px-6">
              
              {/* Left Side Navigation Arrow (soft border radius matching X button) */}
              <button
                type="button"
                onClick={() => setActiveSlide((prev) => (prev > 0 ? prev - 1 : slides.length - 1))}
                className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-lg bg-[#18181c]/90 border border-gray-700/80 text-gray-300 hover:text-white hover:bg-[#222228] hover:border-gray-500 transition-all flex items-center justify-center cursor-pointer shadow-2xl backdrop-blur-md"
                aria-label="Previous slide"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>

              {/* Right Side Navigation Arrow (soft border radius matching X button) */}
              <button
                type="button"
                onClick={() => setActiveSlide((prev) => (prev < slides.length - 1 ? prev + 1 : 0))}
                className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-lg bg-[#18181c]/90 border border-gray-700/80 text-gray-300 hover:text-white hover:bg-[#222228] hover:border-gray-500 transition-all flex items-center justify-center cursor-pointer shadow-2xl backdrop-blur-md"
                aria-label="Next slide"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide}
                  initial={{ x: 60, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -60, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="w-full h-full max-h-[82vh] bg-[#141416] border border-gray-800/90 rounded-2xl p-6 sm:p-8 shadow-2xl flex flex-col justify-between overflow-hidden relative"
                >
                  {/* Mockup UI Bar */}
                  <div className="flex items-center justify-between border-b border-gray-800 pb-4 mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 flex items-center justify-center text-white text-xs font-bold shrink-0">
                        {project.iconSvg || "P"}
                      </div>
                      <div>
                        <div className="text-white text-sm font-bold font-mono leading-none">
                          {project.title}
                        </div>
                        <div className="text-gray-500 text-[11px] font-mono mt-1">
                          {slides[activeSlide]?.title || "System Matrix Interface"}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono uppercase bg-blue-500/20 text-blue-400 px-2.5 py-1 rounded-lg border border-blue-500/30">
                      LIVE SYSTEM
                    </span>
                  </div>

                  {/* Simulated Main Body Preview */}
                  <div className="flex-1 flex flex-col justify-center items-center text-center p-8 bg-[#1a1a1e] rounded-xl border border-gray-800/80 space-y-4 my-auto">
                    <div className="w-16 h-16 flex items-center justify-center text-2xl font-bold p-1">
                      {project.iconSvg ? project.iconSvg : "⚡"}
                    </div>
                    <h4 className="text-white font-mono font-bold text-xl max-w-md">
                      {project.title}
                    </h4>
                    <p className="text-gray-400 text-xs sm:text-sm max-w-lg leading-relaxed font-sans">
                      {project.description}
                    </p>
                  </div>

                  {/* Simulated Footer Status Bar */}
                  <div className="mt-4 pt-3 border-t border-gray-800/80 flex items-center justify-between text-[11px] font-mono text-gray-500">
                    <span className="flex items-center space-x-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                      <span>Cloud Connected</span>
                    </span>
                    <span>v2.4.0 — High Availability</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Slider Indicators Bar (matching soft rounded border-radius) */}
            <div className="z-10 mt-3 bg-[#18181c] border border-gray-800 px-4 py-2 rounded-lg flex items-center space-x-2.5">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2 transition-all duration-300 rounded-sm cursor-pointer ${
                    activeSlide === idx
                      ? "w-10 bg-primary shadow-sm shadow-primary/50"
                      : "w-6 bg-gray-700 hover:bg-gray-600"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

          </div>

          {/* Right Area: Fullscreen Side Panel */}
          <div className="w-full md:w-[30%] lg:w-[27%] h-auto md:h-full bg-white p-6 sm:p-10 flex flex-col justify-between overflow-y-auto relative z-20">
            
            <div>
              {/* Header: Close Button at Top Right */}
              <div className="flex items-start justify-between mb-8">
                <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-primary bg-blue-50 px-3 py-1 rounded-lg border border-blue-100">
                  {project.tag || "FEATURED PROJECT"}
                </span>

                {/* Styled Close Button [X] */}
                <button
                  onClick={onClose}
                  className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center text-gray-700 hover:text-black hover:bg-gray-100 hover:border-gray-400 transition-all cursor-pointer shadow-sm ml-auto"
                  aria-label="Close fullscreen modal"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              {/* Title */}
              <h2 className="text-3xl sm:text-4xl font-extrabold font-mono text-gray-900 tracking-tight uppercase leading-tight mb-6">
                {project.title}
              </h2>

              {/* Description Paragraph */}
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-sans mb-8">
                {project.longDescription || project.description}
              </p>

              {/* Tech Stack List */}
              {project.techStack && (
                <div className="mb-8">
                  <h4 className="text-xs font-mono uppercase font-bold tracking-wider text-gray-400 mb-3">
                    TECH STACK & ARCHITECTURE
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="bg-gray-100 text-gray-800 text-xs font-mono px-3 py-1 rounded-lg border border-gray-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Full-Width Action Button ("VISIT LIVE SITE") */}
            <div className="pt-6 border-t border-gray-100 mt-6">
              {project.isUnderNDA ? (
                <div className="w-full bg-gray-100 text-gray-500 py-3.5 px-6 rounded-lg flex items-center justify-center font-mono font-bold text-xs sm:text-sm tracking-wider uppercase text-center italic border border-gray-200 select-none">
                  <span>UNDER NDA</span>
                </div>
              ) : project.isCurrentlyViewing ? (
                <div className="w-full bg-gray-100 text-gray-500 py-3.5 px-6 rounded-lg flex items-center justify-center font-mono font-bold text-xs sm:text-sm tracking-wider uppercase text-center italic border border-gray-200 select-none">
                  <span>CURRENTLY VIEWING</span>
                </div>
              ) : (
                <a
                  href={project.projectUrl || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-black text-white py-4 px-6 rounded-none sm:rounded-lg flex items-center justify-center space-x-2.5 hover:bg-neutral-800 transition-all shadow-md cursor-pointer font-mono font-bold text-sm tracking-wider uppercase text-center"
                >
                  <span>VISIT LIVE SITE</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </a>
              )}
            </div>

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
