"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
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
          {/* Left Area: Clean Image Showcase Panel */}
          <div className="w-full md:w-[70%] lg:w-[73%] h-[60vh] md:h-full bg-[#f8fafc] dark:bg-slate-950 relative flex flex-col items-center justify-between p-4 sm:p-8 select-none overflow-hidden border-b md:border-b-0 md:border-r border-gray-200 dark:border-slate-800">
            


            {/* Central Display Area with Hover Navigation Arrows */}
            <div className="w-full flex-1 flex items-center justify-center relative my-2 px-2 sm:px-4 group">
              
              {/* Left Side Navigation Arrow (<) - Fixed, Hover Triggered */}
              <button
                type="button"
                onClick={() => setActiveSlide((prev) => (prev > 0 ? prev - 1 : slides.length - 1))}
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white hover:bg-primary hover:text-white dark:hover:bg-primary transition-colors duration-200 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer shadow-md border border-gray-200 dark:border-slate-700 outline-none"
                aria-label="Previous slide"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>

              {/* Right Side Navigation Arrow (>) - Fixed, Hover Triggered */}
              <button
                type="button"
                onClick={() => setActiveSlide((prev) => (prev < slides.length - 1 ? prev + 1 : 0))}
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white hover:bg-primary hover:text-white dark:hover:bg-primary transition-colors duration-200 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer shadow-md border border-gray-200 dark:border-slate-700 outline-none"
                aria-label="Next slide"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-full max-h-[82vh] bg-transparent border-0 shadow-none overflow-hidden flex items-center justify-center relative p-0"
                >
                  {(() => {
                    const currentSlide = slides[activeSlide];
                    const imageSrc = typeof currentSlide === "string" ? currentSlide : (currentSlide?.src || currentSlide?.url || currentSlide?.image);

                    if (imageSrc) {
                      return (
                        <div className="relative w-full h-full">
                          <Image
                            src={imageSrc}
                            alt={currentSlide?.title || project.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 70vw"
                            className="object-contain"
                            priority
                          />
                        </div>
                      );
                    }

                    return (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gray-100 dark:bg-slate-900 rounded-xl">
                        <p className="font-mono text-gray-500 dark:text-gray-400 font-bold">{currentSlide?.title || "Slide"}</p>
                      </div>
                    );
                  })()}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Slide Dots */}
            <div className="flex items-center gap-1.5 py-2 z-20">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    activeSlide === idx ? "w-6 bg-primary" : "w-2 bg-gray-300 dark:bg-slate-700 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

          </div>

          {/* Right Area: Fullscreen Side Panel */}
          <div className="w-full md:w-[30%] lg:w-[27%] h-auto md:h-full bg-white dark:bg-slate-900 p-6 sm:p-10 flex flex-col justify-between overflow-y-auto relative z-20">
            
            <div>
              {/* Header: Close Button at Top Right */}
              <div className="flex items-center justify-end mb-8">

                {/* Styled Close Button [X] */}
                <button
                  onClick={onClose}
                  className="w-10 h-10 rounded-lg border border-gray-300 dark:border-slate-700 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800 transition-all cursor-pointer shadow-sm ml-auto"
                  aria-label="Close fullscreen modal"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              {/* Title */}
              <h2 className="text-3xl sm:text-4xl font-extrabold font-mono text-gray-900 dark:text-white tracking-tight uppercase leading-tight mb-6">
                {project.title}
              </h2>

              {/* Description Paragraph */}
              <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed font-sans mb-8">
                {project.longDescription || project.description}
              </p>

              {/* Tech Stack List */}
              {project.techStack && (
                <div className="mb-8">
                  <h4 className="text-xs font-mono uppercase font-bold tracking-wider text-gray-400 dark:text-gray-400 mb-3">
                    TECH STACK & ARCHITECTURE
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-gray-200 text-xs font-mono px-3 py-1 rounded-lg border border-gray-200 dark:border-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Full-Width Action Button ("VISIT LIVE SITE") */}
            <div className="pt-6 border-t border-gray-100 dark:border-slate-800 mt-6">
              {project.isUnderNDA ? (
                <div className="w-full bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-gray-400 py-3.5 px-6 rounded-lg flex items-center justify-center font-mono font-bold text-xs sm:text-sm tracking-wider uppercase text-center italic border border-gray-200 dark:border-slate-700 select-none">
                  <span>UNDER NDA</span>
                </div>
              ) : project.isCurrentlyViewing ? (
                <div className="w-full bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-gray-400 py-3.5 px-6 rounded-lg flex items-center justify-center font-mono font-bold text-xs sm:text-sm tracking-wider uppercase text-center italic border border-gray-200 dark:border-slate-700 select-none">
                  <span>CURRENTLY VIEWING</span>
                </div>
              ) : (
                <a
                  href={project.projectUrl || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-black dark:bg-primary text-white py-4 px-6 rounded-none sm:rounded-lg flex items-center justify-center space-x-2.5 hover:bg-neutral-800 dark:hover:bg-primary-dark transition-all shadow-md cursor-pointer font-mono font-bold text-sm tracking-wider uppercase text-center"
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
