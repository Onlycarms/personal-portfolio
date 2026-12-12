"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { afcProjects } from "../data/projects.data";
import type { Project } from "../types/project.types";
import { ProjectDetailModal } from "./ProjectDetailModal";
import { ProjectFolderCard } from "./ProjectFolderCard";

const CARD_SCROLL_WINDOWS: [number, number][] = [
  [0.1, 0.78],
  [0.18, 0.88],
  [0.26, 0.96],
];

const CARD_INITIAL_OFFSETS: number[] = [52, 68, 84];

export function FeaturedProjectsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedSlide, setSelectedSlide] = useState<number>(0);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Synchronized spring physics matching HeroSection for a continuous scroll handoff
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.96", "start 0.24"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    mass: 0.22,
  });

  const rawHeaderY = useTransform(smoothProgress, [0, 0.72], [40, 0]);
  const headerY = useTransform(rawHeaderY, (v: number) =>
    Math.abs(v) < 0.5 ? 0 : v
  );
  const headerOpacity = useTransform(smoothProgress, [0, 0.55], [0, 1]);

  const rawCard0Y = useTransform(
    smoothProgress,
    CARD_SCROLL_WINDOWS[0],
    [CARD_INITIAL_OFFSETS[0], 0]
  );
  const card0Y = useTransform(rawCard0Y, (v: number) =>
    Math.abs(v) < 0.5 ? 0 : v
  );
  const card0Opacity = useTransform(
    smoothProgress,
    [CARD_SCROLL_WINDOWS[0][0], CARD_SCROLL_WINDOWS[0][1] - 0.12],
    [0, 1]
  );

  const rawCard1Y = useTransform(
    smoothProgress,
    CARD_SCROLL_WINDOWS[1],
    [CARD_INITIAL_OFFSETS[1], 0]
  );
  const card1Y = useTransform(rawCard1Y, (v: number) =>
    Math.abs(v) < 0.5 ? 0 : v
  );
  const card1Opacity = useTransform(
    smoothProgress,
    [CARD_SCROLL_WINDOWS[1][0], CARD_SCROLL_WINDOWS[1][1] - 0.12],
    [0, 1]
  );

  const rawCard2Y = useTransform(
    smoothProgress,
    CARD_SCROLL_WINDOWS[2],
    [CARD_INITIAL_OFFSETS[2], 0]
  );
  const card2Y = useTransform(rawCard2Y, (v: number) =>
    Math.abs(v) < 0.5 ? 0 : v
  );
  const card2Opacity = useTransform(
    smoothProgress,
    [CARD_SCROLL_WINDOWS[2][0], CARD_SCROLL_WINDOWS[2][1] - 0.12],
    [0, 1]
  );

  const cardMotionStyles = [
    { y: card0Y, opacity: card0Opacity },
    { y: card1Y, opacity: card1Opacity },
    { y: card2Y, opacity: card2Opacity },
  ];

  const handleOpenModal = (project: Project, slideIndex = 0) => {
    setSelectedProject(project);
    setSelectedSlide(slideIndex);
    setIsModalOpen(true);
  };

  return (
    <>
      <section
        id="projects"
        ref={sectionRef}
        className="relative z-20 lg:-mt-20 xl:-mt-24 pt-12 sm:pt-16 lg:pt-18 pb-20 md:pb-32 scroll-mt-16 lg:scroll-mt-12 bg-transparent select-none"
      >
        <div className="container-custom relative z-10">
          {/* Section Header with "All Projects ↗" Headline Link */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { y: headerY, opacity: headerOpacity }
            }
            className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 md:mb-14 gap-4 will-change-transform"
          >
            <div>
              <p className="text-sm uppercase tracking-wider font-semibold text-primary mb-2 font-primary">
                FEATURED WORK
              </p>
              <h2 className="section-title mb-0 font-primary font-bold text-dark">
                EXPLORE MY TOP CREATION
              </h2>
            </div>

            {/* Headline Link to All Projects */}
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 font-primary text-xs sm:text-sm font-bold tracking-widest text-dark hover:text-primary transition-colors uppercase group shrink-0 pb-1"
            >
              <span>All Projects</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </Link>
          </motion.div>

          {/* 3-Column Interactive Folder Showcase Grid (Scroll-Linked Staggered Handoff) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 xl:gap-x-10 items-stretch">
            {afcProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                style={
                  prefersReducedMotion
                    ? undefined
                    : cardMotionStyles[idx] ?? cardMotionStyles[2]
                }
                className="h-full flex will-change-transform"
              >
                <ProjectFolderCard
                  project={project}
                  onOpenProject={handleOpenModal}
                  variant="featured"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        initialSlide={selectedSlide}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
