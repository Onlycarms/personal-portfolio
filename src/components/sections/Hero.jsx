"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const techIcons = [
  // 1. Next.js
  {
    name: "Next.js",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-gray-900">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm4.5 13.5L10.2 7.2H9v9.6h1.5v-6.3l5.1 7.2h.9z"/>
      </svg>
    ),
  },
  // 2. React.js
  {
    name: "React.js",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0088CC" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="2"/>
        <ellipse cx="12" cy="12" rx="9" ry="4"/>
        <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(60 12 12)"/>
        <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(120 12 12)"/>
      </svg>
    ),
  },
  // 3. Tailwind CSS
  {
    name: "Tailwind CSS",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#06B6D4">
        <path d="M12 6c-3.3 0-5.3 1.6-6 4.9 1.3-1.6 2.8-2.1 4.5-1.5 1 0.4 1.7 1.1 2.5 1.9C14.3 12.6 16.2 14.5 21 14.5c3.3 0 5.3-1.6 6-4.9-1.3 1.6-2.8 2.1-4.5 1.5-1-0.4-1.7-1.1-2.5-1.9C18.7 7.9 16.8 6 12 6zm-9 8.5c-3.3 0-5.3 1.6-6 4.9 1.3-1.6 2.8-2.1 4.5-1.5 1 0.4 1.7 1.1 2.5 1.9 1.3 1.3 3.2 3.2 8 3.2 3.3 0 5.3-1.6 6-4.9-1.3 1.6-2.8 2.1-4.5 1.5-1-0.4-1.7-1.1-2.5-1.9-1.3-1.3-3.2-3.2-8-3.2z" transform="scale(0.7) translate(3, 3)"/>
      </svg>
    ),
  },
  // 4. JavaScript
  {
    name: "JavaScript",
    svg: (
      <span className="font-mono text-xs font-extrabold text-[#D69E2E]">JS</span>
    ),
  },
  // 5. TypeScript
  {
    name: "TypeScript",
    svg: (
      <span className="font-mono text-xs font-extrabold text-[#3178C6]">TS</span>
    ),
  },
  // 6. PHP
  {
    name: "PHP",
    svg: (
      <span className="font-mono text-[10px] font-extrabold text-[#777BB4]">PHP</span>
    ),
  },
  // 7. HTML5
  {
    name: "HTML5",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#E34F26">
        <path d="M1.5 0h21l-1.91 21.563L11.97 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622-13.045-.002.693 7.839h9.112l-.396 4.318-3.003.809-3.033-.814-.193-2.164H6.016l.363 4.297 5.571 1.531 5.549-1.531.748-8.192H8.531z"/>
      </svg>
    ),
  },
  // 8. CSS3
  {
    name: "CSS3",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#1572B6">
        <path d="M1.5 0h21l-1.91 21.563L11.97 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622-13.045-.002.693 7.839h9.112l-.396 4.318-3.003.809-3.033-.814-.193-2.164H6.016l.363 4.297 5.571 1.531 5.549-1.531.748-8.192H8.531z"/>
      </svg>
    ),
  },
  // 9. Flutter
  {
    name: "Flutter",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="#02569B">
        <path d="M14.3 2.5L5 11.8l4.7 4.7 9.3-9.3zM18.7 16.5l-4.4 4.4L5 11.6l4.4-4.4z"/>
      </svg>
    ),
  },
  // 10. Java
  {
    name: "Java",
    svg: (
      <span className="font-mono text-[11px] font-extrabold text-[#ED8B00]">Java</span>
    ),
  },
  // 11. Antigravity
  {
    name: "Antigravity",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="#8B5CF6">
        <path d="M12 2L2 22h20L12 2zm0 4.5l6.5 13H5.5L12 6.5z"/>
      </svg>
    ),
  },
  // 12. VS Code
  {
    name: "VS Code",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="#007ACC">
        <path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63L2.41 5.864a.748.748 0 0 0-1.02.13L.13 7.514a.75.75 0 0 0 .12 1.022l4.98 4.24-4.98 4.24a.75.75 0 0 0-.12 1.022l1.26 1.52a.748.748 0 0 0 1.02.13l4.635-3.266 9.46 8.63c.48.44 1.19.53 1.705.29l4.94-2.377a1.5 1.5 0 0 0 .85-1.352V3.94a1.5 1.5 0 0 0-.85-1.352z"/>
      </svg>
    ),
  },
  // 13. FlutterFlow
  {
    name: "FlutterFlow",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="#02569B">
        <path d="M14.3 2.5L5 11.8l4.7 4.7 9.3-9.3zM18.7 16.5l-4.4 4.4L5 11.6l4.4-4.4z"/>
      </svg>
    ),
  },
  // 14. Figma
  {
    name: "Figma",
    svg: (
      <svg width="18" height="18" viewBox="0 0 38 57" fill="none">
        <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
        <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
        <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
        <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
        <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
      </svg>
    ),
  },
  // 15. Vercel
  {
    name: "Vercel",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-gray-900">
        <path d="M12 1L24 22H0L12 1Z"/>
      </svg>
    ),
  },
  // 16. Hostinger
  {
    name: "Hostinger",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="#673AB7">
        <path d="M12 2L4 7v10l8 5 8-5V7l-8-5zm0 2.5l5.5 3.5v7L12 18.5 6.5 15v-7L12 4.5z"/>
      </svg>
    ),
  },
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
    <section id="home" className="relative min-h-screen pt-16 pb-16 md:pt-24 overflow-hidden flex flex-col">

      {/* Decorative background shapes with ultra-subtle blue blush glow */}
      <div className="absolute top-10 right-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-400/10 to-primary/08 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-20 left-16 md:left-24 w-96 h-96 bg-blue-500/08 rounded-full blur-3xl -z-10"></div>
      
      <div className="container-custom flex-1 flex flex-col">
        <div className="flex flex-col items-start text-left w-full">
          
          {/* Text Content */}
          <div className="flex flex-col items-start text-left w-full">
            <h1 className="text-[3.5rem] md:text-[5rem] lg:text-[6rem] leading-[1.05] font-extrabold text-dark mb-4 tracking-tighter lg:whitespace-nowrap">
              Front-End Web Developer <br />
              <span className="text-primary relative inline-block">
                UI/UX Designer
                {/* Decorative plus sign */}
                <span className="absolute -top-4 -right-2 text-4xl text-primary font-normal">+</span>
              </span>
            </h1>
            
            <div className="mt-8 mb-6">
              <p className="text-sm uppercase tracking-wider font-semibold text-gray-500 mb-2">Hi, I&apos;m</p>
              <h2 className="text-3xl md:text-4xl font-bold text-dark">Marc Carmona</h2>
            </div>
            
            <p className="text-gray-600 text-lg max-w-lg mb-10 leading-relaxed">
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

          {/* Stat 2: 12+ Projects Completed (Clickable Scroll to Projects Section) */}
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

          {/* Stat 3: 16+ Tech Stacks (Aceternity UI Overlapping Avatar Tech Stack Tooltip) */}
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
                  {/* Decorative white pointer arrow */}
                  <div className="absolute -bottom-2 left-1/2 md:left-8 -translate-x-1/2 w-4 h-4 bg-white border-r border-b border-gray-200 rotate-45"></div>

                  <div className="text-[10px] font-mono font-semibold uppercase tracking-widest text-gray-500 mb-3 px-1 flex items-center justify-between border-b border-gray-100 pb-1.5 whitespace-nowrap">
                    <span>TECH STACK SHOWCASE</span>
                    <span className="text-primary font-bold ml-4">16 TOOLS</span>
                  </div>

                  {/* Overlapping Avatar Stack Row (White Theme) */}
                  <div className="flex flex-row items-center justify-center md:justify-start pl-2 pr-3 py-1">
                    {techIcons.map((tech, idx) => (
                      <div
                        key={idx}
                        onMouseEnter={() => setActiveIconIndex(idx)}
                        onMouseLeave={() => setActiveIconIndex(null)}
                        className="relative -mr-3.5 group/avatar cursor-pointer"
                        style={{ zIndex: activeIconIndex === idx ? 50 : techIcons.length - idx }}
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

                        {/* Overlapping Circle */}
                        <motion.div
                          whileHover={{ scale: 1.25, y: -4 }}
                          transition={{ type: "spring", stiffness: 400, damping: 20 }}
                          className="w-10 h-10 rounded-full bg-[#f8fafc] border border-gray-200/90 shadow-sm flex items-center justify-center transition-all hover:bg-white hover:shadow-md"
                        >
                          {tech.svg}
                        </motion.div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <h3 className="text-4xl md:text-5xl font-bold text-dark group-hover:text-primary transition-colors duration-300 mb-2">
              10+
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
