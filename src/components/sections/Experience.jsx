"use client";

import Link from "next/link";
import { homeExperiences } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="w-full pt-16 pb-8 md:pt-20 md:pb-12 bg-transparent select-none">
      <div className="container-custom">
        
        {/* Header: 03 — EXPERIENCE left | FULL HISTORY right */}
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <span className="font-primary text-xs sm:text-sm font-bold tracking-widest text-gray-500 dark:text-gray-400 uppercase">
            03 &mdash; EXPERIENCE
          </span>

          <Link
            href="/experience"
            className="inline-flex items-center gap-1.5 font-primary text-xs sm:text-sm font-bold tracking-wider text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors uppercase group"
          >
            <span>FULL HISTORY</span>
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

        {/* Experience Rows List (matching reference image) */}
        <div className="border-t border-gray-200 dark:border-slate-800">
          {homeExperiences.map((item) => (
            <Link
              key={item.id}
              href="/experience"
              className="border-b border-gray-200 dark:border-slate-800 py-4 sm:py-5 flex items-center justify-between gap-4 group cursor-pointer transition-colors block"
            >
              {/* Year */}
              <span className="font-secondary text-xs sm:text-sm text-gray-400 dark:text-gray-500 font-medium w-14 sm:w-20 shrink-0">
                {item.year}
              </span>

              {/* Role Title */}
              <h3 className="font-primary font-bold text-sm sm:text-base md:text-lg text-dark dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex-1">
                {item.role}
              </h3>

              {/* Company / Organization */}
              <span className="font-secondary text-xs sm:text-sm text-gray-500 dark:text-gray-400 text-right shrink-0">
                {item.company}
              </span>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
