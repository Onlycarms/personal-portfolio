"use client";

import { useEffect, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ContactModalProps } from "../types/contact.types";

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  // Prevent scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-dark/60 backdrop-blur-sm z-[100]"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 flex items-center justify-center p-4 z-[101] pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-white border border-gray-200 rounded-none w-full max-w-lg shadow-2xl overflow-hidden pointer-events-auto relative"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact modal"
                className="absolute top-6 right-6 w-10 h-10 bg-gray-50 hover:bg-gray-100 text-gray-500 rounded-none flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>

              <div className="p-8 md:p-10">
                <h3 className="text-4xl md:text-5xl font-bold text-dark mb-8 font-primary uppercase tracking-tight leading-none">
                  START A <br />
                  <span className="text-primary">PROJECT</span>
                </h3>

                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-dark tracking-widest uppercase">
                        Name
                      </label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        required
                        className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-dark placeholder-gray-400 font-medium"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-dark tracking-widest uppercase">
                        Email
                      </label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        required
                        className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-dark placeholder-gray-400 font-medium"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-dark tracking-widest uppercase">
                      Message
                    </label>
                    <textarea
                      placeholder="Tell me about your vision..."
                      rows={4}
                      required
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-dark placeholder-gray-400 font-medium resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-dark hover:bg-black shadow-lg shadow-dark/20 text-white text-lg font-bold uppercase tracking-widest mt-2 rounded-none transition-colors cursor-pointer"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
