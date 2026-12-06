"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const craftListVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.14,
    },
  },
};

const craftSpecVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const craftSpecs = [
  {
    key: "INTERFACE",
    label: "Interaction & Systems UI",
    copy: "Wireframes, user flows, micro-interactions, and accessible responsive layouts.",
  },
  {
    key: "STACK",
    label: "Frontend Architecture",
    copy: "React, Next.js, Tailwind CSS, Framer Motion, and modular component state.",
  },
  {
    key: "DELIVERY",
    label: "Concept to Production",
    copy: "Browser-native prototypes engineered through to fast, maintainable web apps.",
  },
];

const bentoGridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.26,
      delayChildren: 0.08,
    },
  },
};

const bentoCardVariants = {
  hidden: {
    opacity: 0,
    y: 80,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      y: {
        duration: 0.95,
        ease: [0.25, 0.9, 0.35, 1],
      },
      scale: {
        duration: 0.95,
        ease: [0.25, 0.9, 0.35, 1],
      },
      opacity: {
        duration: 0.55,
        ease: "easeOut",
      },
      staggerChildren: 0.12,
      delayChildren: 0.12,
    },
  },
};

const bentoItemVariants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.25, 0.9, 0.35, 1],
    },
  },
};

const principles = [
  {
    number: "01",
    title: "DESIGN IN THE MEDIUM",
    description:
      "Solve layout rhythm, motion timing, and edge-case states directly in live code—eliminating the fidelity loss of static design handoffs.",
    span: "lg:col-span-7",
  },
  {
    number: "02",
    title: "ACCOUNTABLE AI WORKFLOWS",
    description:
      "Use AI tooling as a speed multiplier for exploration and velocity while keeping strict human ownership over architecture, logic, and code quality.",
    span: "lg:col-span-5",
  },
  {
    number: "03",
    title: "OUTCOME-DRIVEN SHIPPING",
    description:
      "Measure every build by the real bottlenecks it removes for users and businesses—favoring clarity, speed, and everyday reliability over visual noise.",
    span: "lg:col-span-5",
  },
  {
    number: "04",
    title: "COLLABORATIVE GROWTH",
    description:
      "Bridge design and engineering with clear communication, shared patterns, and active peer support that make the entire team faster.",
    span: "lg:col-span-7",
  },
];

export default function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="w-full flex flex-col">
      {/* Row 1: Light Craft & Spec Section (Asymmetric 5/7 Editorial Grid on lg+) */}
      <div className="w-full bg-transparent py-10 sm:py-14 md:py-18 xl:py-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-12 xl:gap-x-16 items-stretch">
            {/* Left Column (5 cols): Eyebrow + Heading + Blueprint Figure */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-7 lg:gap-8">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="inline-flex items-center gap-2.5 mb-2.5 sm:mb-3">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"
                  />
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    DISCIPLINE
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-black tracking-tight text-dark font-primary uppercase leading-[0.95]">
                  THE
                  <br />
                  CRAFT
                </h2>
              </motion.div>

              <motion.figure
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 24, scale: 0.985 }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{
                  duration: 0.8,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-full"
              >
                <div className="relative w-full rounded-lg overflow-hidden border border-black/10 bg-white">
                  <Image
                    src="/workflow-realistic.webp"
                    alt="Workspace showing hand-sketched UX wireframes alongside a split-screen code editor and live production web application"
                    width={1376}
                    height={768}
                    quality={95}
                    sizes="(max-width: 1023px) 92vw, (max-width: 1279px) 40vw, 480px"
                    className="w-full h-auto object-cover brightness-[1.04] contrast-[0.95] saturate-[0.96]"
                  />
                </div>
                <figcaption className="mt-2.5 flex items-center justify-between gap-3 font-mono text-[11px] leading-none uppercase tracking-widest text-slate-500 select-none">
                  <span>FIG 01 — WIREFRAME TO CODE</span>
                  <span className="text-slate-400">UX / UI / PROD</span>
                </figcaption>
              </motion.figure>
            </div>

            {/* Right Column (7 cols): Lead Hook + Bio + 3-Row Architectural Spec Sheet */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-8 lg:gap-10">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{
                  duration: 0.75,
                  delay: 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <p className="font-primary font-semibold text-dark text-[1.375rem] sm:text-2xl xl:text-[1.625rem] leading-[1.25] tracking-[-0.02em]">
                  Great products aren&apos;t just handed off; they are
                  engineered from the first interaction.
                </p>
                <p className="mt-3.5 sm:mt-4 font-secondary text-[15px] sm:text-base text-slate-600 leading-[1.65]">
                  As a{" "}
                  <span className="text-primary font-semibold">
                    UX &amp; Product Engineer
                  </span>
                  , I close the gap between design intent and live
                  software—shaping how an interface feels, responds, and scales
                  directly in the browser.
                </p>
              </motion.div>

              <motion.ul
                variants={
                  prefersReducedMotion ? undefined : craftListVariants
                }
                initial={prefersReducedMotion ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: false, amount: 0.2 }}
                className="divide-y divide-slate-200/90 border-y border-slate-200/90"
              >
                {craftSpecs.map((item) => (
                  <motion.li
                    key={item.key}
                    variants={
                      prefersReducedMotion ? undefined : craftSpecVariants
                    }
                    className="py-3.5 sm:py-4 grid grid-cols-[5.75rem_1fr] sm:grid-cols-[6rem_11.5rem_1fr] xl:grid-cols-[6.25rem_13rem_1fr] items-baseline gap-x-4 gap-y-1"
                  >
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                      {item.key}
                    </span>
                    <h3 className="font-primary text-sm sm:text-[15px] font-semibold text-dark tracking-tight">
                      {item.label}
                    </h3>
                    <p className="col-start-2 sm:col-start-3 font-secondary text-sm text-slate-600 leading-relaxed">
                      {item.copy}
                    </p>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Dark Core Principles Section (Full-Width Header + 4-Card Bento Grid) */}
      <div data-theme="dark" className="w-full bg-black text-white py-14 sm:py-16 md:py-20 xl:py-24 relative overflow-hidden">
        {/* Minimalist background dotted matrix overlay with slanting bottom-left fade */}
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_80%_100%_at_0%_100%,#000_25%,transparent_85%)]" />

        <div className="container-custom relative z-10">
          {/* Full-Width Section Title */}
          <div className="mb-10 sm:mb-12 md:mb-14">
            <div className="inline-flex items-center gap-2.5 mb-2.5 sm:mb-3">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"
              />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
                STANDARDS
              </span>
            </div>
            <h3 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-black tracking-wider text-white uppercase font-primary leading-[0.95]">
              CORE PRINCIPLES
            </h3>
          </div>

          {/* 4-Card Staggered Bento Grid */}
          <motion.div
            variants={bentoGridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 md:gap-6"
          >
            {principles.map((item) => (
              <motion.div
                key={item.number}
                variants={bentoCardVariants}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.35, ease: "easeOut" },
                }}
                className={`${item.span} group relative rounded-2xl bg-neutral-950/90 border border-neutral-800/90 hover:border-primary/50 hover:shadow-[0_20px_40px_-15px_rgba(37,99,235,0.2)] p-6 sm:p-8 md:p-9 flex flex-col justify-between min-h-[210px] sm:min-h-[235px] transition-[border-color,box-shadow] duration-300 overflow-hidden`}
              >
                {/* Subtle ambient glow on hover */}
                <div className="pointer-events-none absolute -top-20 -right-20 w-52 h-52 rounded-full bg-primary/15 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary/10 via-primary/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Card Top Bar: Number Pill */}
                <motion.div
                  variants={bentoItemVariants}
                  className="relative z-10 flex items-center mb-6 sm:mb-8"
                >
                  <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary font-mono font-bold text-xs sm:text-sm tracking-widest">
                    {item.number}
                  </span>
                </motion.div>

                {/* Card Content: Principle Title & Description */}
                <motion.div
                  variants={bentoItemVariants}
                  className="relative z-10 mt-auto"
                >
                  <h4 className="text-white font-bold text-lg sm:text-xl md:text-2xl tracking-wide uppercase font-primary mb-2.5 sm:mb-3 group-hover:text-primary transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-neutral-400 text-sm sm:text-base leading-relaxed font-secondary">
                    {item.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
