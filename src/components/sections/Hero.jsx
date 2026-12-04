"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { featuredTechStack } from "@/data/techStack";
import { ContactModal } from "@/components/ui/ContactModal";

export default function Hero() {
  const [isTechHovered, setIsTechHovered] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <>
      <section id="home" className="relative w-full flex flex-col">
        {/* =================================================================== */}
        {/* Visual Hero Stage (Portrait + Side Columns + Giant Front Title)     */}
        {/* =================================================================== */}
        <div className="relative w-full flex flex-col pt-20 sm:pt-24 lg:pt-0 lg:min-h-[680px] lg:h-[100svh] lg:max-h-[1080px] lg:overflow-hidden lg:justify-between">
          {/* Portrait + Fade Veil + Single H1 (grouped below lg, unboxed via lg:contents on lg+) */}
          <div className="relative w-full overflow-hidden pt-2 lg:contents">
            {/* Centered Portrait Layer (z-10) */}
            <div className="relative flex justify-center pointer-events-none select-none lg:absolute lg:inset-x-0 lg:bottom-0 lg:z-10">
              <div
                className="relative aspect-square w-[min(96vw,440px)] sm:w-[min(86vw,520px)] md:w-[min(78vw,580px)] -mt-6 sm:-mt-8 lg:mt-0 lg:w-[min(74vw,94svh)] xl:w-[min(70vw,98svh)] 2xl:w-[min(68vw,100svh)] lg:max-w-[1020px]"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,1) 58%, rgba(0,0,0,0.45) 80%, rgba(0,0,0,0) 98%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,1) 58%, rgba(0,0,0,0.45) 80%, rgba(0,0,0,0) 98%)",
                }}
              >
                <Image
                  src="/marc-carmona-full.webp"
                  alt="Marc Carmona"
                  fill
                  priority
                  sizes="(max-width: 639px) 96vw, (max-width: 1023px) 80vw, (max-width: 1536px) 74vw, 1020px"
                  className="object-contain object-bottom"
                />
              </div>
            </div>

            {/* Soft bottom fade veil to keep dark/blue title crisp over dark suit */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-36 lg:h-48 xl:h-56 z-20 bg-gradient-to-t from-[var(--background)] via-[var(--background)]/80 to-transparent"
            />

            {/* Giant Hero Title Layered In Front of Portrait (z-30) */}
            <div className="absolute inset-x-0 bottom-1 z-30 px-5 sm:px-8 lg:relative lg:inset-auto lg:order-2 lg:w-full lg:px-12 xl:px-16 lg:pb-6 xl:pb-8 pointer-events-none select-none">
              <h1 className="font-primary font-extrabold tracking-tight leading-[0.95] lg:leading-[0.94] text-[2.05rem] sm:text-[2.75rem] md:text-[3.35rem] lg:text-[clamp(3.25rem,5.5vw,6.5rem)]">
                <span className="text-dark block">Designing in code</span>
                <span className="text-primary block">
                  Engineering seamless products
                </span>
              </h1>
            </div>
          </div>

          {/* Left Role Column & Right Intro/CTA Column (stacked below on <lg, middle band on lg+) */}
          <div className="relative z-30 lg:z-20 lg:order-1 lg:flex-1 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 lg:gap-8 w-full px-5 sm:px-8 lg:px-12 xl:px-16 pt-5 pb-8 lg:pt-20 lg:pb-32 xl:pb-40 lg:pointer-events-none">
            {/* Left Column: Availability Badge + Role Headline */}
            <div className="pointer-events-auto lg:max-w-[250px] xl:max-w-[310px] 2xl:max-w-[360px] text-left">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-sm border border-slate-200/90 shadow-xs px-3.5 py-1.5 mb-3 lg:mb-4">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                <span className="font-primary text-xs font-semibold text-slate-700 tracking-wide">
                  Available for Work
                </span>
              </div>

              <p className="font-primary font-bold text-dark text-lg sm:text-xl md:text-2xl lg:text-[1.85rem] xl:text-[2.3rem] 2xl:text-[2.5rem] leading-snug lg:leading-[1.12] tracking-tight">
                Code-First{" "}
                <br className="hidden lg:inline" />
                UX &amp; Product{" "}
                <br className="hidden lg:inline" />
                Engineer
              </p>
            </div>

            {/* Right Column: Intro Bio + Arrow-in-Circle CTA + Socials */}
            <div className="pointer-events-auto max-w-xl lg:max-w-[270px] xl:max-w-[340px] 2xl:max-w-[380px] text-left lg:ml-auto">
              <p className="text-slate-600 text-sm sm:text-base lg:text-[13px] xl:text-[15px] leading-relaxed font-secondary mb-5 lg:mb-6">
                Hi, I&apos;m Marc Carmona, a UX &amp; Product Engineer
                specializing in code-first UI/UX. As an Interaction Architect
                and Rapid Prototyper, I turn user journeys directly into fast,
                production-ready digital products.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsContactModalOpen(true)}
                  className="group inline-flex items-center gap-3 rounded-full bg-primary hover:bg-primary-dark text-white p-1.5 pr-6 lg:pr-7 font-primary font-semibold text-sm lg:text-[15px] shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer"
                >
                  <span className="w-8 h-8 lg:w-9 lg:h-9 rounded-full bg-white text-primary flex items-center justify-center shrink-0">
                    <svg
                      className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform duration-200"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14" />
                      <path d="M13 5l7 7-7 7" />
                    </svg>
                  </span>
                  <span>Let&apos;s Talk</span>
                </button>

                {/* Social Links */}
                <div className="flex items-center gap-2.5">
                  <a
                    href="https://github.com/Onlycarms"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-slate-300/90 bg-white/80 backdrop-blur-xs flex items-center justify-center text-slate-600 hover:text-primary hover:border-primary transition-colors"
                    aria-label="GitHub Profile"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                    </svg>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/marc-joseph-carmona"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-slate-300/90 bg-white/80 backdrop-blur-xs flex items-center justify-center text-slate-600 hover:text-primary hover:border-primary transition-colors"
                    aria-label="LinkedIn Profile"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =================================================================== */}
        {/* Compact Interactive Stats Strip Below Hero                          */}
        {/* =================================================================== */}
        <div className="relative z-40 w-full border-t border-b border-slate-200/80 bg-white/60 backdrop-blur-xs py-6 sm:py-8 md:py-9">
          <div className="container-custom">
            <div className="grid grid-cols-3 gap-3 sm:gap-6 md:gap-8 w-full relative">
              {/* Stat 1: <1 Year Experience (Routes to /experience) */}
              <Link
                href="/experience"
                className="text-left group cursor-pointer select-none block"
              >
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-dark group-hover:text-primary transition-colors duration-300 mb-1 font-primary">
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
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-dark group-hover:text-primary transition-colors duration-300 mb-1 font-primary">
                  5+
                </h3>
                <p className="text-gray-500 group-hover:text-gray-900 text-[11px] sm:text-xs md:text-sm font-medium transition-colors font-secondary leading-tight">
                  Projects Completed
                </p>
              </Link>

              {/* Stat 3: 15+ Tools & Technologies (Hover Popover) */}
              <div
                onClick={() => setIsTechHovered((prev) => !prev)}
                onMouseEnter={() => setIsTechHovered(true)}
                onMouseLeave={() => setIsTechHovered(false)}
                className="text-left group cursor-default select-none relative block"
              >
                {isTechHovered && (
                  <div className="absolute bottom-full mb-4 right-0 sm:left-1/2 md:left-0 sm:-translate-x-1/2 md:translate-x-0 z-50 bg-white border border-gray-200 p-3 sm:p-4 rounded-xl shadow-xl pointer-events-auto min-w-[260px] sm:min-w-[300px]">
                    {/* Decorative pointer arrow */}
                    <div className="absolute -bottom-2 right-6 sm:left-1/2 md:left-11 sm:-translate-x-1/2 w-4 h-4 bg-white border-r border-b border-gray-200 rotate-45" />

                    <div className="text-[10px] font-primary font-bold uppercase tracking-widest text-gray-500 mb-2.5 px-0.5 flex items-center border-b border-gray-100 pb-1.5 whitespace-nowrap">
                      <span>TECH STACK</span>
                    </div>

                    {/* Text Badges / Pills list */}
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 max-w-[280px] sm:max-w-[320px] py-1">
                      {featuredTechStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md border border-gray-200 bg-gray-50 font-secondary text-xs font-medium text-gray-700 shadow-xs"
                        >
                          {tech}
                        </span>
                      ))}
                      <span className="px-2.5 py-1 rounded-md border border-dashed border-gray-300 bg-transparent font-secondary text-xs font-medium text-gray-400">
                        + more
                      </span>
                    </div>
                  </div>
                )}

                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-dark group-hover:text-primary transition-colors duration-300 mb-1 font-primary">
                  15+
                </h3>
                <p className="text-gray-500 group-hover:text-gray-900 text-[11px] sm:text-xs md:text-sm font-medium transition-colors flex items-center justify-start gap-1 font-secondary leading-tight">
                  <span>Tools &amp; Technologies</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Modal triggered by Hero "Let's Talk" CTA */}
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
    </>
  );
}

