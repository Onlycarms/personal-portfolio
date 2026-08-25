"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ProjectDetailModal } from "@/components/ui/ProjectDetailModal";
import { afcProjects } from "@/data/projects";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <>
      <section id="projects" className="section-padding bg-transparent border-t border-black dark:border-slate-800 relative select-none">
        <div className="container-custom">
          
          {/* Section Header with "All Projects ➔" Headline Link */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 md:mb-16 gap-4">
            <div>
              <p className="text-sm uppercase tracking-wider font-semibold text-primary mb-2 font-primary">
                FEATURED WORK
              </p>
              <h2 className="section-title mb-0 font-primary font-bold text-dark dark:text-white">
                Explore My Top Creations
              </h2>
            </div>

            {/* Headline Link to All Projects */}
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 font-primary text-xs sm:text-sm font-bold tracking-widest text-black dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors uppercase group shrink-0 pb-1"
            >
              <span>All Projects</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </Link>
          </div>

          {/* Project Items Rows List (Stacked Border-to-Border Layout) */}
          <div className="border-t border-b border-black dark:border-slate-800">
            {afcProjects.map((project) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                onClick={() => handleOpenModal(project)}
                className="border-b last:border-b-0 border-black dark:border-slate-800 flex flex-col md:flex-row items-stretch justify-between group cursor-pointer overflow-hidden min-h-[300px] md:min-h-[360px]"
              >
                {/* Left Side: Content Area (Aligned Flush Left with Headline) */}
                <div className="w-full md:w-[56%] lg:w-[58%] py-6 sm:py-10 md:py-12 lg:py-14 pr-6 sm:pr-10 md:pr-12 lg:pr-14 pl-0 flex flex-col justify-between border-b md:border-b-0 md:border-r border-black dark:border-slate-800">
                  <div>
                    {/* Index Number & Category */}
                    <p className="font-primary text-xs sm:text-sm font-bold tracking-widest text-black dark:text-slate-400 uppercase mb-3">
                      {project.number} / {project.category}
                    </p>

                    {/* Bold Uppercase Project Title */}
                    <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold font-primary tracking-tight text-black dark:text-white uppercase mb-4 sm:mb-6 md:mb-8 leading-tight sm:leading-none group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  {/* Bottom Area: Tech Pills & View Details Link */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-6 mt-auto">
                    {/* Outline Tech Stack Pills (Non-interactive visual tags) */}
                    <div className="flex flex-wrap items-center gap-2 pointer-events-none select-none" data-no-sound="true">
                      {project.techStack.map((tech, idx) => (
                        <span
                          key={idx}
                          data-no-sound="true"
                          className="border border-black dark:border-slate-700 px-3 py-1 text-[11px] sm:text-xs font-primary font-bold tracking-wider uppercase text-black dark:text-slate-200 bg-transparent dark:bg-slate-800/60 pointer-events-none"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* View Details Link */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenModal(project);
                      }}
                      className="inline-flex items-center space-x-1.5 font-primary text-xs sm:text-sm font-bold uppercase tracking-widest text-black dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors cursor-pointer border-none bg-transparent p-0"
                    >
                      <span>VIEW DETAILS</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Right Side: Preview Image Container (Flush, Full Height, No Spaces) */}
                <div className="w-full md:w-[44%] lg:w-[42%] bg-gray-200 dark:bg-slate-800 relative min-h-[240px] md:min-h-full flex items-center justify-center overflow-hidden">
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
                      <div className="absolute inset-0 bg-slate-900/20 dark:bg-slate-900/40 group-hover:bg-blue-600/40 group-hover:backdrop-blur-[1.5px] transition-all duration-300 z-10" />

                      {/* Centered "VIEW PROJECT" White Outline Button on Hover */}
                      <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                        <span className="border-2 border-white text-white font-primary font-bold text-xs sm:text-sm tracking-widest px-6 py-3 uppercase opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 shadow-xl bg-black/20 backdrop-blur-xs">
                          VIEW PROJECT
                        </span>
                      </div>
                    </>
                  ) : (
                    /* Image Placeholder Slot */
                    <div className="w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 text-gray-400 font-primary text-xs text-center border-2 border-dashed border-gray-300/80 dark:border-slate-700 rounded m-4 bg-transparent">
                      <svg className="w-8 h-8 mb-2 text-gray-300 dark:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span className="font-semibold text-gray-400 dark:text-slate-500 tracking-wider">[ IMAGE PLACEHOLDER ]</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
