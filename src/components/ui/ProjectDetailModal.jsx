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
          <div className="w-full md:w-[70%] lg:w-[73%] h-[60vh] md:h-full bg-[#f8fafc] relative flex flex-col items-center justify-between p-4 sm:p-8 select-none overflow-hidden border-b md:border-b-0 md:border-r border-gray-200">
            


            {/* Central Display Area with Hover Navigation Arrows */}
            <div className="w-full flex-1 flex items-center justify-center relative my-2 px-2 sm:px-4 group">
              
              {/* Left Side Navigation Arrow (<) - Fixed, Hover Triggered */}
              <button
                type="button"
                onClick={() => setActiveSlide((prev) => (prev > 0 ? prev - 1 : slides.length - 1))}
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-white text-gray-900 hover:bg-primary hover:text-white transition-colors duration-200 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer shadow-md border-none outline-none"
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
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-white text-gray-900 hover:bg-primary hover:text-white transition-colors duration-200 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer shadow-md border-none outline-none"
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
                            sizes="73vw"
                            loading="lazy"
                            className="object-contain rounded-md"
                          />
                        </div>
                      );
                    }

                    return (
                      <div className="flex-1 flex flex-col justify-center items-center text-center p-8 bg-white space-y-4 my-auto">
                        <div className="w-16 h-16 flex items-center justify-center text-2xl font-bold p-1">
                          {project.iconSvg ? project.iconSvg : "⚡"}
                        </div>
                        <h4 className="text-black font-primary font-bold text-xl max-w-md uppercase">
                          {project.title}
                        </h4>
                        <p className="text-gray-600 text-xs sm:text-sm max-w-lg leading-relaxed font-sans">
                          {project.description}
                        </p>
                      </div>
                    );
                  })()}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Slider Indicators */}
            <div className="z-10 mt-3 flex items-center justify-center space-x-3">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2.5 transition-all duration-300 rounded-full cursor-pointer border-none outline-none ${
                    activeSlide === idx
                      ? "w-8 bg-primary shadow-sm"
                      : "w-2.5 bg-gray-300 hover:bg-gray-400"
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
              <div className="flex items-center justify-end mb-8">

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
