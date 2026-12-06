"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { featuredTechStack } from "@/data/techStack";

const subscribeDesktop = (callback) => {
  const mql = window.matchMedia("(min-width: 1024px)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
};
const getDesktopSnapshot = () =>
  window.matchMedia("(min-width: 1024px)").matches;
const getDesktopServerSnapshot = () => false;

export default function Hero() {
  const [isTechHovered, setIsTechHovered] = useState(false);
  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getDesktopServerSnapshot
  );

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    mass: 0.22,
  });

  // Dismiss tech stack popover once scroll transition begins
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest > 0.04) {
      setIsTechHovered((prev) => (prev ? false : prev));
    }
  });

  // Phase 1 (0 -> ~0.34): Left, Right, and Giant Title scroll up & fade out first
  const leftY = useTransform(smoothProgress, [0, 0.34], [0, -260]);
  const leftOpacity = useTransform(
    smoothProgress,
    [0, 0.18, 0.34],
    [1, 0.85, 0]
  );

  const rightY = useTransform(smoothProgress, [0, 0.36], [0, -290]);
  const rightOpacity = useTransform(
    smoothProgress,
    [0, 0.2, 0.36],
    [1, 0.85, 0]
  );

  const titleY = useTransform(smoothProgress, [0, 0.32], [0, -220]);
  const titleOpacity = useTransform(
    smoothProgress,
    [0, 0.16, 0.32],
    [1, 0.82, 0]
  );

  const sidePointerEvents = useTransform(smoothProgress, (v) =>
    v > 0.28 ? "none" : "auto"
  );

  // Phase 2 (0.28 -> 0.95): Portrait stays delayed first, then lags & dissolves smoothly into About
  const rawPortraitDesktopY = useTransform(
    smoothProgress,
    [0, 0.28, 0.95],
    [0, -18, 135]
  );
  const portraitDesktopY = useTransform(rawPortraitDesktopY, (v) =>
    Math.abs(v) < 0.5 ? 0 : v
  );
  const portraitDesktopScale = useTransform(
    smoothProgress,
    [0, 0.28, 0.95],
    [1, 1, 0.97]
  );
  const portraitDesktopOpacity = useTransform(
    smoothProgress,
    [0, 0.32, 0.62, 0.92],
    [1, 1, 0.82, 0]
  );

  // Subtle delayed portrait lag on mobile/tablet without trapping vertical stack
  const rawPortraitMobileY = useTransform(smoothProgress, [0, 0.6], [0, 55]);
  const portraitMobileY = useTransform(rawPortraitMobileY, (v) =>
    Math.abs(v) < 0.5 ? 0 : v
  );

  const animateDesktop = isDesktop && !prefersReducedMotion;

  const handleSeeProjectsClick = (e) => {
    e.preventDefault();
    const projectsSection = document.getElementById("projects");
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative w-full flex flex-col lg:h-[138svh]"
    >
      {/* =================================================================== */}
      {/* Visual Hero Stage (Pinned on lg+ for smooth two-phase handoff)      */}
      {/* =================================================================== */}
      <div className="relative w-full flex flex-col pt-20 sm:pt-24 lg:pt-0 lg:sticky lg:top-0 lg:min-h-[680px] lg:h-[100svh] lg:max-h-[1280px] lg:overflow-hidden lg:justify-between">
        {/* Portrait + Fade Veil + Single H1 (grouped below lg, unboxed via lg:contents on lg+) */}
        <div className="relative w-full overflow-hidden pt-2 lg:contents">
          {/* Centered Delayed Portrait Layer (z-10) */}
          <motion.div
            style={
              animateDesktop
                ? {
                    y: portraitDesktopY,
                    scale: portraitDesktopScale,
                    opacity: portraitDesktopOpacity,
                  }
                : !prefersReducedMotion
                  ? { y: portraitMobileY }
                  : undefined
            }
            className="relative flex justify-center pointer-events-none select-none lg:absolute lg:inset-x-0 lg:bottom-0 lg:z-10"
          >
            <div className="relative aspect-square w-[min(104vw,480px)] sm:w-[min(92vw,560px)] md:w-[min(84vw,640px)] -mt-10 sm:-mt-12 lg:mt-0 lg:w-[min(82vw,110svh)] xl:w-[min(78vw,111svh)] 2xl:w-[min(76vw,111svh)] lg:max-w-[1320px]">
              <Image
                src="/marc-carmona-full.webp"
                alt="Marc Carmona"
                fill
                priority
                unoptimized
                decoding="sync"
                className="object-contain object-bottom"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,1) 58%, rgba(0,0,0,0.45) 80%, rgba(0,0,0,0) 98%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,1) 58%, rgba(0,0,0,0.45) 80%, rgba(0,0,0,0) 98%)",
                }}
              />
            </div>
          </motion.div>

          {/* Soft bottom fade veil to keep dark/blue title crisp over dark suit */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-36 lg:h-48 xl:h-56 z-20 bg-gradient-to-t from-[var(--background)] via-[var(--background)]/80 to-transparent"
          />

          {/* Giant Hero Title Layered In Front of Portrait (z-30) — Scrolls Up First */}
          <motion.div
            style={
              animateDesktop
                ? { y: titleY, opacity: titleOpacity }
                : undefined
            }
            className="absolute inset-x-0 bottom-1 z-30 px-5 sm:px-8 will-change-transform lg:relative lg:inset-auto lg:order-2 lg:w-full lg:px-12 xl:px-16 lg:pb-6 xl:pb-8 pointer-events-none select-none"
          >
            <h1 className="font-primary font-extrabold tracking-tight leading-[0.95] lg:leading-[0.94] text-[2.05rem] sm:text-[2.75rem] md:text-[3.35rem] lg:text-[clamp(3.25rem,5.5vw,6.5rem)]">
              <span className="text-dark block">DESIGNING IN CODE</span>
              <span className="text-primary block">
                ENGINEERING SEAMLESS PRODUCT
              </span>
            </h1>
          </motion.div>
        </div>

        {/* Left Role Column & Right Intro/CTA/Stats Column — Scroll Up First */}
        <div className="relative z-40 lg:order-1 lg:flex-1 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 lg:gap-8 w-full px-5 sm:px-8 lg:px-12 xl:px-16 pt-5 pb-8 lg:pt-20 lg:pb-8 xl:pb-12 lg:pointer-events-none">
          {/* Left Column: Role Headline */}
          <motion.div
            style={
              animateDesktop
                ? {
                    y: leftY,
                    opacity: leftOpacity,
                    pointerEvents: sidePointerEvents,
                  }
                : undefined
            }
            className="pointer-events-auto will-change-transform lg:max-w-[250px] xl:max-w-[310px] 2xl:max-w-[360px] text-left"
          >
            <p className="font-primary font-bold text-dark text-lg sm:text-xl md:text-2xl lg:text-[1.85rem] xl:text-[2.3rem] 2xl:text-[2.5rem] leading-snug lg:leading-[1.12] tracking-tight">
              Code-First{" "}
              <br className="hidden lg:inline" />
              UI/UX based{" "}
              <br className="hidden lg:inline" />
              in Bulacan, PH
            </p>
          </motion.div>

          {/* Right Column: Intro Bio + Arrow-in-Circle CTA + Socials + Stacked Stats */}
          <motion.div
            style={
              animateDesktop
                ? {
                    y: rightY,
                    opacity: rightOpacity,
                    pointerEvents: sidePointerEvents,
                  }
                : undefined
            }
            className="pointer-events-auto will-change-transform max-w-xl lg:max-w-[270px] xl:max-w-[340px] 2xl:max-w-[380px] text-left lg:ml-auto"
          >
              <p className="text-slate-600 text-sm sm:text-base lg:text-[13px] xl:text-[15px] leading-relaxed font-secondary mb-5 lg:mb-6">
                Hi, I&apos;m Marc Carmona, a UX &amp; Product Engineer
                specializing in code-first UI/UX. As an Interaction Architect
                and Rapid Prototyper, I turn user journeys directly into fast,
                production-ready digital products.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  onClick={handleSeeProjectsClick}
                  className="group inline-flex items-center gap-3 rounded-full bg-primary hover:bg-primary-dark text-white p-1.5 pr-6 lg:pr-7 font-primary font-semibold text-sm lg:text-[15px] shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer"
                >
                  <span className="w-8 h-8 lg:w-9 lg:h-9 rounded-full bg-white text-primary flex items-center justify-center shrink-0">
                    <svg
                      className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform duration-200"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14" />
                      <path d="M13 5l7 7-7 7" />
                    </svg>
                  </span>
                  <span>See My Projects</span>
                </a>

                {/* Social Links */}
                <div className="flex items-center gap-2.5">
                  <a
                    href="https://github.com/Onlycarms"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-slate-300/90 bg-white/80 backdrop-blur-xs flex items-center justify-center text-slate-600 hover:text-primary hover:border-primary transition-colors"
                    aria-label="GitHub Profile"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                    </svg>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/marc-joseph-carmona"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-slate-300/90 bg-white/80 backdrop-blur-xs flex items-center justify-center text-slate-600 hover:text-primary hover:border-primary transition-colors"
                    aria-label="LinkedIn Profile"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Stacked Stats Under See My Projects CTA */}
              <div className="flex flex-col items-start gap-6 lg:gap-7 xl:gap-8 mt-7 pt-6 border-t border-slate-200/80 w-full">
                {/* Stat 1: <1 Year Experience (Routes to /experience) */}
                <Link
                  href="/experience"
                  className="text-left group cursor-pointer select-none inline-flex flex-col"
                >
                  <h3 className="text-xl sm:text-2xl xl:text-[1.65rem] font-bold text-dark group-hover:text-primary transition-colors duration-300 leading-none mb-1.5 font-primary">
                    &lt;1
                  </h3>
                  <p className="text-slate-500 group-hover:text-slate-900 text-xs xl:text-[13px] font-medium transition-colors font-secondary leading-tight">
                    Year Experience
                  </p>
                </Link>

                {/* Stat 2: 5+ Projects Completed (Routes to /projects) */}
                <Link
                  href="/projects"
                  className="text-left group cursor-pointer select-none inline-flex flex-col"
                >
                  <h3 className="text-xl sm:text-2xl xl:text-[1.65rem] font-bold text-dark group-hover:text-primary transition-colors duration-300 leading-none mb-1.5 font-primary">
                    5+
                  </h3>
                  <p className="text-slate-500 group-hover:text-slate-900 text-xs xl:text-[13px] font-medium transition-colors font-secondary leading-tight">
                    Projects Completed
                  </p>
                </Link>

                {/* Stat 3: 15+ Tools & Technologies (Hover Popover) */}
                <div
                  onClick={() => setIsTechHovered((prev) => !prev)}
                  onMouseEnter={() => setIsTechHovered(true)}
                  onMouseLeave={() => setIsTechHovered(false)}
                  className="text-left group cursor-default select-none relative inline-flex flex-col"
                >
                  {isTechHovered && (
                    <div className="absolute bottom-full mb-3 left-0 z-50 bg-white border border-gray-200 p-3 sm:p-4 rounded-xl shadow-xl pointer-events-auto w-[260px] sm:w-[290px]">
                      {/* Decorative pointer arrow */}
                      <div className="absolute -bottom-2 left-6 w-4 h-4 bg-white border-r border-b border-gray-200 rotate-45" />

                      <div className="text-[10px] font-primary font-bold uppercase tracking-widest text-gray-500 mb-2.5 px-0.5 flex items-center border-b border-gray-100 pb-1.5 whitespace-nowrap">
                        <span>TECH STACK</span>
                      </div>

                      {/* Text Badges / Pills list */}
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 py-1">
                        {featuredTechStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md border border-gray-200 bg-gray-50 font-secondary text-xs font-medium text-gray-700 shadow-xs"
                          >
                            {tech}
                          </span>
                        ))}
                        <span className="px-2.5 py-1 rounded-md border border-dashed border-gray-300 bg-transparent font-secondary text-xs font-medium text-gray-400">
                          + more
                        </span>
                      </div>
                    </div>
                  )}

                  <h3 className="text-xl sm:text-2xl xl:text-[1.65rem] font-bold text-dark group-hover:text-primary transition-colors duration-300 leading-none mb-1.5 font-primary">
                    15+
                  </h3>
                  <p className="text-slate-500 group-hover:text-slate-900 text-xs xl:text-[13px] font-medium transition-colors font-secondary leading-tight">
                    Tools &amp; Technologies
                  </p>
                </div>
              </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

