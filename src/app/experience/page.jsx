"use client";

import { Navbar } from "@/components/sections";
import { experiences } from "@/data/experience";

export default function ExperiencePage() {
  return (
    <>
      <Navbar />
      <div className="w-full pt-16 md:pt-0 pl-0 md:pl-56 lg:pl-60 pb-0 transition-all duration-300 flex flex-col min-h-screen">
        <main className="flex-1 pt-6 md:pt-16">
          <section className="section-padding !pt-6 !pb-12 bg-transparent relative select-none">
            <div className="container-custom">
              
              {/* Page Header */}
              <div className="mb-10 md:mb-16">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-primary text-dark dark:text-white tracking-tight mb-3">
                  EXPERIENCE
                </h1>
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 max-w-2xl font-secondary leading-relaxed">
                  Building across front-end engineering and UI/UX design &mdash; from enterprise solutions and 3D web platforms to production-ready applications.
                </p>
              </div>

              {/* Connected Timeline List (Matching reference design) */}
              <div className="relative flex flex-col">
                {experiences.map((exp, idx) => {
                  const isLast = idx === experiences.length - 1;

                  return (
                    <div key={exp.id} className="relative flex flex-col">
                      {/* Vertical Timeline Guide Line */}
                      {!isLast && (
                        <div className="absolute left-6 top-14 bottom-0 w-[1px] bg-gray-200 dark:bg-slate-800" />
                      )}

                      {/* Company Header Row: Avatar Badge + Company Info */}
                      <div className="flex items-start gap-4 sm:gap-5 z-10">
                        {/* Company Initials Avatar Card */}
                        <div className="w-12 h-12 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-center font-primary font-bold text-xs sm:text-sm text-gray-700 dark:text-gray-300 shadow-xs shrink-0">
                          {exp.initials}
                        </div>

                        {/* Company Details */}
                        <div className="pt-0.5">
                          <h2 className="text-lg sm:text-xl font-bold font-primary text-dark dark:text-white">
                            {exp.company}
                          </h2>
                          <p className="text-xs sm:text-sm font-secondary text-gray-500 dark:text-gray-400 mt-0.5">
                            {exp.employmentType} {exp.duration && `\u2022 ${exp.duration}`}
                          </p>
                          {exp.location && (
                            <p className="text-xs font-secondary text-gray-400 dark:text-gray-500 mt-0.5">
                              {exp.location}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Nested Role Details (Indented under company with timeline connector) */}
                      <div className="pl-16 sm:pl-17 pt-5 pb-12 sm:pb-14 flex flex-col items-start w-full">
                        {/* Role Title */}
                        <h3 className="text-base sm:text-lg font-bold font-primary text-dark dark:text-white mb-1">
                          {exp.role}
                        </h3>

                        {/* Dates Subtitle */}
                        <p className="text-[11px] sm:text-xs font-primary font-bold tracking-wider text-gray-400 dark:text-gray-500 uppercase mb-3">
                          {exp.dates}
                        </p>

                        {/* Role Description */}
                        <p className="text-sm sm:text-base font-secondary text-gray-600 dark:text-gray-300 leading-relaxed mb-4 max-w-2xl whitespace-pre-line">
                          {exp.description}
                        </p>

                        {/* Skills / Tech Stack Pills */}
                        {exp.skills && exp.skills.length > 0 && (
                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            {exp.skills.map((skill) => (
                              <span
                                key={skill}
                                className="px-3 py-1.5 rounded-lg border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 font-secondary text-xs text-gray-700 dark:text-gray-300 shadow-xs"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          </section>
        </main>
      </div>
    </>
  );
}
