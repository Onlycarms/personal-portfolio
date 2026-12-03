"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { featuredTechStack } from "@/data/techStack";

export default function Hero() {
  const router = useRouter();
  const [isTechHovered, setIsTechHovered] = useState(false);

  return (
    <section id="home" className="relative min-h-0 xl:min-h-screen pt-24 sm:pt-28 md:pt-28 lg:pt-28 pb-6 md:pb-10 xl:pt-28 xl:pb-16 overflow-hidden flex flex-col xl:justify-between">
      
      <div className="container-custom w-full flex-1 flex flex-col xl:justify-between pt-2 md:pt-4 gap-6 sm:gap-8 xl:gap-0">
        
        {/* Full-Width Main Header (1 Column) */}
        <div className="w-full text-left mb-3 sm:mb-4 md:mb-6 xl:mb-10">
          <h1 className="text-3xl sm:text-4xl md:text-[2.5rem] lg:text-[3.5rem] xl:text-[4.5rem] 2xl:text-[4.85rem] leading-[1.06] font-extrabold tracking-tight">
            <span className="text-dark block">Designing in code</span>
            <span className="text-primary block">Engineering seamless products</span>
          </h1>
        </div>

        {/* Greetings, Description, and Actions */}
        <div className="flex flex-col items-start text-left w-full my-0 xl:my-auto pb-2 xl:pb-6">
          
          <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-2xl mb-5 sm:mb-6 md:mb-8 leading-relaxed font-secondary">
            Hi, I&apos;m Marc Carmona, a UX &amp; Product Engineer specializing in code-first UI/UX. As an Interaction Architect and Rapid Prototyper, I turn user journeys directly into fast, production-ready digital products.
          </p>
          
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a href="#contact" className="btn btn-primary rounded-full px-6 py-3 sm:px-8 sm:py-4 text-sm sm:text-base shadow-lg shadow-primary/30 font-primary">
              Let&apos;s Talk
            </a>
            {/* Social Links */}
            <div className="flex items-center space-x-3 sm:space-x-4">
              <a 
                href="https://github.com/Onlycarms" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full border border-gray-300 bg-white/50 flex items-center justify-center text-gray-600 hover:text-primary hover:border-primary transition-colors"
                aria-label="GitHub Profile"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
              </a>
              <a 
                href="https://www.linkedin.com/in/marc-joseph-carmona" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full border border-gray-300 bg-white/50 flex items-center justify-center text-gray-600 hover:text-primary hover:border-primary transition-colors"
                aria-label="LinkedIn Profile"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
            </div>
          </div>
        </div>

        {/* Interactive Stats Section below Hero (Always 3 Columns) */}
        <div className="grid grid-cols-3 gap-3 sm:gap-6 md:gap-8 mt-4 sm:mt-6 md:mt-8 xl:mt-auto pt-5 sm:pt-6 md:pt-8 xl:pt-12 border-t border-gray-200 w-full relative">
          
          {/* Stat 1: <1 Year Experience (Routes to /experience) */}
          <Link 
            href="/experience"
            className="text-left group cursor-pointer select-none block"
          >
            <h3 className="text-2xl sm:text-4xl md:text-5xl font-bold text-dark group-hover:text-primary transition-colors duration-300 mb-1 sm:mb-2 font-primary">
              &lt;1
            </h3>
            <p className="text-gray-500 group-hover:text-gray-900 text-[11px] sm:text-xs md:text-sm font-medium transition-colors font-secondary leading-tight">
              Year Experience
            </p>
          </Link>

          {/* Stat 2: 5+ Projects Completed (Routes to /projects) */}
          <Link 
            href="/projects"
            className="text-left group cursor-pointer select-none block"
          >
            <h3 className="text-2xl sm:text-4xl md:text-5xl font-bold text-dark group-hover:text-primary transition-colors duration-300 mb-1 sm:mb-2 font-primary">
              5+
            </h3>
            <p className="text-gray-500 group-hover:text-gray-900 text-[11px] sm:text-xs md:text-sm font-medium transition-colors font-secondary leading-tight">
              Projects Completed
            </p>
          </Link>

          {/* Stat 3: 15+ Tools & Technologies (Routes to /tech-stack) */}
          <div
            onClick={() => router.push("/tech-stack")}
            onMouseEnter={() => setIsTechHovered(true)}
            onMouseLeave={() => setIsTechHovered(false)}
            className="text-left group cursor-pointer select-none relative block"
          >
            {isTechHovered && (
              <div
                className="absolute bottom-full mb-4 right-0 sm:left-1/2 md:left-0 sm:-translate-x-1/2 md:translate-x-0 z-50 bg-white border border-gray-200 p-3 sm:p-4 rounded-xl shadow-xl pointer-events-auto min-w-[260px] sm:min-w-[300px]"
              >
                {/* Decorative pointer arrow */}
                <div className="absolute -bottom-2 right-6 sm:left-1/2 md:left-11 sm:-translate-x-1/2 w-4 h-4 bg-white border-r border-b border-gray-200 rotate-45"></div>

                <div className="text-[10px] font-primary font-bold uppercase tracking-widest text-gray-500 mb-2.5 px-0.5 flex items-center justify-between border-b border-gray-100 pb-1.5 whitespace-nowrap">
                  <span>TECH STACK</span>
                  <Link
                    href="/tech-stack"
                    onClick={(e) => e.stopPropagation()}
                    className="text-primary font-bold ml-4 hover:underline"
                  >
                    VIEW ALL ↗
                  </Link>
                </div>

                {/* Text Badges / Pills list like in Tech Stack section */}
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 max-w-[280px] sm:max-w-[320px] py-1">
                  {featuredTechStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md border border-gray-200 bg-gray-50 font-secondary text-xs font-medium text-gray-700 shadow-xs"
                    >
                      {tech}
                    </span>
                  ))}
                  <Link
                    href="/tech-stack"
                    onClick={(e) => e.stopPropagation()}
                    className="px-2.5 py-1 rounded-md border border-dashed border-gray-300 bg-transparent font-secondary text-xs font-medium text-gray-400 hover:text-primary hover:border-primary transition-colors"
                  >
                    + more
                  </Link>
                </div>
              </div>
            )}

            <h3 className="text-2xl sm:text-4xl md:text-5xl font-bold text-dark group-hover:text-primary transition-colors duration-300 mb-1 sm:mb-2 font-primary">
              15+
            </h3>
            <p className="text-gray-500 group-hover:text-gray-900 text-[11px] sm:text-xs md:text-sm font-medium transition-colors flex items-center justify-start gap-1 font-secondary leading-tight">
              <span>Tools &amp; Technologies</span>
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
