"use client";

import { useState } from "react";
import Image from "next/image";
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
    techStack: ["NEXT.JS", "TAILWIND"],
    projectUrl: "#",
    image: "/3d-project/partners.webp",
    images: [
      { title: "Landing Hero Page", src: "/3d-project/landing.webp" },
      { title: "About Us", src: "/3d-project/about.webp" },
      { title: "Company Profile", src: "/3d-project/about2.webp" },
      { title: "Core Values", src: "/3d-project/core.webp" },
      { title: "Partners", src: "/3d-project/partners.webp" },
      { title: "Global Network Map", src: "/3d-project/map.webp" },
      { title: "Career Opportunities", src: "/3d-project/career.webp" },
      { title: "Job Listings", src: "/3d-project/jobs.webp" },
      { title: "FAQs", src: "/3d-project/faqs.webp" },
      { title: "Footer Section", src: "/3d-project/footer.webp" },
    ],
  },
  {
    id: "afc-ticketing",
    number: "02",
    category: "INTERNAL SOLUTION",
    tag: "INTERNAL SOLUTION",
    title: "AFC TICKETING SYSTEM",
    description: "A modernized internal ticketing solution that simplifies issue resolution and boosts operational efficiency.",
    longDescription: "A modernized internal ticketing solution engineered for Alternatives Food Corp. Built to streamline internal issue resolution, track IT & operational tickets, auto-assign support queues, and boost cross-departmental efficiency with real-time status updates.",
    techStack: ["NEXT.JS", "SUPABASE", "TAILWIND"],
    projectUrl: "#",
    image: "/ticketing-project/history.webp",
    images: [
      { title: "Ticketing Dashboard", src: "/ticketing-project/home.webp" },
      { title: "Create Ticket", src: "/ticketing-project/addticket.webp" },
      { title: "Support Agents Queue", src: "/ticketing-project/agents.webp" },
      { title: "Ticket History", src: "/ticketing-project/history.webp" },
      { title: "User Management", src: "/ticketing-project/adduser.webp" },
      { title: "Agent Profile", src: "/ticketing-project/profile.webp" },
      { title: "System Settings", src: "/ticketing-project/settings.webp" },
      { title: "Secure Login", src: "/ticketing-project/login.webp" },
    ],
  },
  {
    id: "afc-ordering",
    number: "03",
    category: "DIGITAL ORDERING PLATFORM",
    tag: "DIGITAL ORDERING PLATFORM",
    title: "ALTERNATIVES DIGITAL ORDERING",
    description: "A seamless, user-centric platform designed to simplify the digital ordering process and enhance accessibility.",
    longDescription: "A seamless, user-centric digital ordering platform created for live showcase at WOFEX 2026. Designed to simplify product browsing, real-time cart customization, and instant order placement for trade exhibition visitors and B2B buyers.",
    techStack: ["NEXT.JS", "SUPABASE", "TAILWIND"],
    projectUrl: "#",
    image: "/kiosk-project/Admin1.webp",
    images: [
      { title: "Customer Kiosk Menu", src: "/kiosk-project/Customer1.webp" },
      { title: "Kiosk Cart & Checkout", src: "/kiosk-project/Customer2.webp" },
      { title: "Order Confirmation", src: "/kiosk-project/Customer3.webp" },
      { title: "Cashier Order Queue", src: "/kiosk-project/Cashier1.webp" },
      { title: "Cashier Payment Terminal", src: "/kiosk-project/Cashier2.webp" },
      { title: "Admin Analytics", src: "/kiosk-project/Admin1.webp" },
      { title: "Admin Inventory Management", src: "/kiosk-project/Admin2.webp" },
      { title: "Admin Menu Customizer", src: "/kiosk-project/Admin3.webp" },
      { title: "Admin Sales Reports", src: "/kiosk-project/Admin4.webp" },
      { title: "Admin Settings", src: "/kiosk-project/Admin5.webp" },
    ],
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
    image: "/jobpinas-project/job-search.webp",
    images: [
      { title: "Landing Page", src: "/jobpinas-project/landing.webp" },
      { title: "Job Search", src: "/jobpinas-project/job-search.webp" },
      { title: "KPI Admin Dashboard", src: "/jobpinas-project/kpi-admin.webp" },
      { title: "Authentication Login", src: "/jobpinas-project/login.webp" },
      { title: "Support Admin Panel", src: "/jobpinas-project/support-admin.webp" },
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
    image: "/bellsoft-project/Hero-section.webp",
    images: [
      { title: "Hero Section", src: "/bellsoft-project/Hero-section.webp" },
      { title: "Figma Structure 1", src: "/bellsoft-project/figma-structure-1.webp" },
      { title: "Figma Structure 2", src: "/bellsoft-project/figma-structure-2.webp" },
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
    image: "/mavs-project/landing.webp",
    images: [
      { title: "Landing Page", src: "/mavs-project/landing.webp" },
      { title: "Product Detail 1", src: "/mavs-project/detail1.webp" },
      { title: "Product Detail 2", src: "/mavs-project/detail2.webp" },
      { title: "Product Detail 3", src: "/mavs-project/detail3.webp" },
      { title: "Product Detail 4", src: "/mavs-project/detail4.webp" },
    ],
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
    image: "/silangan-project/analytics.webp",
    images: [
      { title: "Dashboard Home", src: "/silangan-project/home.webp" },
      { title: "Patient Records List", src: "/silangan-project/patient-list.webp" },
      { title: "Patient Medical Profile", src: "/silangan-project/patient-profile.webp" },
      { title: "Appointment Schedule", src: "/silangan-project/sched.webp" },
      { title: "Internal Consultation Chat", src: "/silangan-project/chat.webp" },
      { title: "Healthcare Analytics", src: "/silangan-project/analytics.webp" },
      { title: "Medical Reports", src: "/silangan-project/reports.webp" },
      { title: "Dark Mode Theme", src: "/silangan-project/darkmode.webp" },
      { title: "System Authentication Login", src: "/silangan-project/login.webp" },
    ],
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
    image: "/gellines-project/menu.webp",
    images: [
      { title: "Home Page", src: "/gellines-project/home.webp" },
      { title: "Menu Showcase", src: "/gellines-project/menu.webp" },
      { title: "Cart & Checkout", src: "/gellines-project/cart.webp" },
      { title: "Table Reservation", src: "/gellines-project/reserve.webp" },
      { title: "Order History", src: "/gellines-project/history.webp" },
      { title: "User Profile", src: "/gellines-project/profile.webp" },
      { title: "Customer Login", src: "/gellines-project/login.webp" },
      { title: "Customer Signup", src: "/gellines-project/signup.webp" },
    ],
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
    image: "/garage-project/audiometry.webp",
    images: [
      { title: "Landing Page", src: "/garage-project/landing.webp" },
      { title: "About Studio", src: "/garage-project/about.webp" },
      { title: "Instrument Rental", src: "/garage-project/instrument.webp" },
      { title: "Services & Offers", src: "/garage-project/offer.webp" },
      { title: "Audiometry Testing", src: "/garage-project/audiometry.webp" },
      { title: "Customer Feedback", src: "/garage-project/feedback.webp" },
      { title: "User Profile", src: "/garage-project/profile.webp" },
      { title: "Account Login", src: "/garage-project/login.webp" },
    ],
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
      <section id="projects" className="section-padding bg-transparent border-t border-black dark:border-slate-800 relative select-none">
        <div className="container-custom">
          
          {/* Section Header */}
          <div className="mb-12 md:mb-16">
            <p className="text-sm uppercase tracking-wider font-semibold text-primary mb-2 font-primary">
              FEATURED WORK
            </p>
            <h2 className="section-title mb-0 font-primary font-bold text-dark dark:text-white">
              Explore My Top Creations
            </h2>
          </div>

          {/* Project Items Rows List (Stacked Border-to-Border Layout) */}
          <div className="border-t border-b border-black dark:border-slate-800">
            {projectsList.map((project) => (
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
                    <h3 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold font-primary tracking-tight text-black dark:text-white uppercase mb-6 sm:mb-8 leading-none group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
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
                    /* Image Placeholder Slot for User to provide later */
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
