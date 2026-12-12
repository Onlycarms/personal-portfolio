import type { Metadata } from "next";
import { ProjectsArchive } from "@/features/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Bringing ideas to life — A showcase of the UI/UX and front-end work built by Marc Carmona across enterprise web platforms, internal tools, and interactive prototypes.",
};

export default function ProjectsPage() {
  return <ProjectsArchive />;
}
