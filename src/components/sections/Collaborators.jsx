"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeader } from "../ui";
import { CanvasRevealEffect } from "../ui/canvas-reveal-effect";
import styles from "@/styles/sections/Collaborators.module.css";

const collaborators = [
  {
    initials: "DB",
    name: "Dhennis Sewel Bagtas",
    role: "AI Trainer | Full-Stack Developer",
    colors: [[59, 130, 246]],
    bgClass: "bg-blue-900",
  },
  {
    initials: "CL",
    name: "Charles Ivan Lunita",
    role: "AI Trainer | Full-Stack Developer",
    colors: [
      [236, 72, 153],
      [232, 121, 249],
    ],
    bgClass: "bg-pink-900",
  },
  {
    initials: "NG",
    name: "Nathaniel Garcia",
    role: "AI Trainer | Full-Stack Developer",
    colors: [[34, 197, 94]],
    bgClass: "bg-emerald-900",
  },
  {
    initials: "MJ",
    name: "Marc Joseph Carmona",
    role: "AI Trainer | Front-End Developer | UI/UX Designer",
    colors: [[14, 165, 233]],
    bgClass: "bg-sky-900",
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
      style={{
        position: "absolute",
        height: "1.5rem",
        width: "1.5rem",
        color: "rgba(255, 255, 255, 0.3)",
      }}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
    </svg>
  );
};

const Card = ({ title, icon, children, description, hoverColor }) => {
  const [hovered, setHovered] = useState(false);

  // Convert RGB array to darker CSS color for background (30% brightness)
  const bgColor = hoverColor
    ? `rgb(${Math.floor(hoverColor[0] * 0.3)}, ${Math.floor(hoverColor[1] * 0.3)}, ${Math.floor(hoverColor[2] * 0.3)})`
    : "transparent";

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={styles.revealCard}
      style={{
        backgroundColor: hovered ? bgColor : "transparent",
        transition: "background-color 0.3s ease",
      }}
    >
      {/* Corner Icons */}
      <CornerIcon className={styles.cornerTopLeft} />
      <CornerIcon className={styles.cornerTopRight} />
      <CornerIcon className={styles.cornerBottomLeft} />
      <CornerIcon className={styles.cornerBottomRight} />

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={styles.revealOverlay}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

      <div className={styles.revealContent}>
        <div
          className={styles.revealIcon}
          style={{
            transform: hovered ? "scale(1.1)" : "scale(1)",
            opacity: hovered ? 0 : 1,
          }}
        >
          {icon}
        </div>
        <h3
          className={styles.revealTitle}
          style={{
            opacity: hovered ? 1 : 0,
            transform: hovered ? "translateY(-0.5rem)" : "translateY(0)",
          }}
        >
          {title}
        </h3>
        <p
          className={styles.revealDescription}
          style={{
            opacity: hovered ? 1 : 0,
          }}
        >
          {description}
        </p>
      </div>
    </div>
  );
};

const Icon = ({ children }) => {
  return <span className={styles.iconText}>{children}</span>;
};

export default function Collaborators() {
  return (
    <section id="collaborators" className={styles.collaborators}>
      <div className="container">
        <SectionHeader tag="Connections" title="Collaborators" />
        <div className={styles.collaboratorsGrid}>
          {collaborators.map((collab) => (
            <Card
              key={collab.name}
              title={collab.name}
              description={collab.role}
              icon={<Icon>{collab.initials}</Icon>}
              hoverColor={collab.colors[0]}
            >
              <CanvasRevealEffect
                animationSpeed={3}
                containerClassName={styles.canvasContainer}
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
