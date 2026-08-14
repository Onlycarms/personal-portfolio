"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ProjectDetailModal } from "@/components/ui/ProjectDetailModal";

const featuredProjects = [
  {
    id: "afc-website",
    badge: "#1 ENTERPRISE WEBSITE",
    tag: "ENTERPRISE WEBSITE",
    title: "Alternatives Food Corp | Website",
    description: "A dynamic 3D interactive website designed to revitalize their user experience.",
    longDescription: "Built the official web platform for Alternatives Food Corp, a dynamic 3D interactive website designed to revitalize their digital user experience and showcase their premier product offerings. Built with Next.js App Router, Tailwind CSS, Framer Motion, and Three.js 3D web graphics for an engaging enterprise web experience.",
    techStack: ["Next.js 15", "React 19", "Three.js", "Tailwind CSS", "Framer Motion"],
    iconBg: "bg-transparent",
    iconSvg: (
      <img src="/afc-logo.svg" alt="AFC Logo" className="w-full h-full object-contain" />
    ),
    projectUrl: "#",
    featuredIn: ["3D Web Showcase", "Corporate Design PH"],
  },
  {
    id: "afc-ticketing",
    badge: "#1 INTERNAL SOLUTION",
    tag: "INTERNAL SOLUTION",
    title: "AFC - Ticketing System",
    description: "A modernized internal ticketing solution that simplifies issue resolution and boosts operational efficiency.",
    longDescription: "A modernized internal ticketing solution engineered for Alternatives Food Corp. Built to streamline internal issue resolution, track IT & operational tickets, auto-assign support queues, and boost cross-departmental efficiency with real-time status updates.",
    techStack: ["Next.js 15", "TypeScript", "Prisma ORM", "PostgreSQL", "Tailwind CSS"],
    iconBg: "bg-transparent",
    iconSvg: (
      <img src="/afc-logo.svg" alt="AFC Logo" className="w-full h-full object-contain" />
    ),
    projectUrl: "#",
    featuredIn: ["Enterprise System", "Operational Excellence"],
  },
  {
    id: "afc-ordering",
    badge: "USED AT WOFEX 2026",
    tag: "WOFEX 2026",
    title: "Alternatives Digital Ordering Platform",
    description: "A seamless, user-centric platform designed to simplify the digital ordering process and enhance accessibility.",
    longDescription: "A seamless, user-centric digital ordering platform created for live showcase at WOFEX 2026. Designed to simplify product browsing, real-time cart customization, and instant order placement for trade exhibition visitors and B2B buyers.",
    techStack: ["React 19", "Next.js", "Tailwind CSS", "Framer Motion", "REST API"],
    iconBg: "bg-transparent",
    iconSvg: (
      <img src="/afc-logo.svg" alt="AFC Logo" className="w-full h-full object-contain" />
    ),
    projectUrl: "#",
    featuredIn: ["WOFEX 2026 Expo", "Digital Ordering Tech"],
  },
];

const otherProjects = [
  {
    id: "jobpinas",
    title: "Jobpinas",
    tag: "INTERNSHIP PROJECT",
    category: "INTERNSHIP PROJECT",
    description: "Job Matching Platform · Front-end Developer",
    longDescription: "Jobpinas is a job matching platform developed during internship, focusing on front-end development, responsive UI, and streamlined candidate workflows.",
    techStack: ["React.js", "Tailwind CSS"],
    projectUrl: "#",
  },
  {
    id: "bellsoft-design",
    title: "Bellsoft Design",
    tag: "FIGMA PROTOTYPE",
    category: "FIGMA PROTOTYPE",
    description: "Company Website Design · UI/UX Designer",
    longDescription: "Company website UI/UX design and interactive high-fidelity prototype crafted in Figma for Bellsoft Design.",
    techStack: ["Figma"],
    projectUrl: "#",
  },
  {
    id: "metacom-assessment",
    title: "Metacom Assessment",
    tag: "INTERNSHIP TASK",
    category: "INTERNSHIP TASK",
    description: "Assessment Platform · UI/UX Designer, Front-end Developer",
    longDescription: "An assessment and evaluation platform designed and built during internship for Metacom candidate assessments.",
    techStack: ["React.js", "Tailwind CSS"],
    projectUrl: null,
    isUnderNDA: true,
  },
  {
    id: "maverick-racing",
    title: "Maverick Racing",
    tag: "E-COMMERCE PROJECT",
    category: "E-COMMERCE PROJECT",
    description: "Transaction Processing System · UI/UX Design, Front-end Developer",
    longDescription: "An e-commerce transaction processing platform for racing gear and checkout workflow optimization.",
    techStack: ["Next.js", "Tailwind CSS"],
    projectUrl: "#",
  },
  {
    id: "e-silangan",
    title: "E-Silangan",
    tag: "CAPSTONE PROJECT",
    category: "CAPSTONE PROJECT",
    description: "Patient Management System · UI/UX Design, Front-end Developer",
    longDescription: "Healthcare capstone project focusing on patient management, medical records, and appointment tracking prototyped in FlutterFlow.",
    techStack: ["FlutterFlow"],
    projectUrl: "#",
  },
  {
    id: "gellines-restaurant",
    title: "Gelline's Restaurant",
    tag: "SIA PROJECT",
    category: "SIA PROJECT",
    description: "Online Ordering System · UI/UX Design, Full-stack Developer",
    longDescription: "An online ordering platform created as a Systems Integration & Architecture (SIA) project, handling online menus, order queues, and customer management.",
    techStack: ["Next.js", "Tailwind CSS"],
    projectUrl: "#",
  },
  {
    id: "garage-music-studio",
    title: "Garage Music Studio",
    tag: "SIA PROJECT",
    category: "SIA PROJECT",
    description: "Music Studio Booking Platform · UI/UX Design, Front-end Developer",
    longDescription: "A studio reservation platform for music practice rooms, equipment rental scheduling, and booking management.",
    techStack: ["Next.js", "Tailwind CSS"],
    projectUrl: "#",
  },
  {
    id: "interactive-portfolio",
    title: "Interactive Portfolio",
    tag: "SAMPLE",
    category: "SAMPLE",
    description: "Sample Portfolio · Front-end Developer",
    longDescription: "An interactive portfolio application demonstrating front-end animations, interactive web layouts, and modern Next.js design elements.",
    techStack: ["Next.js", "Tailwind CSS"],
    projectUrl: null,
    isCurrentlyViewing: true,
  },
  {
    id: "personal-portfolio",
    title: "Personal Portfolio",
    tag: "CURRENTLY USING",
    category: "CURRENTLY USING",
    description: "Personal Portfolio · Front-end Developer",
    longDescription: "Personal portfolio website built with Next.js App Router and Tailwind CSS, showcasing professional experience and featured project case studies.",
    techStack: ["Next.js", "Tailwind CSS"],
    projectUrl: "#",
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
      <section id="projects" className="section-padding bg-transparent relative">
        {/* Ambient background glow */}
        <div className="absolute bottom-24 left-24 md:left-36 w-80 h-80 bg-blue-500/08 rounded-full blur-3xl pointer-events-none -z-10"></div>

        <div className="container-custom">
          {/* Section Header */}
          <div className="mb-12 md:mb-16">
            <p className="text-xs sm:text-sm uppercase tracking-widest font-mono font-semibold text-primary mb-3">
              FEATURED & ALL PROJECTS
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-mono text-gray-900 tracking-tight mb-4">
              Products &amp; Platforms I&apos;ve Built
            </h2>
            <p className="text-gray-600 text-sm sm:text-base max-w-2xl leading-relaxed font-normal">
              Products and platforms I&apos;ve designed and shipped — spanning enterprise web platforms, internal systems, digital ordering tools, and client platforms.
            </p>
          </div>

          {/* Featured Top Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {featuredProjects.map((project) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Badge */}
                  <div className="mb-4 flex items-center">
                    <span className="bg-[#18181b] text-white font-mono text-[10px] sm:text-[11px] px-3 py-1 rounded-full tracking-wider font-semibold inline-flex items-center space-x-1.5 shadow-sm">
                      <span className="text-gray-400 font-bold">&#123;</span>
                      <span>{project.badge}</span>
                      <span className="text-gray-400 font-bold">&#125;</span>
                    </span>
                  </div>

                  {/* Header: App Icon & Title */}
                  <div className="flex items-center space-x-3.5 mb-3">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center shrink-0">
                      {project.iconSvg}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold font-mono text-gray-900 leading-tight">
                      {project.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="bg-gray-100 text-gray-700 text-[10px] font-mono font-medium px-2.5 py-0.5 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* View Project Button */}
                  <button
                    type="button"
                    onClick={() => handleOpenModal(project)}
                    className="w-full bg-black text-white py-2.5 px-4 rounded-xl flex items-center justify-center space-x-2 hover:bg-neutral-800 transition-colors shadow-sm cursor-pointer font-medium text-xs sm:text-sm border-none outline-none"
                  >
                    <span>View Project</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Other Projects Section Title */}
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-xs sm:text-sm font-mono font-bold tracking-widest text-gray-400 uppercase">
              OTHER NOTABLE PROJECTS
            </h3>
            <span className="text-xs font-mono text-gray-400">
              {otherProjects.length} Projects
            </span>
          </div>

          {/* Other Projects List Container */}
          <div className="bg-white border border-gray-200/90 rounded-2xl shadow-sm overflow-hidden">
            {otherProjects.map((item) => (
              <div
                key={item.id}
                onClick={() => handleOpenModal(item)}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-5 border-b border-gray-100 last:border-b-0 hover:bg-gray-50/80 transition-colors group cursor-pointer"
              >
                {/* Left Column: Project Title */}
                <div className="w-full sm:w-1/3 mb-1 sm:mb-0">
                  <h4 className="text-base sm:text-lg font-bold font-mono text-gray-900 group-hover:text-primary transition-colors">
                    {item.title}
                  </h4>
                </div>

                {/* Middle Column: Category & Description */}
                <div className="w-full sm:w-7/12 pr-4">
                  <span className="text-[10px] font-mono font-semibold tracking-widest text-gray-400 uppercase block mb-0.5">
                    {item.category}
                  </span>
                  <p className="text-xs sm:text-sm text-gray-600 font-normal leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Right Column: External Arrow or Custom Action Tag */}
                <div className="mt-2 sm:mt-0 flex items-center justify-end text-gray-400 group-hover:text-primary shrink-0">
                  {item.isUnderNDA ? (
                    <span className="text-xs font-mono italic text-gray-400 font-medium">Under NDA</span>
                  ) : item.isCurrentlyViewing ? (
                    <span className="text-xs font-mono italic text-gray-400 font-medium">Currently Viewing</span>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  )}
                </div>
              </div>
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
