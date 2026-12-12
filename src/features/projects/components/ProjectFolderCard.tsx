"use client";

import { useState, useEffect, type KeyboardEvent, type MouseEvent } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { ProjectFolderCardProps } from "../types/project.types";
import { getProjectPreviewSheets } from "../utils/get-project-preview-sheets";

type FanPose = {
  x: number;
  y: number;
  rotate: number;
  scale: number;
};

type FanSlotConfig = {
  zBase: number;
  closed: FanPose;
  open: FanPose;
  delay: number;
};

const FAN_CONFIG: readonly FanSlotConfig[] = [
  // Slot 0: Left wing sheet
  {
    zBase: 10,
    closed: { x: -16, y: -10, rotate: -3, scale: 0.93 },
    open: { x: -42, y: -66, rotate: -9, scale: 0.96 },
    delay: 0.02,
  },
  // Slot 1: Center hero sheet
  {
    zBase: 30,
    closed: { x: 0, y: -18, rotate: 0, scale: 0.96 },
    open: { x: 0, y: -84, rotate: 0, scale: 1.04 },
    delay: 0,
  },
  // Slot 2: Right wing sheet
  {
    zBase: 20,
    closed: { x: 16, y: -10, rotate: 3, scale: 0.93 },
    open: { x: 42, y: -66, rotate: 9, scale: 0.96 },
    delay: 0.04,
  },
];

export function ProjectFolderCard({
  project,
  onOpenProject,
  variant = "featured",
}: ProjectFolderCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(false);
  const [isTouchInView, setIsTouchInView] = useState<boolean>(false);
  const [hoveredSheet, setHoveredSheet] = useState<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const media = window.matchMedia("(hover: none), (pointer: coarse)");
    const updateTouch = () => setIsTouchDevice(media.matches);
    updateTouch();
    media.addEventListener("change", updateTouch);
    return () => media.removeEventListener("change", updateTouch);
  }, []);

  const isOpen = isHovered || isFocused || (isTouchDevice && isTouchInView);
  const sheets = getProjectPreviewSheets(project);
  const fileCount = Array.isArray(project?.images) ? project.images.length : 0;

  const handleCardClick = () => {
    if (onOpenProject) {
      onOpenProject(project, 0);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleCardClick();
    }
  };

  return (
    <motion.article
      role="button"
      tabIndex={0}
      aria-label={`Open ${project.title} project showcase`}
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setHoveredSheet(null);
      }}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      onViewportEnter={() => {
        if (isTouchDevice) setIsTouchInView(true);
      }}
      onViewportLeave={() => {
        if (isTouchDevice) setIsTouchInView(false);
      }}
      viewport={{ amount: 0.65, margin: "-8% 0px -8% 0px" }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
      className="group relative h-full w-full flex flex-col justify-between text-left cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 rounded-[10px]"
    >
      {/* =================================================================== */}
      {/* TOP: Interactive 3D Tactile Folder Stage                            */}
      {/* Extra top padding reserves room for upward-fanning UI sheets        */}
      {/* =================================================================== */}
      <div className="relative w-full pt-14 sm:pt-16">
        <div className="relative w-full h-[234px] sm:h-[248px] [perspective:1200px]">
          {/* Layer 0: Ambient Royal Blue Glow behind folder */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -inset-3 rounded-2xl bg-primary/15 blur-2xl transition-all duration-500 ${
              isOpen ? "opacity-100 scale-105" : "opacity-0 scale-90"
            }`}
          />

          {/* Layer 1A: Sculpted Top-Left Folder Tab (Index Ear) */}
          <div
            className={`absolute top-0 left-0 h-[32px] min-w-[96px] sm:min-w-[108px] px-3.5 rounded-t-[8px] border-t border-x z-10 flex items-center gap-2 transition-colors duration-300 ${
              isOpen
                ? "bg-[#dbeafe] border-primary/35 text-primary"
                : "bg-[#e2e8f0] border-slate-300/90 text-slate-700"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                isOpen ? "bg-primary animate-pulse" : "bg-slate-400"
              }`}
            />
            <span className="font-primary text-[11px] font-extrabold tracking-widest">
              {project.number}
            </span>
          </div>

          {/* Layer 1B: Folder Backplate & Inner Recessed Pocket Lining */}
          <div
            className={`absolute top-[31px] inset-x-0 bottom-0 rounded-[10px] rounded-tl-none border transition-colors duration-300 overflow-visible ${
              isOpen
                ? "bg-[#dbeafe] border-primary/35"
                : "bg-[#e2e8f0] border-slate-300/90"
            }`}
          >
            {/* Inner recessed shadow well */}
            <div
              className={`absolute inset-x-2.5 top-2.5 bottom-2 rounded-[7px] transition-colors duration-300 ${
                isOpen ? "bg-blue-200/60" : "bg-slate-300/65"
              }`}
            />
          </div>

          {/* Layer 2: 3 Peeking & Fanning UI Screenshot Sheets */}
          <div className="absolute inset-x-0 bottom-4 h-[168px] sm:h-[178px] z-20 flex items-end justify-center pointer-events-none">
            {sheets.map((sheet, idx) => {
              const cfg = FAN_CONFIG[idx] || FAN_CONFIG[1];
              const isSheetHovered = hoveredSheet === idx;

              const targetState = shouldReduceMotion
                ? {
                    x: cfg.closed.x,
                    y: isOpen ? cfg.closed.y - 12 : cfg.closed.y,
                    rotate: cfg.closed.rotate,
                    scale: isOpen ? 0.98 : cfg.closed.scale,
                  }
                : isOpen
                  ? {
                      x: cfg.open.x,
                      y: isSheetHovered ? cfg.open.y - 10 : cfg.open.y,
                      rotate: isSheetHovered
                        ? cfg.open.rotate * 0.45
                        : cfg.open.rotate,
                      scale: isSheetHovered
                        ? cfg.open.scale + 0.05
                        : cfg.open.scale,
                    }
                  : cfg.closed;

              return (
                <motion.div
                  key={`${project.id}-sheet-${idx}`}
                  initial={false}
                  animate={targetState}
                  transition={{
                    type: "spring",
                    stiffness: isSheetHovered ? 340 : 275,
                    damping: 22,
                    mass: 0.85,
                    delay: isOpen && !isSheetHovered ? cfg.delay : 0,
                  }}
                  style={{
                    zIndex: isSheetHovered ? 45 : cfg.zBase,
                  }}
                  onMouseEnter={() => {
                    if (isOpen && !isTouchDevice) setHoveredSheet(idx);
                  }}
                  onMouseLeave={() => {
                    if (!isTouchDevice) setHoveredSheet(null);
                  }}
                  onClick={(e: MouseEvent<HTMLDivElement>) => {
                    if (isOpen && onOpenProject) {
                      e.stopPropagation();
                      onOpenProject(project, sheet.slideIndex);
                    }
                  }}
                  className={`absolute bottom-0 w-[70%] h-[162px] sm:h-[172px] rounded-[8px] bg-white p-1.5 shadow-lg ring-1 transition-shadow duration-200 flex flex-col ${
                    isOpen ? "pointer-events-auto" : "pointer-events-none"
                  } ${
                    isSheetHovered
                      ? "ring-primary/50 shadow-xl shadow-primary/20"
                      : "ring-slate-900/10"
                  }`}
                >
                  {/* Mini Browser Window Top Bar */}
                  <div className="flex items-center justify-between px-1.5 pb-1 shrink-0">
                    <div className="flex items-center gap-1">
                      <span
                        className={`w-1.5 h-1.5 rounded-full transition-colors ${
                          isOpen ? "bg-rose-400/80" : "bg-slate-200"
                        }`}
                      />
                      <span
                        className={`w-1.5 h-1.5 rounded-full transition-colors ${
                          isOpen ? "bg-amber-400/80" : "bg-slate-200"
                        }`}
                      />
                      <span
                        className={`w-1.5 h-1.5 rounded-full transition-colors ${
                          isOpen ? "bg-emerald-400/80" : "bg-slate-200"
                        }`}
                      />
                    </div>
                    <span className="text-[8px] font-primary font-semibold text-slate-400 truncate max-w-[110px]">
                      {sheet.title}
                    </span>
                  </div>

                  {/* UI Screenshot Viewport */}
                  <div className="relative w-full flex-1 rounded-[5px] overflow-hidden bg-slate-100">
                    {sheet.src ? (
                      <Image
                        src={sheet.src}
                        alt={`${project.title} - ${sheet.title}`}
                        fill
                        sizes="(max-width: 768px) 65vw, 260px"
                        className="object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[10px] font-primary font-semibold text-slate-400">
                        PREVIEW
                      </div>
                    )}

                    {/* Subtle caption badge when hovering a specific fanned sheet */}
                    {isSheetHovered && (
                      <div className="absolute inset-x-1.5 bottom-1.5 bg-slate-900/85 backdrop-blur-xs text-white text-[9px] font-primary font-semibold tracking-wider uppercase px-2 py-1 rounded-md text-center truncate shadow-sm">
                        {sheet.title}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Layer 3: Tactile 3D Front Folder Pocket Flap */}
          <motion.div
            initial={false}
            animate={{
              rotateX: isOpen && !shouldReduceMotion ? -27 : 0,
            }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 22,
              mass: 0.85,
            }}
            style={{
              transformOrigin: "bottom center",
              transformStyle: "preserve-3d",
            }}
            className={`absolute inset-x-0 bottom-0 h-[176px] sm:h-[188px] z-30 rounded-[10px] bg-gradient-to-b from-white via-[#f8fafc] to-slate-100/95 border p-4 sm:p-5 flex flex-col justify-between transition-[border-color,box-shadow] duration-300 overflow-hidden ${
              isOpen
                ? "border-primary/40 shadow-[inset_0_1.5px_0_#ffffff,0_20px_36px_-10px_rgba(37,99,235,0.22)]"
                : "border-slate-200/95 shadow-[inset_0_1.5px_0_#ffffff,0_12px_26px_-8px_rgba(15,23,42,0.10)]"
            }`}
          >
            {/* Subtle dot-matrix surface texture echoing portfolio theme */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-dots opacity-35 [mask-image:radial-gradient(ellipse_75%_75%_at_100%_100%,#000_20%,transparent_80%)]"
            />

            {/* Top Embossed Folder Lip Crease */}
            <div className="relative z-10 flex items-center justify-between gap-3">
              <div
                className={`h-[2px] flex-1 rounded-full transition-colors duration-300 ${
                  isOpen
                    ? "bg-gradient-to-r from-primary/40 via-primary/20 to-transparent"
                    : "bg-gradient-to-r from-slate-200 via-slate-200/70 to-transparent"
                }`}
              />
              <span
                className={`text-[10px] font-primary font-bold uppercase tracking-widest transition-colors duration-300 ${
                  isOpen ? "text-primary" : "text-slate-400"
                }`}
              >
                {isOpen
                  ? "OPENING..."
                  : `${fileCount} ${fileCount === 1 ? "FILE" : "FILES"}`}
              </span>
            </div>

            {/* Pocket Face Footer: Category Badge */}
            <div className="relative z-10 flex items-end mt-auto">
              <span
                className={`inline-flex items-center px-2.5 py-1 rounded-[5px] border font-primary text-[10px] font-bold uppercase tracking-widest transition-colors duration-300 ${
                  isOpen
                    ? "bg-primary/10 border-primary/25 text-primary"
                    : "bg-slate-100/90 border-slate-200/90 text-slate-600"
                }`}
              >
                {project.category}
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* BOTTOM: Persistent Project Title & Metadata Pedestal                */}
      {/* Kept flat outside 3D perspective so title is always sharp & legible */}
      {/* =================================================================== */}
      <div className="pt-5 sm:pt-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Bold Uppercase Project Title (Preserved & Prominent) */}
          <h3
            className={`${
              variant === "compact"
                ? "text-lg sm:text-xl"
                : "text-xl sm:text-2xl"
            } font-extrabold font-primary tracking-tight text-dark uppercase leading-snug mb-2 group-hover:text-primary transition-colors duration-300`}
          >
            {project.title}
          </h3>

          {/* Concise Project Summary */}
          {project.description && (
            <p className="text-gray-600 text-xs sm:text-sm font-secondary leading-relaxed line-clamp-2 mb-4">
              {project.description}
            </p>
          )}
        </div>

        {/* View Details Trigger */}
        <div className="flex items-center pt-3 border-t border-slate-200/80 mt-auto">
          <span className="inline-flex items-center gap-1.5 font-primary text-[11px] sm:text-xs font-bold uppercase tracking-widest text-dark group-hover:text-primary transition-colors">
            <span>View Details</span>
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            >
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </span>
        </div>
      </div>
    </motion.article>
  );
}
