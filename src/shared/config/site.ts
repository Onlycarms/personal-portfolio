export const siteConfig = {
  name: "Marc Carmona",
  fullName: "Marc Joseph Carmona",
  title: "Marc Carmona | UX & Product Engineer",
  description:
    "Marc Joseph Carmona — UX & Product Engineer, Interaction Architect & Rapid Prototyper specializing in code-first UI/UX with React, Next.js, Tailwind & AI-assisted workflows.",
  logoPath: "/MC-logo.webp",
  copyrightYear: 2026,
  socials: {
    github: "https://github.com/Onlycarms",
    linkedin: "https://www.linkedin.com/in/marc-joseph-carmona",
  },
} as const;

export type SiteConfig = typeof siteConfig;
