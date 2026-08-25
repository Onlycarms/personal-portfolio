"use client";

import { useState } from "react";
import styles from "@/styles/sections/Footer.module.css";
import { TextHoverEffect } from "@/components/ui/text-hover-effect";
import { ContactModal } from "@/components/ui/ContactModal";

export default function Footer() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <footer id="contact" className={styles.footer}>
        <div className={styles.footerBackground}>
          {/* Gradient orbs */}
          <div className={styles.gradientOrb1}></div>
          <div className={styles.gradientOrb2}></div>
          <div className={styles.gradientOrb3}></div>
        </div>

        <div className={styles.footerContent}>
          {/* CTA & Copyright Section */}
          <div className="container-custom w-full mb-12 mt-16 relative z-20 flex flex-col md:flex-row justify-between items-end gap-12">
            
            {/* Left Column: CTA & Socials */}
            <div className="flex flex-col items-start text-left w-full md:w-auto">
              <div 
                onClick={() => setIsModalOpen(true)}
                className="inline-flex flex-col items-start cursor-pointer group mb-8 md:mb-10"
              >
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white leading-tight font-primary transition-colors duration-300 mb-1 opacity-90">
                  Anything in Mind?
                </h2>
                <div className="flex items-center gap-3 sm:gap-4 md:gap-6">
                  <span className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-tight font-primary group-hover:text-primary transition-colors duration-300 tracking-tight uppercase">
                    Let&apos;s Talk
                  </span>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 rounded-full bg-primary flex items-center justify-center text-white shadow-xl shadow-primary/20 group-hover:bg-primary-dark group-hover:scale-110 transition-all duration-300 relative mt-1 sm:mt-2 md:mt-0">
                    {/* Subtle continuous pulse behind the button */}
                    <div className="absolute inset-0 rounded-full bg-primary/30 animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    <svg 
                      className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 transform group-hover:translate-x-2 transition-transform duration-300 relative z-10" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Social Links (Text format to match inspiration) */}
              <div className="flex items-center gap-6 text-sm md:text-base font-bold text-white tracking-widest uppercase">
                <a href="https://www.linkedin.com/in/marc-joseph-carmona" target="_blank" rel="noopener noreferrer" className="hover:text-primary-light transition-colors duration-300">
                  LinkedIn
                </a>
                <a href="https://github.com/Onlycarms" target="_blank" rel="noopener noreferrer" className="hover:text-primary-light transition-colors duration-300">
                  GitHub
                </a>
              </div>
            </div>

            {/* Right Column: Copyright (1 Line & Centered on Mobile) */}
            <div className="text-center md:text-right flex items-center justify-center md:justify-end text-xs md:text-sm font-bold text-white tracking-widest uppercase opacity-90 leading-relaxed pb-1 w-full md:w-auto mt-8 md:mt-0">
              <span>&copy; 2026 Marc Carmona. All Rights Reserved.</span>
            </div>
            
          </div>

          {/* Large "marc" text (Hidden on mobile, visible on md+) */}
          <div className={`${styles.footerNameContainer} hidden md:flex`}>
            <TextHoverEffect text="MARC" />
          </div>
        </div>
      </footer>

      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
