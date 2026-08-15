export const experiences = [
  {
    id: "grad-nu",
    initials: "NU",
    year: "2026",
    company: "National University Baliwag",
    employmentType: "Graduation",
    duration: "Milestone",
    location: "Baliwag, Bulacan, Philippines",
    role: "Hello Real World!",
    dates: "JULY 2, 2026",
    description:
      "Successfully graduated from National University Baliwag, officially stepping into the tech industry with strong foundations in software engineering, modern front-end architectures, and human-centered design.",
    skills: ["Graduation", "Web Development", "UI/UX Design", "Software Engineering"],
  },
  {
    id: "afc-trainee",
    initials: "AF",
    year: "2026",
    company: "Alternatives Food Corp.",
    employmentType: "Web Developer Trainee",
    duration: "3 mos",
    location: "Philippines · On-site / Hybrid",
    role: "Web Developer Trainee",
    dates: "APRIL 2026 — JUNE 2026 · 3 MOS",
    description:
      "Developed enterprise web platforms and interactive internal systems. Built responsive user interfaces, streamlined ticketing workflows, and integrated 3D interactive web experiences.",
    skills: [
      "Next.js",
      "React",
      "JavaScript",
      "TypeScript",
      "Tailwind CSS",
      "3D Web Design",
    ],
  },
  {
    id: "metacom-trainee",
    initials: "MB",
    year: "2025",
    company: "Metacom BPO Solution Inc.",
    employmentType: "Web Developer Trainee",
    duration: "3 mos",
    location: "Philippines",
    role: "Web Developer Trainee",
    dates: "NOVEMBER 2025 — FEBRUARY 2026 · 3 MOS",
    description:
      "Built responsive client interfaces and customized content management solutions. Translated Figma prototypes into clean, component-driven layouts using React and Tailwind CSS.",
    skills: [
      "React",
      "Tailwind CSS",
      "WordPress",
      "Figma",
      "Next.js",
      "JavaScript",
    ],
  },
  {
    id: "nu-student",
    initials: "NU",
    year: "2022",
    company: "National University — Baliwag",
    employmentType: "Academic Journey",
    duration: "4 yrs",
    location: "Baliwag, Bulacan, Philippines",
    role: "Hello World!",
    dates: "2022 — 2026 · 4 YRS",
    description:
      "Completed a 4-year rigorous curriculum in computing and application development. Designed and developed desktop applications, full-stack web platforms, mobile apps, and relational database systems.",
    skills: [
      "Java",
      "Python",
      "HTML",
      "CSS",
      "PHP",
      "Flutter",
      "FlutterFlow",
      "MySQL",
    ],
  },
];

// Experiences displayed on the default/homepage section (excluding graduation milestone)
export const homeExperiences = experiences.filter((exp) => exp.id !== "grad-nu");
