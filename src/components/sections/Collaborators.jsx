"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CanvasRevealEffect } from "../ui/canvas-reveal-effect";

const collaborators = [
  {
    initials: "DB",
    name: "Dhennis Sewel Bagtas",
    role: "Full-Stack Developer",
    colors: [[59, 130, 246]], // Blue
  },
  {
    initials: "CL",
    name: "Charles Ivan Lunita",
    role: "Full-Stack Developer",
    colors: [
      [236, 72, 153],
      [232, 121, 249],
    ], // Pink
  },
  {
    initials: "NG",
    name: "Nathaniel Garcia",
    role: "Full-Stack Developer",
    colors: [[34, 197, 94]], // Green
  },
  {
    initials: "MJ",
    name: "Marc Joseph Carmona",
    role: "Front-End Developer",
    colors: [[14, 165, 233]], // Sky
  },
];

const CornerIcon = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className={className}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
    </svg>
  );
};

const Card = ({ title, icon, children, description }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 group/canvas-card flex items-center justify-center min-h-[20rem] max-w-sm w-full mx-auto p-4 relative overflow-hidden rounded-3xl transition-shadow hover:shadow-2xl"
    >
      <CornerIcon className="absolute h-6 w-6 -top-3 -left-3 text-gray-300 dark:text-slate-700 group-hover/canvas-card:text-gray-400 transition-colors" />
      <CornerIcon className="absolute h-6 w-6 -bottom-3 -left-3 text-gray-300 dark:text-slate-700 group-hover/canvas-card:text-gray-400 transition-colors" />
      <CornerIcon className="absolute h-6 w-6 -top-3 -right-3 text-gray-300 dark:text-slate-700 group-hover/canvas-card:text-gray-400 transition-colors" />
      <CornerIcon className="absolute h-6 w-6 -bottom-3 -right-3 text-gray-300 dark:text-slate-700 group-hover/canvas-card:text-gray-400 transition-colors" />

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 w-full h-full"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 flex flex-col items-center justify-center w-full">
        <div className="text-center group-hover/canvas-card:-translate-y-4 group-hover/canvas-card:opacity-0 transition duration-300 w-full mx-auto flex items-center justify-center">
          <span className="text-4xl font-bold text-gray-300 dark:text-slate-600">{icon}</span>
        </div>
        
        <h3 className="text-dark dark:text-white text-xl md:text-2xl font-bold text-center opacity-0 group-hover/canvas-card:opacity-100 relative z-10 mt-4 font-primary transition duration-300">
          {title}
        </h3>
        
        <p className="text-sm text-gray-600 dark:text-slate-300 text-center opacity-0 group-hover/canvas-card:opacity-100 relative z-10 mt-2 transition duration-300 font-medium">
          {description}
        </p>
      </div>
    </div>
  );
};

export default function Collaborators() {
  return (
    <section id="collaborators" className="section-padding bg-transparent">
      <div className="container-custom">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wider font-semibold text-primary mb-2">Connections</p>
          <h2 className="section-title mb-0 font-primary font-bold text-dark dark:text-white">Collaborators</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {collaborators.map((collab) => (
            <Card
              key={collab.name}
              title={collab.name}
              description={collab.role}
              icon={collab.initials}
            >
              <CanvasRevealEffect
                animationSpeed={3}
                containerClassName="bg-blue-50"
                colors={collab.colors}
                dotSize={2}
              />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
