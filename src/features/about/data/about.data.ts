import type { CorePrinciple, CraftSpec } from "../types/about.types";

export const craftSpecs: readonly CraftSpec[] = [
  {
    key: "EXPERIENCE",
    label: "Interfaces Users Trust Instantly",
    copy: "Intuitive flows, responsive layouts, and subtle micro-interactions that make products feel credible on every screen.",
  },
  {
    key: "ENGINEERING",
    label: "Maintainable Front-End Systems",
    copy: "React, Next.js, Tailwind CSS, and Framer Motion, written as modular, accessible code built to load fast and scale cleanly.",
  },
  {
    key: "DELIVERY",
    label: "Concept to Production",
    copy: "From browser-native prototypes to live deployment, engineered to ship quickly without sacrificing code quality.",
  },
];

export const principles: readonly CorePrinciple[] = [
  {
    number: "01",
    problem: "THE PROBLEM: DESIGNS BREAK DURING HANDOFF",
    title: "ZERO-LOSS EXECUTION",
    description:
      "Static mockups often feel stiff once coded. I bridge design and engineering directly in the browser, shipping live interfaces that hold every detail of the original vision.",
    span: "lg:col-span-7",
  },
  {
    number: "02",
    problem: "THE PROBLEM: SLOW DELIVERY OR FRAGILE AI CODE",
    title: "HIGH VELOCITY, CLEAN ARCHITECTURE",
    description:
      "Speed shouldn't create technical debt. I use AI workflows to accelerate exploration and shipping while keeping strict human ownership over logic, security, and maintainability.",
    span: "lg:col-span-5",
  },
  {
    number: "03",
    problem: "THE PROBLEM: PRETTY UI THAT STALLS USERS",
    title: "CLARITY BUILT FOR OUTCOMES",
    description:
      "Visual noise slows people down. Every layout, flow, and interaction is built to cut friction, load fast, and guide users cleanly toward the actions that matter.",
    span: "lg:col-span-5",
  },
  {
    number: "04",
    problem: "THE PROBLEM: SILOED WORKFLOWS & DELAYS",
    title: "BUILT TO PLUG IN & SHIP",
    description:
      "Whether partnering directly with a founder or embedding into a product squad, I speak both design and code, cutting miscommunication and keeping releases moving.",
    span: "lg:col-span-7",
    highlighted: true,
  },
];
