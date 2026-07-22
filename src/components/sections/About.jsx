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
    <section id="about" className="w-full relative">
      <div className="grid grid-cols-1 md:grid-cols-2 w-full min-h-[600px]">
        
        {/* Left Column: Light Workflow Section */}
        <div className="bg-transparent p-8 sm:p-12 md:p-16 lg:p-20 xl:p-24 flex flex-col justify-center">
          <div className="max-w-xl">
            <h2 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-black tracking-tight text-black font-primary uppercase mb-8 leading-[0.95]">
              THE<br />WORKFLOW
            </h2>
            <p className="text-gray-800 text-base sm:text-lg leading-relaxed font-normal">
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
              complex requirements into fast web pages with
              Next.js, React.js and Tailwind CSS, and
              smooth mobile applications with Flutter.
            </p>
          </div>
        </div>

        {/* Right Column: Dark Core Principles Section (Accordion Dropdown) */}
        <div className="bg-black text-white p-8 sm:p-12 md:p-16 lg:p-20 xl:p-24 flex flex-col justify-center">
          <div className="max-w-xl">
            <h3 className="text-xl sm:text-2xl font-bold tracking-wider text-white uppercase mb-4 font-primary">
              CORE PRINCIPLES
            </h3>
            
            <div className="w-full border-b border-neutral-800 mb-6" />

            <div className="divide-y divide-neutral-800/60">
              {principles.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                  <div key={item.number} className="py-4 first:pt-0 last:pb-0">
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
    </section>
  );
}
