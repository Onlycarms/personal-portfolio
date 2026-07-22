"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ProjectDetailModal } from "@/components/ui/ProjectDetailModal";

const initialProjects = [
  {
    id: "afc-website",
    tag: "ENTERPRISE WEBSITE",
    title: "Alternatives Food Corp | Website",
    description: "A dynamic 3D interactive website designed to revitalize their user experience.",
    longDescription: "Built the official web platform for Alternatives Food Corp, a dynamic 3D interactive website designed to revitalize their digital user experience and showcase their premier product offerings. Built with Next.js App Router, Tailwind CSS, Framer Motion, and Three.js 3D web graphics for an engaging enterprise web experience.",
    techStack: ["Next.js 15", "React 19", "Three.js", "Tailwind CSS", "Framer Motion"],
    iconBg: "bg-slate-900 text-white",
    iconSvg: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    projectUrl: "#",
  },
  {
    id: "afc-ticketing",
    tag: "INTERNAL SOLUTION",
    title: "AFC - Ticketing System",
    description: "A modernized internal ticketing solution that simplifies issue resolution and boosts operational efficiency.",
    longDescription: "A modernized internal ticketing solution engineered for Alternatives Food Corp. Built to streamline internal issue resolution, track IT & operational tickets, auto-assign support queues, and boost cross-departmental efficiency with real-time status updates.",
    techStack: ["Next.js 15", "TypeScript", "Prisma ORM", "PostgreSQL", "Tailwind CSS"],
    iconBg: "bg-blue-600 text-white",
    iconSvg: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 5v2" />
        <path d="M15 11v2" />
        <path d="M15 17v2" />
        <path d="M5 5h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 0 0-4V7a2 2 0 0 1 2-2z" />
      </svg>
    ),
    projectUrl: "#",
  },
  {
    id: "afc-ordering",
    tag: "WOFEX 2026",
    title: "Alternatives Digital Ordering Platform",
    description: "A seamless, user-centric platform designed to simplify the digital ordering process and enhance accessibility.",
    longDescription: "A seamless, user-centric digital ordering platform created for live showcase at WOFEX 2026. Designed to simplify product browsing, real-time cart customization, and instant order placement for trade exhibition visitors and B2B buyers.",
    techStack: ["React 19", "Next.js", "Tailwind CSS", "Framer Motion", "REST API"],
    iconBg: "bg-emerald-600 text-white",
    iconSvg: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    projectUrl: "#",
  }
];

export default function Projects() {
  const [slotCards, setSlotCards] = useState([
    initialProjects[0], // Left: AFC Website
    initialProjects[1], // Center: AFC Ticketing System (Front)
    initialProjects[2], // Right: Alternatives Digital Ordering Platform
  ]);

  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCardClick = (slotIndex) => {
    if (slotIndex === 1) return; // Already front and center

    // Directly swap the clicked background card with the front card (slot 1)
    setSlotCards((prev) => {
      const nextSlots = [...prev];
      const centerCard = nextSlots[1];
      nextSlots[1] = nextSlots[slotIndex];
      nextSlots[slotIndex] = centerCard;
      return nextSlots;
    });
  };

  const handleOpenProjectModal = (e, project) => {
    e.stopPropagation();
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  // Left card tucked more hidden under the center card (x: -38%, y: 38), Right card fanned out wider and lower (x: 56%, y: 82)
  const slotStyles = [
    {
      x: "-38%",
      y: 38,
      scale: 0.88,
      rotate: -10,
      zIndex: 10,
      opacity: 0.55,
      filter: "brightness(92%)",
      isCenter: false,
      hover: {
        x: "-44%",
        y: 22,
        rotate: -3,
        scale: 0.93,
        zIndex: 25,
        opacity: 1,
        filter: "brightness(100%)",
      }
    },
    {
      x: "0%",
      y: 0,
      scale: 1,
      rotate: 0,
      zIndex: 30,
      opacity: 1,
      filter: "brightness(100%)",
      isCenter: true,
      hover: {
        y: -16,
        scale: 1.03,
        rotate: 0,
        zIndex: 35,
      }
    },
    {
      x: "56%",
      y: 82,
      scale: 0.86,
      rotate: 14,
      zIndex: 15,
      opacity: 0.55,
      filter: "brightness(92%)",
      isCenter: false,
      hover: {
        x: "60%",
        y: 60,
        rotate: 4,
        scale: 0.92,
        zIndex: 25,
        opacity: 1,
        filter: "brightness(100%)",
      }
    },
  ];

  return (
    <>
      <section id="projects" className="section-padding bg-transparent border-t border-gray-100 overflow-hidden relative">
        {/* Decorative bottom-left ambient blue blush */}
        <div className="absolute bottom-24 left-24 md:left-36 w-80 h-80 bg-blue-500/08 rounded-full blur-3xl pointer-events-none -z-10"></div>

        <div className="container-custom">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24">
            <div>
              <p className="text-sm uppercase tracking-wider font-semibold text-primary mb-2">Featured Work</p>
              <h2 className="section-title mb-0">Explore My Top Creations</h2>
            </div>
            <Link
              href="/projects"
              scroll={true}
              className="inline-flex items-center space-x-1.5 text-xs md:text-sm uppercase tracking-widest font-mono font-bold text-gray-500 hover:text-primary transition-colors group mt-4 md:mt-0 cursor-pointer"
            >
              <span>ALL PROJECTS</span>
              <svg 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                className="transform group-hover:translate-x-1.5 transition-transform duration-300"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </Link>
          </div>

          {/* 3D Swap Stack */}
          <div className="relative w-full max-w-5xl mx-auto h-[500px] flex items-center justify-center">
            {slotCards.map((project, slotIndex) => {
              const style = slotStyles[slotIndex];

              return (
                <motion.div
                  key={project.id}
                  onClick={() => handleCardClick(slotIndex)}
                  animate={{
                    x: style.x,
                    y: style.y,
                    scale: style.scale,
                    rotate: style.rotate,
                    zIndex: style.zIndex,
                    opacity: style.opacity,
                    filter: style.filter,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 25,
                  }}
                  whileHover={style.hover}
                  className={`absolute w-[300px] sm:w-[360px] md:w-[400px] bg-white border border-gray-200/90 rounded-3xl p-6 sm:p-8 shadow-xl cursor-pointer select-none transition-shadow ${
                    style.isCenter ? "shadow-2xl shadow-gray-400/20 border-gray-300" : "hover:shadow-2xl"
                  }`}
                >
                  {/* Top Badge Tag */}
                  <div className="mb-6 flex items-center">
                    <span className="bg-[#18181b] text-white font-mono text-[11px] sm:text-xs px-3.5 py-1.5 rounded-full tracking-wider font-semibold inline-flex items-center space-x-1.5 shadow-sm">
                      <span className="text-gray-400 font-bold">&#123;</span>
                      <span>{project.tag}</span>
                      <span className="text-gray-400 font-bold">&#125;</span>
                    </span>
                  </div>

                  {/* Header: App Icon & Title */}
                  <div className="flex items-center space-x-4 mb-4">
                    <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl ${project.iconBg} flex items-center justify-center p-3 shadow-md shrink-0`}>
                      {project.iconSvg}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold font-mono text-gray-900 leading-tight">
                      {project.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8 font-normal min-h-[48px]">
                    {project.description}
                  </p>

                  {/* Action Button: View Project */}
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={(e) => handleOpenProjectModal(e, project)}
                      className="bg-black text-white px-5 py-2.5 rounded-xl flex items-center space-x-2.5 hover:bg-neutral-800 transition-colors shadow-sm cursor-pointer font-medium text-sm border-none outline-none"
                    >
                      <span>View Project</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 18l6-6-6-6" />
                      </svg>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Slot Navigation Indicators */}
          <div className="flex items-center justify-center space-x-3 mt-12">
            {slotCards.map((project, slotIndex) => (
              <button
                key={project.id}
                onClick={() => handleCardClick(slotIndex)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  slotIndex === 1
                    ? "w-8 bg-primary"
                    : "w-2.5 bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Position ${slotIndex + 1}`}
              />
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
