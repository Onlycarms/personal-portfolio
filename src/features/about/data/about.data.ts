import type { CorePrinciple, CraftSpec } from "../types/about.types";

export const craftSpecs: readonly CraftSpec[] = [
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

export const principles: readonly CorePrinciple[] = [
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
