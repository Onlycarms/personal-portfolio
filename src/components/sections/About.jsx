"use client";

import { useState } from "react";

const principles = [
  {
    number: "01",
    title: "CODE-FIRST UX",
    description: "Architect intuitive, accessible, and responsive user journeys directly in code—aligning visual craft, micro-interactions, and front-end state from day one."
  },
  {
    number: "02",
    title: "ACCOUNTABLE INNOVATION",
    description: "Leverage AI-assisted workflows as a catalyst to accelerate rapid prototyping and delivery, while always maintaining full ownership of the underlying architecture and application logic."
  },
  {
    number: "03",
    title: "RAPID PROTOTYPING",
    description: "Engineer functional prototypes and production-ready products that solve real-world bottlenecks, measuring every build's true value by its everyday impact on users and businesses."
  },
  {
    number: "04",
    title: "COLLABORATIVE GROWTH",
    description: "Bridge design and engineering while actively supporting the success of peers, recognizing that shared knowledge and clear communication create a stronger environment for teams and products to grow."
  }
];

export default function About() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="about" className="w-full flex flex-col">
      
      {/* Row 1: Light Workflow Section (Title Left 50% | Description Right 50%) */}
      <div className="w-full bg-transparent py-8 sm:py-12 md:py-16 xl:py-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 md:gap-10 xl:gap-16 items-start">
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-black tracking-tight text-black font-primary uppercase leading-[0.95]">
                THE<br />WORKFLOW
              </h2>
            </div>

            <div>
              <p className="text-gray-800 text-base sm:text-lg xl:text-xl leading-relaxed font-normal">
                Great products aren&apos;t just handed off; they are engineered from the first interaction. As a{" "}
                <span className="text-primary font-bold">
                  UX &amp; Product Engineer
                </span>
                , my priority is the end-user experience—bridging intuitive interaction design with solid front-end architecture. Through code-first UI/UX and AI-assisted workflows, I accelerate rapid prototyping while keeping full ownership of system logic and user flows. This approach lets me turn complex requirements into production-ready web applications with{" "}
                <span className="text-primary font-bold">
                  React, Next.js, and Tailwind CSS
                </span>
                , and smooth mobile apps with{" "}
                <span className="text-primary font-bold">
                  Flutter
                </span>
                .
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Row 2: Dark Core Principles Section (Title Left 50% | Accordion Right 50%) */}
      <div className="w-full bg-black text-white py-14 sm:py-16 md:py-20 xl:py-24 relative overflow-hidden">
        {/* Minimalist background dotted matrix overlay with slanting bottom-left fade */}
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_80%_100%_at_0%_100%,#000_25%,transparent_85%)]" />

        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 md:gap-10 xl:gap-16 items-start">
          
            {/* Left Column: CORE PRINCIPLES Title */}
            <div>
              <h3 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-black tracking-wider text-white uppercase font-primary leading-[0.95]">
                CORE<br />PRINCIPLES
              </h3>
            </div>

            {/* Right Column: Accordion List */}
            <div>
              <div className="divide-y divide-neutral-800/60 border-t border-b border-neutral-800/80">
                {principles.map((item, index) => {
                  const isOpen = openIndex === index;
                  return (
                    <div key={item.number} className="py-4 first:pt-4 last:pb-4">
                      <button
                        onClick={() => toggleAccordion(index)}
                        className="w-full flex items-center justify-between text-left group focus:outline-none py-2 cursor-pointer"
                        aria-expanded={isOpen}
                      >
                        <div className="flex items-center space-x-3">
                          <span className="text-primary font-bold text-base md:text-lg font-mono">
                            {item.number}
                          </span>
                          <h4 className="text-white font-bold text-base md:text-lg tracking-wide uppercase font-primary group-hover:text-primary transition-colors">
                            {item.title}{" "}
                            <span className="text-primary font-bold ml-0.5">*</span>
                          </h4>
                        </div>
                        <div className={`w-8 h-8 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-primary transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 bg-primary/10 border-primary/30' : 'group-hover:border-neutral-700'}`}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="6 9 12 15 18 9"></polyline>
                          </svg>
                        </div>
                      </button>

                      <div
                        className={`grid transition-all duration-300 ease-in-out ${
                          isOpen ? 'grid-rows-[1fr] opacity-100 mt-2' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="text-neutral-400 text-sm md:text-base leading-relaxed pl-8 sm:pl-9 pr-4 font-normal">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
