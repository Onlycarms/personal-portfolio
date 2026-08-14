"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ProjectDetailModal } from "@/components/ui/ProjectDetailModal";

const projectsList = [
  {
    id: "afc-website",
    number: "01",
    category: "ENTERPRISE WEBSITE",
    tag: "ENTERPRISE WEBSITE",
    title: "ALTERNATIVES FOOD CORP",
    description: "A dynamic 3D interactive website designed to revitalize their user experience.",
    longDescription: "Built the official web platform for Alternatives Food Corp, a dynamic 3D interactive website designed to revitalize their digital user experience and showcase their premier product offerings. Built with Next.js App Router, Tailwind CSS, Framer Motion, and Three.js 3D web graphics for an engaging enterprise web experience.",
    techStack: ["NEXT.JS", "REACT", "THREE.JS", "TAILWIND"],
    projectUrl: "#",
    image: null,
  },
  {
    id: "afc-ticketing",
    number: "02",
    category: "INTERNAL SOLUTION",
    tag: "INTERNAL SOLUTION",
    title: "AFC TICKETING SYSTEM",
    description: "A modernized internal ticketing solution that simplifies issue resolution and boosts operational efficiency.",
    longDescription: "A modernized internal ticketing solution engineered for Alternatives Food Corp. Built to streamline internal issue resolution, track IT & operational tickets, auto-assign support queues, and boost cross-departmental efficiency with real-time status updates.",
    techStack: ["NEXT.JS", "TYPESCRIPT", "POSTGRESQL", "TAILWIND"],
    projectUrl: "#",
    image: null,
  },
  {
    id: "afc-ordering",
    number: "03",
    category: "DIGITAL ORDERING PLATFORM",
    tag: "DIGITAL ORDERING PLATFORM",
    title: "ALTERNATIVES DIGITAL ORDERING",
    description: "A seamless, user-centric platform designed to simplify the digital ordering process and enhance accessibility.",
    longDescription: "A seamless, user-centric digital ordering platform created for live showcase at WOFEX 2026. Designed to simplify product browsing, real-time cart customization, and instant order placement for trade exhibition visitors and B2B buyers.",
    techStack: ["REACT", "NEXT.JS", "TAILWIND", "REST API"],
    projectUrl: "#",
    image: null,
  },
  {
    id: "jobpinas",
    number: "04",
    category: "JOB PLATFORM",
    tag: "INTERNSHIP PROJECT",
    title: "JOBPINAS",
    description: "Job Matching Platform · Front-end Developer",
    longDescription: "Jobpinas is a job matching platform developed during internship, focusing on front-end development, responsive UI, and streamlined candidate workflows.",
    techStack: ["REACT", "TAILWIND", "LARAVEL"],
    projectUrl: "https://jobpinas.com/",
    image: "/jobpinas-project/landing.png",
    images: [
      { title: "Landing Page", src: "/jobpinas-project/landing.png" },
      { title: "Job Search", src: "/jobpinas-project/job-search.png" },
      { title: "KPI Admin Dashboard", src: "/jobpinas-project/kpi-admin.png" },
      { title: "Authentication Login", src: "/jobpinas-project/login.png" },
      { title: "Support Admin Panel", src: "/jobpinas-project/support-admin.png" },
    ],
  },
  {
    id: "bellsoft-design",
    number: "05",
    category: "FIGMA PROTOTYPE",
    tag: "FIGMA PROTOTYPE",
    title: "BELLSOFT DESIGN",
    description: "Company Website Design · UI/UX Designer",
    longDescription: "Company website UI/UX design and interactive high-fidelity prototype crafted in Figma for Bellsoft Design.",
    techStack: ["FIGMA", "UI/UX", "PROTOTYPE"],
    projectUrl: "https://www.figma.com/design/n8EU03Kg7f2iOPwyIc7jDo/Bellsoft-Global-Design?node-id=261-38&p=f",
    image: "/bellsoft-project/Hero-section.png",
    images: [
      { title: "Hero Section", src: "/bellsoft-project/Hero-section.png" },
      { title: "Figma Structure 1", src: "/bellsoft-project/figma-structure-1.png" },
      { title: "Figma Structure 2", src: "/bellsoft-project/figma-structure-2.png" },
    ],
  },
  {
    id: "maverick-racing",
    number: "06",
    category: "E-COMMERCE PROJECT",
    tag: "E-COMMERCE PROJECT",
    title: "MAVERICK RACING",
    description: "Transaction Processing System · UI/UX Design, Front-end Developer",
    longDescription: "An e-commerce transaction processing platform for racing gear and checkout workflow optimization.",
    techStack: ["NEXT.JS", "TAILWIND"],
    projectUrl: "#",
    image: null,
  },
  {
    id: "e-silangan",
    number: "07",
    category: "CAPSTONE PROJECT",
    tag: "CAPSTONE PROJECT",
    title: "E-SILANGAN",
    description: "Patient Management System · UI/UX Design, Front-end Developer",
    longDescription: "Healthcare capstone project focusing on patient management, medical records, and appointment tracking prototyped in FlutterFlow.",
    techStack: ["FLUTTERFLOW", "UI/UX"],
    projectUrl: "#",
    image: null,
  },
  {
    id: "gellines-restaurant",
    number: "08",
    category: "SIA PROJECT",
    tag: "GELLINE'S RESTAURANT",
    title: "GELLINE'S RESTAURANT",
    description: "Online Ordering System · UI/UX Design, Full-stack Developer",
    longDescription: "An online ordering platform created as a Systems Integration & Architecture (SIA) project, handling online menus, order queues, and customer management.",
    techStack: ["NEXT.JS", "TAILWIND"],
    projectUrl: "#",
    image: null,
  },
  {
    id: "garage-music-studio",
    number: "09",
    category: "SIA PROJECT",
    tag: "GARAGE MUSIC STUDIO",
    title: "GARAGE MUSIC STUDIO",
    description: "Music Studio Booking Platform · UI/UX Design, Front-end Developer",
    longDescription: "A studio reservation platform for music practice rooms, equipment rental scheduling, and booking management.",
    techStack: ["NEXT.JS", "TAILWIND"],
    projectUrl: "#",
    image: null,
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <>
      <section id="projects" className="section-padding bg-transparent border-t border-black relative select-none">
        <div className="container-custom">
          
          {/* Section Header */}
          <div className="mb-12 md:mb-16">
            <p className="text-sm uppercase tracking-wider font-semibold text-primary mb-2 font-primary">
              FEATURED WORK
            </p>
            <h2 className="section-title mb-0 font-primary font-bold text-dark">
              Explore My Top Creations
            </h2>
          </div>

          {/* Project Items Rows List */}
          <div className="divide-y divide-black/80 border-t border-black">
            {projectsList.map((project) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                onClick={() => handleOpenModal(project)}
                className="py-10 md:py-14 flex flex-col md:flex-row items-stretch justify-between gap-8 group cursor-pointer"
              >
                {/* Left Side: Content Area */}
                <div className="w-full md:w-[56%] flex flex-col justify-between pr-0 md:pr-4">
                  <div>
                    {/* Index Number & Category */}
                    <p className="font-primary text-xs sm:text-sm font-bold tracking-widest text-black uppercase mb-3">
                      {project.number} / {project.category}
                    </p>

                    {/* Bold Uppercase Project Title */}
                    <h3 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-primary tracking-tight text-black uppercase mb-6 sm:mb-8 leading-none group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  {/* Bottom Area: Tech Pills & View Details Link */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
                    {/* Outline Tech Stack Pills */}
                    <div className="flex flex-wrap items-center gap-2">
                      {project.techStack.map((tech, idx) => (
                        <span
                          key={idx}
                          className="border border-black px-3 py-1 text-[11px] sm:text-xs font-primary font-bold tracking-wider uppercase text-black bg-transparent"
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
                      className="inline-flex items-center space-x-1.5 font-primary text-xs sm:text-sm font-bold uppercase tracking-widest text-black group-hover:text-blue-600 transition-colors cursor-pointer border-none bg-transparent p-0"
                    >
                      <span>VIEW DETAILS</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Right Side: Preview Image Container Slot */}
                <div className="w-full md:w-[44%] bg-transparent border border-black/20 rounded-lg overflow-hidden min-h-[220px] sm:min-h-[260px] md:min-h-[300px] flex items-center justify-center relative group-hover:border-black/50 transition-colors">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    /* Image Placeholder Slot for User to provide later */
                    <div className="w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 text-gray-400 font-primary text-xs text-center border-2 border-dashed border-gray-300/80 rounded m-4 bg-transparent">
                      <svg className="w-8 h-8 mb-2 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span className="font-semibold text-gray-400 tracking-wider">[ IMAGE PLACEHOLDER ]</span>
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
