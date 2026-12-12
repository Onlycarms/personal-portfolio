"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { allProjects } from "../data/projects.data";
import type { Project } from "../types/project.types";
import { ProjectDetailModal } from "./ProjectDetailModal";

export function ProjectsArchive() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const handleOpenModal = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <>
      <div className="w-full pb-16 md:pb-0 flex flex-col min-h-screen">
        <main className="flex-1 pt-28 md:pt-32 lg:pt-36">
          <section className="section-padding !pt-6 !pb-12 bg-transparent relative select-none">
            <div className="container-custom">
              {/* Page Header */}
              <div className="mb-10 md:mb-16">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-primary text-dark tracking-tight mb-3">
                  PROJECTS
                </h1>
                <p className="text-sm sm:text-base text-gray-600 max-w-2xl font-secondary leading-relaxed">
                  Bringing ideas to life &mdash; A showcase of the UI/UX and
                  front-end work I&apos;ve built during my academic journey and
                  professional internships.
                </p>
              </div>

              {/* Project Items Rows List (Stacked Border-to-Border Layout) */}
              <div className="border-t border-b border-black">
                {allProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    onClick={() => handleOpenModal(project)}
                    className="border-b last:border-b-0 border-black flex flex-col md:flex-row items-stretch justify-between group cursor-pointer overflow-hidden min-h-[300px] md:min-h-[360px]"
                  >
                    {/* Left Side: Content Area (Aligned Flush Left with Headline) */}
                    <div className="w-full md:w-[56%] lg:w-[58%] py-6 sm:py-10 md:py-12 lg:py-14 pr-6 sm:pr-10 md:pr-12 lg:pr-14 pl-0 flex flex-col justify-between border-b md:border-b-0 md:border-r border-black">
                      <div>
                        {/* Index Number & Category */}
                        <p className="font-primary text-xs sm:text-sm font-bold tracking-widest text-black uppercase mb-3">
                          {project.number} / {project.category}
                        </p>

                        {/* Bold Uppercase Project Title */}
                        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold font-primary tracking-tight text-black uppercase mb-6 sm:mb-8 leading-none group-hover:text-blue-600 transition-colors">
                          {project.title}
                        </h2>
                      </div>

                      {/* Bottom Area: Tech Pills & View Details Link */}
                      <div className="flex flex-wrap items-center justify-between gap-4 pt-6 mt-auto">
                        {/* Outline Tech Stack Pills (Non-interactive visual tags) */}
                        <div className="flex flex-wrap items-center gap-2 pointer-events-none select-none">
                          {project.techStack.map((tech, idx) => (
                            <span
                              key={idx}
                              className="border border-black px-3 py-1 text-[11px] sm:text-xs font-primary font-bold tracking-wider uppercase text-black bg-transparent pointer-events-none"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {/* View Details Link */}
                        <button
                          type="button"
                          onClick={(e: MouseEvent<HTMLButtonElement>) => {
                            e.stopPropagation();
                            handleOpenModal(project);
                          }}
                          className="inline-flex items-center space-x-1.5 font-primary text-xs sm:text-sm font-bold uppercase tracking-widest text-black group-hover:text-blue-600 transition-colors cursor-pointer border-none bg-transparent p-0"
                        >
                          <span>VIEW DETAILS</span>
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
                        </button>
                      </div>
                    </div>

                    {/* Right Side: Preview Image Container (Flush, Full Height, No Spaces) */}
                    <div className="w-full md:w-[44%] lg:w-[42%] bg-gray-200 relative min-h-[240px] md:min-h-full flex items-center justify-center overflow-hidden">
                      {project.image ? (
                        <>
                          {/* Preview Image: Fills 100% Width & Height */}
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 42vw"
                            loading="lazy"
                            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          />

                          {/* Overlay: Default Subtle Grey -> Hover Slight Primary Blue Tint */}
                          <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-blue-600/40 group-hover:backdrop-blur-[1.5px] transition-all duration-300 z-10" />

                          {/* Centered "VIEW PROJECT" White Outline Button on Hover */}
                          <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                            <span className="border-2 border-white text-white font-primary font-bold text-xs sm:text-sm tracking-widest px-6 py-3 uppercase opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 shadow-xl bg-black/20 backdrop-blur-xs">
                              VIEW PROJECT
                            </span>
                          </div>
                        </>
                      ) : (
                        /* Image Placeholder Slot */
                        <div className="w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 text-gray-400 font-primary text-xs text-center border-2 border-dashed border-gray-300/80 rounded m-4 bg-transparent">
                          <svg
                            className="w-8 h-8 mb-2 text-gray-300"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.5"
                              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                          <span className="font-semibold text-gray-400 tracking-wider">
                            [ IMAGE PLACEHOLDER ]
                          </span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
