"use client";

import { useState } from "react";

const principles = [
  {
    number: "01",
    title: "USER-CENTRIC FOCUS",
    description: "Prioritize the end-user's experience by focusing energy on creating intuitive, accessible, and visually engaging front-end designs before adding complex background logic."
  },
  {
    number: "02",
    title: "ACCOUNTABLE INNOVATION",
    description: "Leverage modern tools as a catalyst to accelerate delivery and boost productivity, while always maintaining total ownership and a deep understanding of the foundational code."
  },
  {
    number: "03",
    title: "PRACTICAL IMPACT",
    description: "Direct technical skills toward solving real-world problems, measuring a project's true value by its direct, positive impact on the people and businesses who use it daily."
  },
  {
    number: "04",
    title: "COLLABORATIVE GROWTH",
    description: "Build strong professional networks and actively support the success of peers, recognizing that sharing opportunities and maintaining good communication creates a better environment for everyone to grow."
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
              <h2 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-black tracking-tight text-black dark:text-white font-primary uppercase leading-[0.95]">
                THE<br />WORKFLOW
              </h2>
            </div>

            <div>
              <p className="text-gray-800 dark:text-gray-300 text-base sm:text-lg xl:text-xl leading-relaxed font-normal">
                Development is no longer just written; it is composed. As a{" "}
                <span className="text-primary font-bold">
                  Front-End Developer and UI/UX Designer
                </span>
                , my absolute priority is the end-user experience. I 
                bridge the gap between intuitive design and technical 
                architecture. My process isn't about manual coding—it is 
                about high-level orchestration. By using AI tools as a catalyst 
                to accelerate delivery, I shift my focus away from routine 
                tasks and dedicate my energy to what truly matters: 
                crafting clear, accessible, and engaging interfaces. 
                This approach allows me to seamlessly transform 
                complex requirements into fast web pages with{" "}
                <span className="text-primary font-bold">
                  Next.js, React.js and Tailwind CSS
                </span>
                , and smooth mobile applications with{" "}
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
