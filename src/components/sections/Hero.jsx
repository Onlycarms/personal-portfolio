"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { CometCard } from "@/components/ui";
import {
  SiGithub,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiPhp,
  SiHtml5,
  SiFlutter,
  SiFigma,
  SiVercel,
  SiHostinger,
} from "react-icons/si";
import { FaJava, FaCss3Alt } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";

// Official Antigravity Rainbow Arch Logo
const AntigravityIcon = ({ size = 25 }) => (
  <img src="/antigravity-logo.svg" alt="Antigravity" width={size} height={size} className="w-[25px] h-[25px] object-contain" />
);

// Official FlutterFlow Icon
const FlutterFlowIcon = ({ size = 25 }) => (
  <img src="/flutterflow-logo.svg" alt="FlutterFlow" width={size} height={size} className="w-[25px] h-[25px] object-contain" />
);

const techItems = [
  { name: "Github", Icon: SiGithub, color: "#181717" },
  { name: "Next.js", Icon: SiNextdotjs, color: "#000000" },
  { name: "React.js", Icon: SiReact, color: "#61DAFB" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
  { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "PHP", Icon: SiPhp, color: "#777BB4" },
  { name: "HTML5", Icon: SiHtml5, color: "#E34F26" },
  { name: "CSS3", Icon: FaCss3Alt, color: "#1572B6" },
  { name: "Flutter", Icon: SiFlutter, color: "#02569B" },
  { name: "Java", Icon: FaJava, color: "#007396" },
  { name: "Antigravity", Icon: AntigravityIcon, color: "#2563EB" },
  { name: "VS Code", Icon: VscVscode, color: "#007ACC" },
  { name: "FlutterFlow", Icon: FlutterFlowIcon, color: "#4F46E5" },
  { name: "Figma", Icon: SiFigma, color: "#F24E1E" },
  { name: "Vercel", Icon: SiVercel, color: "#000000" },
  { name: "Hostinger", Icon: SiHostinger, color: "#673DE6" },
];

export default function Hero() {
  const [isTechHovered, setIsTechHovered] = useState(false);
  const [activeIconIndex, setActiveIconIndex] = useState(null);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen pt-16 pb-16 md:pt-24 overflow-hidden flex flex-col justify-between">

      {/* Decorative background shapes with ultra-subtle blue blush glow */}
      <div className="absolute top-10 right-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-400/10 to-primary/08 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-20 left-16 md:left-24 w-96 h-96 bg-blue-500/08 rounded-full blur-3xl -z-10"></div>
      
      <div className="container-custom flex-1 flex flex-col justify-between pt-4">
        
        {/* Full-Width Main Header (1 Column) */}
        <div className="w-full text-left mb-6 md:mb-10">
          <h1 className="text-[3.5rem] md:text-[5rem] lg:text-[6rem] leading-[1.05] font-extrabold text-dark tracking-tighter lg:whitespace-nowrap">
            Front-End Web Developer <br />
            <span className="text-primary relative inline-block">
              UI/UX Designer
              {/* Decorative plus sign */}
              <span className="absolute -top-4 -right-2 text-4xl text-primary font-normal">+</span>
            </span>
          </h1>
        </div>

        {/* 2-Column Section Below Header: Greetings Left | CometCard Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full my-auto pb-6">
          
          {/* Left Column (Greetings & Buttons) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left w-full">
            <div className="mb-4">
              <p className="text-sm uppercase tracking-wider font-semibold text-gray-500 mb-1">Hi, I&apos;m</p>
              <h2 className="text-3xl md:text-4xl font-bold text-dark">Marc Carmona</h2>
            </div>
            
            <p className="text-gray-600 text-base sm:text-lg max-w-lg mb-8 leading-relaxed">
              I&apos;m a Front End Developer and UI/UX Designer with a passion for creating beautiful, functional, and user-centered digital experiences.
            </p>
            
            <div className="flex flex-wrap items-center gap-6">
              <a href="#contact" className="btn btn-primary rounded-full px-8 py-4 shadow-lg shadow-primary/30">
                Let&apos;s Talk
              </a>
              {/* Social Links */}
              <div className="flex items-center space-x-4">
                <a href="https://github.com/Onlycarms" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:text-primary hover:border-primary transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                </a>
                <a href="https://www.linkedin.com/in/marc-joseph-carmona" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:text-primary hover:border-primary transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column (CometCard Showcase) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end w-full">
            <CometCard containerClassName="w-full max-w-[260px] sm:max-w-[300px]">
              <div className="relative w-full rounded-2xl overflow-hidden aspect-square bg-white p-6 sm:p-7 flex items-center justify-center">
                <Image
                  src="/MC-logo.webp"
                  alt="Marc Carmona Logo"
                  width={205}
                  height={205}
                  className="object-contain"
                  priority
                />
              </div>
            </CometCard>
          </div>

        </div>

        {/* Interactive Stats Section below Hero */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-auto pt-12 border-t border-gray-200 w-full relative">
          
          {/* Stat 1: <1 Year Experience (Clickable Scroll to Experience Section) */}
          <div 
            onClick={() => scrollToSection("experience")}
            className="text-center md:text-left group cursor-pointer select-none"
          >
            <h3 className="text-4xl md:text-5xl font-bold text-dark group-hover:text-primary transition-colors duration-300 mb-2">
              &lt;1
            </h3>
            <p className="text-gray-500 group-hover:text-gray-900 font-medium transition-colors">
              Year Experience
            </p>
          </div>

          {/* Stat 2: 8+ Projects Completed (Clickable Scroll to Projects Section) */}
          <div 
            onClick={() => scrollToSection("projects")}
            className="text-center md:text-left group cursor-pointer select-none"
          >
            <h3 className="text-4xl md:text-5xl font-bold text-dark group-hover:text-primary transition-colors duration-300 mb-2">
              8+
            </h3>
            <p className="text-gray-500 group-hover:text-gray-900 font-medium transition-colors">
              Projects Completed
            </p>
          </div>

          {/* Stat 3: Tech Stacks (Aceternity UI Overlapping Avatar Tech Stack Tooltip) */}
          <div 
            onMouseEnter={() => setIsTechHovered(true)}
            onMouseLeave={() => {
              setIsTechHovered(false);
              setActiveIconIndex(null);
            }}
            className="text-center md:text-left col-span-2 md:col-span-1 group cursor-default select-none relative"
          >
            {/* White Background Overlapping Avatar Stack Popup */}
            <AnimatePresence>
              {isTechHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  className="absolute bottom-full mb-4 left-1/2 md:left-0 -translate-x-1/2 md:translate-x-0 z-50 bg-white border border-gray-200 p-3 sm:p-4 rounded-xl shadow-xl pointer-events-auto"
                >
                  {/* Decorative white pointer arrow pointing directly at the 17+ number */}
                  <div className="absolute -bottom-2 left-1/2 md:left-11 -translate-x-1/2 w-4 h-4 bg-white border-r border-b border-gray-200 rotate-45"></div>

                  <div className="text-[10px] font-mono font-semibold uppercase tracking-widest text-gray-500 mb-3 px-1 flex items-center justify-between border-b border-gray-100 pb-1.5 whitespace-nowrap">
                    <span>TECH STACK SHOWCASE</span>
                    <span className="text-primary font-bold ml-4">{techItems.length} TOOLS</span>
                  </div>

                  {/* Overlapping Avatar Stack Row (White Theme) */}
                  <div className="flex flex-row items-center justify-center md:justify-start pl-2 pr-3 py-1">
                    {techItems.map((tech, idx) => {
                      const Icon = tech.Icon;
                      return (
                        <div
                          key={idx}
                          onMouseEnter={() => setActiveIconIndex(idx)}
                          onMouseLeave={() => setActiveIconIndex(null)}
                          className="relative -mr-3.5 group/avatar cursor-pointer"
                          style={{ zIndex: activeIconIndex === idx ? 50 : techItems.length - idx }}
                        >
                          {/* Animated Tooltip Overhead */}
                          <AnimatePresence>
                            {activeIconIndex === idx && (
                              <motion.div
                                initial={{ opacity: 0, y: 8, scale: 0.85 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 8, scale: 0.85 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                className="absolute -top-10 left-1/2 -translate-x-1/2 z-50 bg-black text-white text-[10px] font-mono px-2.5 py-1 rounded-md whitespace-nowrap border border-gray-700 shadow-xl font-bold"
                              >
                                {tech.name}
                              </motion.div>
                            )}
                          </AnimatePresence>

                          {/* Overlapping Circle (Light Theme) */}
                          <motion.div
                            whileHover={{ scale: 1.25, y: -4 }}
                            transition={{ type: "spring", stiffness: 400, damping: 20 }}
                            className="w-10 h-10 rounded-full bg-[#f8fafc] border border-gray-200/90 shadow-sm flex items-center justify-center transition-all hover:bg-white hover:shadow-md"
                          >
                            <Icon size={25} color={tech.color} />
                          </motion.div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <h3 className="text-4xl md:text-5xl font-bold text-dark group-hover:text-primary transition-colors duration-300 mb-2">
              {techItems.length}+
            </h3>
            <p className="text-gray-500 group-hover:text-gray-900 font-medium transition-colors flex items-center justify-center md:justify-start gap-1">
              <span>Tech Stacks</span>
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
