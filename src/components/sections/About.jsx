"use client";

import Image from "next/image";
import { motion } from "framer-motion";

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
    title: "CODE-FIRST UX",
    description: "Architect intuitive, accessible, and responsive user journeys directly in code—aligning visual craft, micro-interactions, and front-end state from day one.",
    span: "lg:col-span-7",
  },
  {
    number: "02",
    title: "ACCOUNTABLE INNOVATION",
    description: "Leverage AI-assisted workflows as a catalyst to accelerate rapid prototyping and delivery, while always maintaining full ownership of the underlying architecture and application logic.",
    span: "lg:col-span-5",
  },
  {
    number: "03",
    title: "RAPID PROTOTYPING",
    description: "Engineer functional prototypes and production-ready products that solve real-world bottlenecks, measuring every build's true value by its everyday impact on users and businesses.",
    span: "lg:col-span-5",
  },
  {
    number: "04",
    title: "COLLABORATIVE GROWTH",
    description: "Bridge design and engineering while actively supporting the success of peers, recognizing that shared knowledge and clear communication create a stronger environment for teams and products to grow.",
    span: "lg:col-span-7",
  },
];

export default function About() {
  return (
    <section id="about" className="w-full flex flex-col">
      
      {/* Row 1: Light Workflow Section (2x2 Editorial Grid on xl+) */}
      <div className="w-full bg-transparent py-8 sm:py-12 md:py-16 xl:py-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-y-8 sm:gap-y-10 xl:gap-y-12 gap-x-10 xl:gap-x-16 items-start">
            {/* Top-Left: Section Title */}
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-black tracking-tight text-black font-primary uppercase leading-[0.95]">
                THE<br />WORKFLOW
              </h2>
            </motion.div>

            {/* Top-Right: Paragraph 1 (Aligned with Title) */}
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{
                duration: 0.75,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <p className="text-gray-800 text-base sm:text-lg xl:text-xl leading-relaxed font-normal">
                Great products aren&apos;t just handed off; they are engineered from the first interaction. As a{" "}
                <span className="text-primary font-bold">
                  UX &amp; Product Engineer
                </span>
                , my priority is the end-user experience—bridging intuitive interaction design with solid front-end architecture.
              </p>
            </motion.div>

            {/* Bottom-Left: Realistic Workflow Image */}
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{
                duration: 0.8,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative w-full rounded-sm overflow-hidden border border-slate-300/80 bg-white shadow-xs"
            >
              <Image
                src="/workflow-realistic.webp"
                alt="Photorealistic workspace showing hand-sketched UX wireframes alongside a split-screen code editor and live production web application"
                width={1376}
                height={768}
                sizes="(max-width: 1279px) 92vw, 560px"
                className="w-full h-auto object-cover"
              />
            </motion.div>

            {/* Bottom-Right: Paragraph 2 (Aligned with Image) */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{
                duration: 0.8,
                delay: 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <p className="text-gray-800 text-base sm:text-lg xl:text-xl leading-relaxed font-normal">
                Through code-first UI/UX and AI-assisted workflows, I accelerate rapid prototyping while keeping full ownership of system logic and user flows. This approach lets me turn complex requirements into{" "}
                <span className="text-primary font-bold">
                  production-ready web applications
                </span>
                .
              </p>
            </motion.div>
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
