"use client";

import { useState } from "react";
import { TextHoverEffect } from "@/shared/components/ui";
import { siteConfig } from "@/shared/config/site";
import styles from "./ContactFooter.module.css";
import { ContactModal } from "./ContactModal";

export function ContactFooter() {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  return (
    <>
      <footer id="contact" data-theme="dark" className={styles.footer}>
        <div className={`${styles.footerBackground} hidden 2xl:block`}>
          {/* Gradient orbs */}
          <div className={styles.gradientOrb1}></div>
          <div className={styles.gradientOrb2}></div>
          <div className={styles.gradientOrb3}></div>
        </div>

        <div className={styles.footerContent}>
          {/* CTA & Copyright Section */}
          <div className="container-custom w-full pt-10 pb-8 sm:pt-12 sm:pb-8 md:pt-14 md:pb-10 relative z-20 flex flex-col md:flex-row justify-between items-start md:items-end gap-8 md:gap-12">
            {/* Left Column: CTA & Socials */}
            <div className="flex flex-col items-start text-left w-full md:w-auto">
              <div
                onClick={() => setIsModalOpen(true)}
                className="inline-flex flex-col items-start cursor-pointer group mb-8 md:mb-10"
              >
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white leading-tight font-primary transition-colors duration-300 mb-1 opacity-90">
                  Building a product?
                </h2>
                <div className="flex items-center gap-3 sm:gap-4 md:gap-6">
                  <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-tight font-primary group-hover:text-primary transition-colors duration-300 tracking-tight uppercase">
                    Let&apos;s Talk
                  </span>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-full bg-primary flex items-center justify-center text-white shadow-xl shadow-primary/20 group-hover:bg-primary-dark group-hover:scale-110 transition-all duration-300 relative mt-1 sm:mt-2 md:mt-0">
                    {/* Subtle continuous pulse behind the button */}
                    <div className="absolute inset-0 rounded-full bg-primary/30 animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                    <svg
                      className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 transform group-hover:translate-x-2 transition-transform duration-300 relative z-10"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="3"
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      ></path>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Social Links (Text format to match inspiration) */}
              <div className="flex items-center gap-6 text-sm md:text-base font-bold text-white tracking-widest uppercase">
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-light transition-colors duration-300"
                >
                  LinkedIn
                </a>
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-light transition-colors duration-300"
                >
                  GitHub
                </a>
              </div>
            </div>

            {/* Right Column: Copyright (1 Line & Centered on Mobile) */}
            <div className="text-center md:text-right flex items-center justify-center md:justify-end text-xs md:text-sm font-bold text-white tracking-widest uppercase opacity-90 leading-relaxed pb-1 w-full md:w-auto mt-6 md:mt-0">
              <span>
                &copy; {siteConfig.copyrightYear} {siteConfig.name}. All Rights
                Reserved.
              </span>
            </div>
          </div>

          {/* Large "marc" text (Hidden on mobile and iPads, visible on large desktop 2xl+) */}
          <div className={`${styles.footerNameContainer} hidden 2xl:flex`}>
            <TextHoverEffect text="MARC" />
          </div>
        </div>
      </footer>

      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
