"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { afcProjects } from "../data/projects.data";
import type { Project } from "../types/project.types";
import { ProjectDetailModal } from "./ProjectDetailModal";
import { ProjectFolderCard } from "./ProjectFolderCard";

const folderGridVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
    },
  },
};

const folderItemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function FeaturedProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedSlide, setSelectedSlide] = useState<number>(0);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const handleOpenModal = (project: Project, slideIndex = 0) => {
    setSelectedProject(project);
    setSelectedSlide(slideIndex);
    setIsModalOpen(true);
  };

  return (
    <>
      <section
        id="projects"
        className="section-padding bg-transparent border-t border-slate-200/80 relative select-none"
      >
        <div className="container-custom">
          {/* Section Header with "All Projects ↗" Headline Link (Preserved) */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 md:mb-14 gap-4">
            <div>
              <p className="text-sm uppercase tracking-wider font-semibold text-primary mb-2 font-primary">
                FEATURED WORK
              </p>
              <h2 className="section-title mb-0 font-primary font-bold text-dark">
                Explore My Top Creations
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
          </div>

          {/* 3-Column Interactive Folder Showcase Grid */}
          <motion.div
            variants={folderGridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 xl:gap-x-10 items-stretch"
          >
            {afcProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={folderItemVariants}
                className="h-full flex"
              >
                <ProjectFolderCard
                  project={project}
                  onOpenProject={handleOpenModal}
                  variant="featured"
                />
              </motion.div>
            ))}
          </motion.div>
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
