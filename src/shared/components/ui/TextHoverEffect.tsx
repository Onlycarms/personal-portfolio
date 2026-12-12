"use client";

import { useRef, useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import styles from "./TextHoverEffect.module.css";

export interface TextHoverEffectProps {
  text?: string;
  duration?: number;
}

export function TextHoverEffect({
  text = "ACET",
  duration,
}: TextHoverEffectProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [hovered, setHovered] = useState<boolean>(false);
  const [maskPosition, setMaskPosition] = useState<{ cx: string; cy: string }>({
    cx: "50%",
    cy: "50%",
  });

  const handleMouseMove = (e: MouseEvent<SVGSVGElement>) => {
    if (svgRef.current) {
      const svgRect = svgRef.current.getBoundingClientRect();
      const cxPercentage = ((e.clientX - svgRect.left) / svgRect.width) * 100;
      const cyPercentage = ((e.clientY - svgRect.top) / svgRect.height) * 100;
      setMaskPosition({
        cx: `${cxPercentage}%`,
        cy: `${cyPercentage}%`,
      });
    }
  };

  return (
    <svg
      ref={svgRef}
      width="100%"
      height="100%"
      viewBox="0 0 300 100"
      xmlns="http://www.w3.org/2000/svg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      className={styles.svg}
    >
      <defs>
        <linearGradient
          id="textGradient"
          gradientUnits="userSpaceOnUse"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          {hovered && (
            <>
              <stop offset="0%" stopColor="#eab308" />
              <stop offset="25%" stopColor="#ef4444" />
              <stop offset="50%" stopColor="#3b82f6" />
              <stop offset="75%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </>
          )}
        </linearGradient>

        <motion.radialGradient
          id="revealMask"
          gradientUnits="userSpaceOnUse"
          r="20%"
          initial={{ cx: "50%", cy: "50%" }}
          animate={maskPosition}
          transition={{ duration: duration ?? 0, ease: "easeOut" }}
        >
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </motion.radialGradient>
        <mask id="textMask">
          <rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            fill="url(#revealMask)"
          />
        </mask>
      </defs>

      {/* 1. Gradient Fill Text (Revealed by Mask) - Renders First (Bottom Layer) */}
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        stroke="none"
        strokeWidth="0"
        mask="url(#textMask)"
        className={`${styles.textCommon}`}
        style={{ fill: "url(#textGradient)" }}
      >
        {text}
      </text>

      {/* 2. Base Stroke Text - Renders Last (Top Layer) to maintain border color */}
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        strokeWidth="0.15"
        className={`${styles.textCommon} ${styles.textStroke}`}
        style={{ opacity: 0.5 }}
      >
        {text}
      </text>
    </svg>
  );
}
