import type { Metadata } from "next";
import { ExperienceTimeline } from "@/features/experience";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Building across front-end engineering and UI/UX design — from enterprise solutions and 3D web platforms to production-ready applications.",
};

export default function ExperiencePage() {
  return <ExperienceTimeline />;
}
