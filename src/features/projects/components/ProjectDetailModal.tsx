"use client";

import { useState, useEffect, type SetStateAction } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type {
  ProjectDetailModalProps,
  ProjectImageItem,
} from "../types/project.types";

const FALLBACK_SLIDES: readonly ProjectImageItem[] = [
  { title: "Dashboard & Main Interface", type: "dashboard" },
  { title: "Interactive Features & Controls", type: "features" },
  { title: "Mobile & Responsive View", type: "mobile" },
];

export function ProjectDetailModal({
  project,
  isOpen,
  onClose,
  initialSlide = 0,
}: ProjectDetailModalProps) {
  const slideCount =
    Array.isArray(project?.images) && project.images.length > 0
      ? project.images.length
      : 3;
  const safeInitialSlide =
    typeof initialSlide === "number" &&
    initialSlide >= 0 &&
    initialSlide < slideCount
      ? initialSlide
      : 0;
  const modalKey = `${project?.id ?? "none"}:${safeInitialSlide}:${isOpen}`;

  const [slideState, setSlideState] = useState<{
    key: string;
    index: number;
  }>({
    key: modalKey,
    index: safeInitialSlide,
  });

  const activeSlide =
    slideState.key === modalKey ? slideState.index : safeInitialSlide;

  const setActiveSlide = (updater: SetStateAction<number>) => {
    setSlideState((prev) => {
      const current = prev.key === modalKey ? prev.index : safeInitialSlide;
      const next = typeof updater === "function" ? updater(current) : updater;
      return { key: modalKey, index: next };
    });
  };

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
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

  if (!isOpen || !project) return null;

  // Rich mock slides if custom images array is not provided
  const slides: readonly ProjectImageItem[] =
    project.images && project.images.length > 0
      ? project.images
      : FALLBACK_SLIDES;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 overflow-hidden bg-black/90 backdrop-blur-md">
        {/* Fullscreen Modal Container */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="relative w-full h-full bg-[#f8fafc] flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden"
        >
          {/* Details Panel: ORDER 1 on mobile & tablet portrait (comes first), ORDER 2 on desktop (right panel) */}
          <div className="w-full xl:w-[28%] order-1 xl:order-2 flex-shrink-0 bg-white p-6 sm:p-8 md:p-10 flex flex-col justify-between xl:h-full xl:overflow-y-auto relative z-20 border-b xl:border-b-0 xl:border-l border-gray-200">
            <div>
              {/* Header: Close Button at Top Right */}
              <div className="flex items-center justify-end mb-6 xl:mb-8">
                {/* Styled Close Button [X] */}
                <button
                  onClick={onClose}
                  className="w-10 h-10 rounded-full border border-gray-200 bg-gray-100/90 flex items-center justify-center text-gray-700 hover:text-black hover:bg-gray-200 transition-all cursor-pointer shadow-sm ml-auto"
                  aria-label="Close fullscreen modal"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              {/* Title */}
              <h2 className="text-2xl sm:text-3xl xl:text-4xl font-extrabold font-primary text-gray-900 tracking-tight uppercase leading-tight mb-4 xl:mb-6">
                {project.title}
              </h2>

              {/* Description Paragraph */}
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-secondary mb-6 xl:mb-8">
                {project.longDescription || project.description}
              </p>

              {/* Tech Stack List */}
              {project.techStack && (
                <div className="mb-6 xl:mb-8">
                  <h4 className="text-xs font-primary uppercase font-bold tracking-wider text-gray-400 mb-3">
                    TECH STACK &amp; ARCHITECTURE
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="bg-gray-100 text-gray-800 text-xs font-primary font-bold px-3 py-1 rounded-lg border border-gray-200 uppercase"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Action Button ("VISIT LIVE SITE") */}
            <div className="pt-4 xl:pt-6 border-t border-gray-100 mt-4 xl:mt-6 pb-2 xl:pb-0">
              {project.isUnderNDA ? (
                <div className="w-full bg-gray-100 text-gray-500 py-3.5 px-6 rounded-lg flex items-center justify-center font-primary font-bold text-xs sm:text-sm tracking-wider uppercase text-center italic border border-gray-200 select-none">
                  <span>UNDER NDA</span>
                </div>
              ) : project.isCurrentlyViewing ? (
                <div className="w-full bg-gray-100 text-gray-500 py-3.5 px-6 rounded-lg flex items-center justify-center font-primary font-bold text-xs sm:text-sm tracking-wider uppercase text-center italic border border-gray-200 select-none">
                  <span>CURRENTLY VIEWING</span>
                </div>
              ) : (
                <a
                  href={project.projectUrl || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-black text-white py-3.5 sm:py-4 px-6 rounded-full flex items-center justify-center space-x-2.5 hover:bg-neutral-800 transition-all shadow-md cursor-pointer font-primary font-bold text-sm tracking-wider uppercase text-center"
                >
                  <span>VISIT LIVE SITE</span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* Left Area: Clean Image Showcase Panel - ORDER 2 on mobile/tablet (comes after details), ORDER 1 on desktop (left panel) */}
          <div className="w-full xl:w-[72%] order-2 xl:order-1 flex-1 min-h-[360px] sm:min-h-[440px] md:min-h-[480px] xl:min-h-full xl:h-full bg-[#f8fafc] relative flex flex-col items-center justify-between p-4 sm:p-8 select-none">
            {/* Central Display Area with Hover Navigation Arrows */}
            <div className="w-full flex-1 flex items-center justify-center relative my-2 px-2 sm:px-4 group min-h-[280px] sm:min-h-[340px]">
              {/* Left Side Navigation Arrow (<) */}
              <button
                type="button"
                onClick={() =>
                  setActiveSlide((prev) =>
                    prev > 0 ? prev - 1 : slides.length - 1
                  )
                }
                className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-12 sm:h-12 rounded-lg bg-white text-gray-900 hover:bg-primary hover:text-white transition-colors duration-200 flex items-center justify-center cursor-pointer shadow-md border border-gray-200 outline-none"
                aria-label="Previous slide"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>

              {/* Right Side Navigation Arrow (>) */}
              <button
                type="button"
                onClick={() =>
                  setActiveSlide((prev) =>
                    prev < slides.length - 1 ? prev + 1 : 0
                  )
                }
                className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-12 sm:h-12 rounded-lg bg-white text-gray-900 hover:bg-primary hover:text-white transition-colors duration-200 flex items-center justify-center cursor-pointer shadow-md border border-gray-200 outline-none"
                aria-label="Next slide"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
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
                  className="w-full h-full max-h-[70vh] md:max-h-[82vh] bg-transparent border-0 shadow-none overflow-hidden flex items-center justify-center relative p-0"
                >
                  {(() => {
                    const currentSlide = slides[activeSlide];
                    const slideTitle =
                      typeof currentSlide === "object" && currentSlide !== null
                        ? currentSlide.title
                        : undefined;
                    const imageSrc =
                      typeof currentSlide === "string"
                        ? currentSlide
                        : currentSlide?.src ||
                          currentSlide?.url ||
                          currentSlide?.image;

                    if (imageSrc) {
                      return (
                        <div className="relative w-full h-[240px] sm:h-[340px] md:h-full">
                          <Image
                            src={imageSrc}
                            alt={slideTitle || project.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 70vw"
                            className="object-contain"
                            priority
                          />
                        </div>
                      );
                    }

                    return (
                      <div className="w-full h-full min-h-[200px] flex flex-col items-center justify-center p-8 text-center bg-gray-100 rounded-xl">
                        <p className="font-primary text-gray-500 font-bold">
                          {slideTitle || "Slide"}
                        </p>
                      </div>
                    );
                  })()}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Slide Dots */}
            <div className="flex items-center gap-1.5 py-3 z-20">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    activeSlide === idx
                      ? "w-6 bg-primary"
                      : "w-2 bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
