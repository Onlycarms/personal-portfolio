"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { craftSpecs, principles } from "../data/about.data";

const craftListVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.14,
    },
  },
};

const craftSpecVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const bentoGridVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.26,
      delayChildren: 0.08,
    },
  },
};

const bentoCardVariants: Variants = {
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
        ease: [0.25, 0.9, 0.35, 1] as const,
      },
      scale: {
        duration: 0.95,
        ease: [0.25, 0.9, 0.35, 1] as const,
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

const bentoItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.25, 0.9, 0.35, 1] as const,
    },
  },
};

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="w-full flex flex-col">
      {/* Row 1: Dark Dual-Audience Bento Grid ("THE FRICTION & THE FIX") */}
      <div
        data-theme="dark"
        className="w-full bg-black text-white py-14 sm:py-16 md:py-20 xl:py-24 relative overflow-hidden"
      >
        {/* Minimalist background dotted matrix overlay with slanting bottom-left fade */}
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_80%_100%_at_0%_100%,#000_25%,transparent_85%)]" />

        <div className="container-custom relative z-10">
          {/* Full-Width Section Title */}
          <div className="mb-10 sm:mb-12 md:mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-black tracking-wider text-white uppercase font-primary leading-[0.95]">
              THE FRICTION &amp; THE FIX
            </h2>
          </div>

          {/* 4-Card Staggered Bento Grid */}
          <motion.div
            variants={bentoGridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 md:gap-6"
          >
            {principles.map((item) => {
              const isHighlighted = Boolean(item.highlighted);

              return (
                <motion.div
                  key={item.number}
                  variants={bentoCardVariants}
                  whileHover={{
                    y: -6,
                    transition: { duration: 0.35, ease: "easeOut" },
                  }}
                  className={`${item.span} group relative rounded-2xl ${
                    isHighlighted
                      ? "bg-gradient-to-br from-neutral-950 via-neutral-950 to-primary/[0.12] border border-primary/45 shadow-[0_18px_44px_-15px_rgba(37,99,235,0.28)] hover:border-primary/75 hover:shadow-[0_24px_52px_-12px_rgba(37,99,235,0.38)]"
                      : "bg-neutral-950/90 border border-neutral-800/90 hover:border-primary/50 hover:shadow-[0_20px_40px_-15px_rgba(37,99,235,0.2)]"
                  } p-6 sm:p-8 md:p-9 flex flex-col justify-between min-h-[220px] sm:min-h-[245px] transition-[border-color,box-shadow] duration-300 overflow-hidden`}
                >
                  {/* Top-edge highlight hairline for featured Card 04 */}
                  {isHighlighted && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent"
                    />
                  )}

                  {/* Ambient blue glow layers (resting on highlighted card, hover on standard cards) */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-20 -right-20 w-52 h-52 rounded-full bg-primary/15 blur-3xl transition-opacity duration-500 ${
                      isHighlighted
                        ? "opacity-75 group-hover:opacity-100"
                        : "opacity-0 group-hover:opacity-100"
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary/10 via-primary/[0.03] to-transparent transition-opacity duration-500 ${
                      isHighlighted
                        ? "opacity-75 group-hover:opacity-100"
                        : "opacity-0 group-hover:opacity-100"
                    }`}
                  />

                  {/* Card Top Bar: Number Pill */}
                  <motion.div
                    variants={bentoItemVariants}
                    className="relative z-10 flex items-center mb-6 sm:mb-8"
                  >
                    <span
                      className={`inline-flex items-center justify-center px-3 py-1 rounded-full font-mono font-bold text-xs sm:text-sm tracking-widest ${
                        isHighlighted
                          ? "bg-primary/20 border border-primary/40 text-primary-light"
                          : "bg-primary/10 border border-primary/25 text-primary"
                      }`}
                    >
                      {item.number}
                    </span>
                  </motion.div>

                  {/* Card Content: Problem Eyebrow → Solution Title → Proof Copy */}
                  <motion.div
                    variants={bentoItemVariants}
                    className="relative z-10 mt-auto"
                  >
                    <p
                      className={`font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-wider mb-2 ${
                        isHighlighted
                          ? "text-primary-light/90"
                          : "text-neutral-400"
                      }`}
                    >
                      {item.problem}
                    </p>
                    <h3 className="text-white font-bold text-lg sm:text-xl md:text-2xl tracking-wide uppercase font-primary mb-2.5 sm:mb-3 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-neutral-400 text-sm sm:text-base leading-relaxed font-secondary">
                      {item.description}
                    </p>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Row 2: Light Dual-Audience Breakdown ("THE APPROACH", Asymmetric 5/7 Grid on lg+) */}
      <div className="w-full bg-transparent py-10 sm:py-14 md:py-18 xl:py-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-12 xl:gap-x-16 items-stretch">
            {/* Left Column (5 cols): Heading + Tall Workspace Visual */}
            <div className="lg:col-span-5 flex flex-col gap-6 lg:gap-7">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{
                  duration: 0.75,
                  ease: [0.22, 1, 0.36, 1] as const,
                }}
              >
                <h2 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-black tracking-tight text-dark font-primary uppercase leading-[0.95]">
                  THE
                  <br />
                  APPROACH
                </h2>
              </motion.div>

              <motion.div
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
                  ease: [0.22, 1, 0.36, 1] as const,
                }}
                className="w-full lg:flex-1 lg:flex lg:flex-col"
              >
                <div className="relative w-full aspect-[4/5] sm:max-w-lg lg:max-w-none lg:aspect-auto lg:flex-1 lg:min-h-[450px] xl:min-h-[490px] rounded-xl overflow-hidden border border-black/10 bg-white">
                  <Image
                    src="/approach-workflow.webp"
                    alt="End-to-end UX and product engineering workspace showing dot-grid UI wireframes, responsive mobile interface, component code editor, and live production web application"
                    fill
                    quality={95}
                    sizes="(max-width: 1023px) 92vw, (max-width: 1279px) 40vw, 480px"
                    className="object-cover object-[50%_54%]"
                  />
                </div>
              </motion.div>
            </div>

            {/* Right Column (7 cols): Promise Headline + 3-Row Value Breakdown */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-8 lg:gap-10">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{
                  duration: 0.75,
                  delay: 0.06,
                  ease: [0.22, 1, 0.36, 1] as const,
                }}
              >
                <p className="font-primary font-semibold text-dark text-[1.375rem] sm:text-2xl xl:text-[1.625rem] leading-[1.25] tracking-[-0.02em]">
                  Great products don&apos;t stall in handoff. They&apos;re built
                  end-to-end.
                </p>
                <p className="mt-3.5 sm:mt-4 font-secondary text-[15px] sm:text-base text-slate-600 leading-[1.65]">
                  As a{" "}
                  <span className="text-primary font-semibold">
                    UX &amp; Product Engineer
                  </span>
                  , I turn rough ideas, messy workflows, and static designs into
                  fast, polished web applications built for real users and
                  structured cleanly for growing teams.
                </p>
              </motion.div>

              <motion.ul
                variants={prefersReducedMotion ? undefined : craftListVariants}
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
                    className="py-3.5 sm:py-4 grid grid-cols-[6.75rem_1fr] sm:grid-cols-[7.25rem_13.5rem_1fr] xl:grid-cols-[7.5rem_15rem_1fr] items-baseline gap-x-4 gap-y-1"
                  >
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                      {item.key}
                    </span>
                    <h3 className="font-primary text-sm sm:text-[15px] font-semibold text-dark tracking-tight leading-snug">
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
    </section>
  );
}
