"use client";

import Link from "next/link";
import { featuredTechStack } from "@/data/techStack";

export default function TechStack() {
  return (
    <section id="tech-stack" className="w-full py-12 md:py-16 bg-transparent select-none">
      <div className="container-custom">
        
        {/* Header: STACK left | VIEW ALL right (no top border) */}
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <span className="font-primary text-xs sm:text-sm font-bold tracking-widest text-gray-500 dark:text-gray-400 uppercase">
            STACK
          </span>

          <Link
            href="/tech-stack"
            className="inline-flex items-center gap-1.5 font-primary text-xs sm:text-sm font-bold tracking-wider text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors uppercase group"
          >
            <span>VIEW ALL</span>
            <svg 
              width="13" 
              height="13" 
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
          </Link>
        </div>

        {/* Tech Stack Pills List using portfolio fonts (Outfit / Inter) */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          {featuredTechStack.map((tech) => (
            <div
              key={tech}
              className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-lg border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 font-secondary text-sm font-medium text-gray-800 dark:text-gray-200 shadow-xs hover:border-blue-500 dark:hover:border-blue-400 transition-all cursor-default"
            >
              {tech}
            </div>
          ))}

          {/* "+ more" dashed pill linking to full tech stack */}
          <Link
            href="/tech-stack"
            className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-lg border border-dashed border-gray-300 dark:border-slate-700 bg-transparent font-secondary text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500 dark:hover:border-blue-400 transition-all cursor-pointer inline-flex items-center"
          >
            + more
          </Link>
        </div>

      </div>
    </section>
  );
}
