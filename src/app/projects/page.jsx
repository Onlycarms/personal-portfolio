"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Navbar, Footer } from "@/components/sections";
import { ProjectDetailModal } from "@/components/ui/ProjectDetailModal";

const featuredProjects = [
  {
    id: "afc-website",
    badge: "#1 ENTERPRISE WEBSITE",
    title: "Alternatives Food Corp | Website",
    description: "A dynamic 3D interactive website designed to revitalize their user experience.",
    longDescription: "Built the official web platform for Alternatives Food Corp, a dynamic 3D interactive website designed to revitalize their digital user experience and showcase their premier product offerings. Built with Next.js App Router, Tailwind CSS, Framer Motion, and Three.js 3D web graphics for an engaging enterprise web experience.",
    techStack: ["Next.js 15", "React 19", "Three.js", "Tailwind CSS", "Framer Motion"],
    iconBg: "bg-slate-900 text-white",
    iconSvg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    projectUrl: "#",
    featuredIn: ["3D Web Showcase", "Corporate Design PH"],
  },
  {
    id: "afc-ticketing",
    badge: "#1 INTERNAL SOLUTION",
    title: "AFC - Ticketing System",
    description: "A modernized internal ticketing solution that simplifies issue resolution and boosts operational efficiency.",
    longDescription: "A modernized internal ticketing solution engineered for Alternatives Food Corp. Built to streamline internal issue resolution, track IT & operational tickets, auto-assign support queues, and boost cross-departmental efficiency with real-time status updates.",
    techStack: ["Next.js 15", "TypeScript", "Prisma ORM", "PostgreSQL", "Tailwind CSS"],
    iconBg: "bg-blue-600 text-white",
    iconSvg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 5v2" />
        <path d="M15 11v2" />
        <path d="M15 17v2" />
        <path d="M5 5h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 0 0-4V7a2 2 0 0 1 2-2z" />
      </svg>
    ),
    projectUrl: "#",
    featuredIn: ["Enterprise System", "Operational Excellence"],
  },
  {
    id: "afc-ordering",
    badge: "USED AT WOFEX 2026",
    title: "Alternatives Digital Ordering Platform",
    description: "A seamless, user-centric platform designed to simplify the digital ordering process and enhance accessibility.",
    longDescription: "A seamless, user-centric digital ordering platform created for live showcase at WOFEX 2026. Designed to simplify product browsing, real-time cart customization, and instant order placement for trade exhibition visitors and B2B buyers.",
    techStack: ["React 19", "Next.js", "Tailwind CSS", "Framer Motion", "REST API"],
    iconBg: "bg-emerald-600 text-white",
    iconSvg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    projectUrl: "#",
    featuredIn: ["WOFEX 2026 Expo", "Digital Ordering Tech"],
  },
];

const otherProjects = [
  {
    id: "seam",
    title: "Seam",
    tag: "GENERATIVE AI",
    category: "GENERATIVE AI",
    description: "An AI-native platform for spiritual exploration and learning.",
    longDescription: "Seam is an AI-native digital platform built for spiritual exploration, personalized learning pathways, and interactive AI mentoring. Features real-time streaming AI responses, knowledge mapping, and custom contextual embeddings.",
    techStack: ["React 19", "Next.js", "OpenAI API", "Tailwind CSS"],
    projectUrl: "#",
  },
  {
    id: "tunai",
    title: "Tunai",
    tag: "GENERATIVE AI",
    category: "GENERATIVE AI",
    description: "An AI-powered social media fact-checker.",
    longDescription: "Tunai uses generative AI models and cross-reference search APIs to detect misinformation, fact-check social media claims in real time, and generate confidence scores with verified source citations.",
    techStack: ["Next.js App Router", "Python", "FastAPI", "Tailwind CSS"],
    projectUrl: "#",
  },
  {
    id: "booqed",
    title: "BOOQED",
    tag: "PLATFORM",
    category: "PLATFORM",
    description: "A leading workspace booking platform based in Singapore.",
    longDescription: "A multi-tenant workspace booking platform enabling users to search, reserve, and manage flexible office spaces, meeting rooms, and co-working desks across Singapore and Southeast Asia.",
    techStack: ["React", "Next.js", "Node.js", "PostgreSQL", "Tailwind CSS"],
    projectUrl: "#",
  },
  {
    id: "codecred",
    title: "CodeCred",
    tag: "PLATFORM",
    category: "PLATFORM",
    description: "Online certifications for programmers — verifiable, skills-based credentials.",
    longDescription: "CodeCred provides digital verifiable certificates for software engineers through automated code evaluation, real-world scenario testing, and tamper-proof blockchain-verified credentials.",
    techStack: ["Next.js 15", "TypeScript", "Prisma", "Docker", "Tailwind CSS"],
    projectUrl: "#",
  },
  {
    id: "capstone-gen",
    title: "Capstone Generator",
    tag: "GENERATIVE AI",
    category: "GENERATIVE AI",
    description: "An online capstone project generator for IT & CS students.",
    longDescription: "An AI tool designed to assist IT and CS students in generating novel capstone project concepts, complete with system architectures, database schemas, and scope definitions.",
    techStack: ["React 19", "OpenAI API", "Tailwind CSS"],
    projectUrl: "#",
  },
  {
    id: "resume-builder",
    title: "Resume Builder",
    tag: "WEB APP",
    category: "WEB APP",
    description: "A Harvard-style, ATS-friendly resume builder.",
    longDescription: "A clean, privacy-focused resume builder producing Harvard-aligned typography and ATS-friendly PDF outputs with real-time live preview and modular section drag-and-drop customization.",
    techStack: ["React", "Next.js", "Tailwind CSS", "jspdf"],
    projectUrl: "#",
  },
  {
    id: "packback",
    title: "PackBack",
    tag: "EDTECH · AI",
    category: "EDTECH · AI",
    description: "Student instructional AI.",
    longDescription: "An EdTech AI system built to guide students through inquiry-based learning, fostering critical thinking, question generation, and instant formative feedback.",
    techStack: ["React", "Next.js", "Python", "Tailwind CSS"],
    projectUrl: "#",
  },
  {
    id: "cambridge-sa",
    title: "Cambridge South Africa",
    tag: "EDTECH · AI",
    category: "EDTECH · AI",
    description: "An AI teacher assistant for Foundation Phase classrooms.",
    longDescription: "AI teaching assistant software customized for early childhood education classrooms, supporting lesson plan generation, automated grading rubrics, and multilingual learning exercises.",
    techStack: ["React 19", "Next.js", "Tailwind CSS"],
    projectUrl: "#",
  },
  {
    id: "maldives-edu",
    title: "Maldives International Education",
    tag: "EDTECH · AI",
    category: "EDTECH · AI",
    description: "AI-powered lesson planning for educators.",
    longDescription: "An AI lesson planner and curriculum alignment engine built for educators, allowing rapid creation of structured syllabus modules adhering to international accreditation standards.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    projectUrl: "#",
  },
  {
    id: "seanogy",
    title: "SEANOGY",
    tag: "PLATFORM",
    category: "PLATFORM",
    description: "An energy management and sustainability platform.",
    longDescription: "Enterprise sustainability analytics platform tracking commercial building energy consumption, carbon footprint metrics, and predictive maintenance schedules.",
    techStack: ["Next.js 15", "Recharts", "Tailwind CSS"],
    projectUrl: "#",
  },
  {
    id: "petrogreen",
    title: "Petrogreen Energy",
    tag: "ENTERPRISE",
    category: "ENTERPRISE",
    description: "A central power-plant monitoring system.",
    longDescription: "Centralized industrial dashboard monitoring power-plant generation output, turbine diagnostics, grid distribution telemetry, and real-time operational alerts.",
    techStack: ["React 19", "Next.js", "Tailwind CSS", "WebSockets"],
    projectUrl: "#",
  },
  {
    id: "dost-fnri",
    title: "DOST-FNRI",
    tag: "GOVERNMENT",
    category: "GOVERNMENT",
    description: "A nutritional database and calorie counter.",
    longDescription: "Official food composition database and dietary assessment web application built for DOST-FNRI, enabling users to log meals, track micronutrients, and access verified Philippine nutritional data.",
    techStack: ["React", "Next.js", "Tailwind CSS", "REST API"],
    projectUrl: "#",
  },
  {
    id: "interlace",
    title: "Interlace",
    tag: "WEB APP",
    category: "WEB APP",
    description: "A site for an architecture & design studio.",
    longDescription: "Portfolio and architectural project showcase website for an interdisciplinary design studio, highlighting spatial photography, project blueprints, and client case studies.",
    techStack: ["Next.js", "Framer Motion", "Tailwind CSS"],
    projectUrl: "#",
  },
  {
    id: "uapsa",
    title: "UAPSA",
    tag: "WEB APP",
    category: "WEB APP",
    description: "Event management platform and landing page.",
    longDescription: "Official convention landing page and attendee registration platform for UAPSA, featuring delegate registration, schedule timelines, and speaker bios.",
    techStack: ["React 19", "Next.js", "Tailwind CSS"],
    projectUrl: "#",
  },
];

export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Force immediate scroll to top on page mount without smooth scroll animation delay
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, []);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <>
      <Navbar />
      <div className="w-full pl-0 md:pl-20 pb-16 md:pb-0 transition-all duration-300 flex flex-col min-h-screen bg-[#f8fafc]">
        
        <main className="flex-1 section-padding pt-12 md:pt-16">
          <div className="container-custom max-w-3xl mx-auto px-4 sm:px-6">
            
            {/* Top Navigation Back Link */}
            <div className="mb-6">
              <Link 
                href="/"
                className="inline-flex items-center space-x-2 text-xs sm:text-sm font-mono font-semibold text-gray-500 hover:text-primary transition-colors group cursor-pointer"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:-translate-x-1 transition-transform">
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
                <span>Back to Portfolio</span>
              </Link>
            </div>

            {/* Page Header */}
            <div className="mb-12 md:mb-16">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-mono text-gray-900 tracking-tight mb-4">
                projects
              </h1>
              <p className="text-gray-600 text-sm sm:text-base max-w-xl leading-relaxed font-normal">
                Products and platforms I&apos;ve designed and shipped — spanning developer education, enterprise solutions, and digital tools.
              </p>
            </div>

            {/* Top 3 Featured Projects (Compact Full Cards) */}
            <div className="space-y-6 mb-16">
              {featuredProjects.map((project) => (
                <div
                  key={project.id}
                  className="w-full bg-white border border-gray-200/90 rounded-2xl p-5 sm:p-7 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  {/* Top Badge Tag */}
                  <div className="mb-4 flex items-center">
                    <span className="bg-[#18181b] text-white font-mono text-[10px] sm:text-[11px] px-3 py-1 rounded-full tracking-wider font-semibold inline-flex items-center space-x-1.5 shadow-sm">
                      <span className="text-gray-400 font-bold">&#123;</span>
                      <span>{project.badge}</span>
                      <span className="text-gray-400 font-bold">&#125;</span>
                    </span>
                  </div>

                  {/* Header: App Icon & Title */}
                  <div className="flex items-center space-x-3.5 mb-3">
                    <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl ${project.iconBg} flex items-center justify-center p-2.5 shadow-sm shrink-0`}>
                      {project.iconSvg}
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold font-mono text-gray-900 leading-tight">
                      {project.title}
                    </h2>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                    {project.description}
                  </p>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-1 border-b border-gray-100 pb-5">
                    <button
                      type="button"
                      onClick={() => handleOpenModal(project)}
                      className="bg-black text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-neutral-800 transition-colors shadow-sm cursor-pointer font-medium text-xs sm:text-sm border-none outline-none"
                    >
                      <span>View Project</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 18l6-6-6-6" />
                      </svg>
                    </button>
                  </div>

                  {/* Featured In / Tags footer */}
                  <div className="pt-4 flex flex-wrap items-center gap-3 text-[11px] font-mono text-gray-400">
                    <span className="uppercase font-semibold tracking-wider text-gray-400">FEATURED IN</span>
                    {project.featuredIn.map((item, idx) => (
                      <span key={idx} className="inline-flex items-center space-x-1 text-gray-500 hover:text-gray-900 transition-colors">
                        <span>{item}</span>
                        <span>&#8599;</span>
                      </span>
                    ))}
                  </div>

                </div>
              ))}
            </div>

            {/* Other Projects Section (Compact Labeled List Container) */}
            <div className="bg-white border border-gray-200/90 rounded-2xl shadow-sm overflow-hidden">
              {otherProjects.map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleOpenModal(item)}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-5 border-b border-gray-100 last:border-b-0 hover:bg-gray-50/80 transition-colors group cursor-pointer"
                >
                  {/* Left Column: Project Title */}
                  <div className="w-full sm:w-1/3 mb-1 sm:mb-0">
                    <h3 className="text-base sm:text-lg font-bold font-mono text-gray-900 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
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

                  {/* Right Column: External Arrow */}
                  <div className="mt-2 sm:mt-0 flex items-center justify-end text-gray-400 group-hover:text-primary group-hover:translate-x-1 transition-all">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </main>

        <Footer />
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
