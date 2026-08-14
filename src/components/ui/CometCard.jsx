"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform, useAnimationFrame } from "framer-motion";

export const CometCard = ({
  children,
  className = "",
  containerClassName = "",
}) => {
  const ref = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const isVisibleRef = useRef(true);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 220, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 220, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["14deg", "-14deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-14deg", "14deg"]);

  // Only animate when the card is visible in the viewport
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { isVisibleRef.current = entry.isIntersecting; },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Continuous auto-tilting synchronized with the orbiting comet light beam (5s rotation)
  useAnimationFrame((time) => {
    if (!isHovered && isVisibleRef.current) {
      // 5 seconds per full 360deg rotation cycle (matches comet beam rotation speed)
      const angle = (time / 5000) * Math.PI * 2;
      // Calculate normalized circular orbital coordinates (-0.45 to 0.45 range)
      const autoX = Math.cos(angle) * 0.45;
      const autoY = Math.sin(angle) * 0.45;
      x.set(autoX);
      y.set(autoY);
    }
  });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative flex items-center justify-center [perspective:1000px] group ${containerClassName}`}
    >
      {/* 3D Perspective Card Container with 2px Comet Border */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative z-20 w-full rounded-3xl p-[2px] overflow-hidden bg-gray-200/90 shadow-xl transition-all duration-200 ease-out"
      >
        {/* Animated Comet Light Beam (strictly clipped inside 2px border outline) */}
        <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute -top-[120%] -left-[120%] w-[340%] h-[340%] bg-[conic-gradient(from_0deg,transparent_0_300deg,rgba(37,99,235,1)_340deg,rgba(147,197,253,1)_360deg)]"
          />
        </div>

        {/* Inner Card Container */}
        <div
          style={{ transform: "translateZ(20px)", transformStyle: "preserve-3d" }}
          className={`relative z-10 w-full h-full rounded-[22px] bg-white p-3 sm:p-4 ${className}`}
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
};
