"use client";

import { Navbar } from "@/components/sections";
import { categorizedTechStack } from "@/data/techStack";

export default function TechStackPage() {
  return (
    <>
      <Navbar />
      <div className="w-full pt-16 md:pt-0 pl-0 md:pl-56 lg:pl-60 pb-0 transition-all duration-300 flex flex-col min-h-screen">
        <main className="flex-1 pt-6 md:pt-16">
          <section className="section-padding !pt-6 !pb-12 bg-transparent relative select-none">
            <div className="container-custom !px-7 sm:!px-11 md:!px-14 lg:!px-18 xl:!px-22 translate-x-[4px]">
              
              {/* Page Header */}
              <div className="mb-10 md:mb-16">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-primary text-dark dark:text-white tracking-tight mb-3">
                  TECH STACK
                </h1>
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 max-w-2xl font-secondary leading-relaxed">
                  The tools, frameworks, and platforms I reach for &mdash; across the front end, back end, infrastructure, and AI.
                </p>
              </div>

              {/* Categorized Tech Stacks Grouped Layout (Image 2 style) */}
              <div className="flex flex-col space-y-12 sm:space-y-14">
                {categorizedTechStack.map((group) => (
                  <div key={group.category} className="flex flex-col items-start w-full">
                    {/* Category Label */}
                    <div className="mb-4">
                      <span className="font-primary text-xs font-bold tracking-widest text-gray-400 dark:text-gray-400 uppercase">
                        {group.category}
                      </span>
                    </div>

                    {/* Skill Badges / Pills */}
                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full">
                      {group.skills.map((skill) => (
                        <div
                          key={skill}
                          className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-lg border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 font-secondary text-sm font-medium text-gray-800 dark:text-gray-200 shadow-xs hover:border-blue-500 dark:hover:border-blue-400 transition-all cursor-default"
                        >
                          {skill}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </section>
        </main>
      </div>
    </>
  );
}
