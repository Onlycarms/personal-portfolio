import { SectionHeader } from "../ui";
import styles from "@/styles/sections/Projects.module.css";

const projects = [
  {
    id: 1,
    title: "Project Title One",
    category: "Web Development / UI Design",
  },
  { id: 2, title: "Project Title Two", category: "Mobile App / UX Research" },
  {
    id: 3,
    title: "Project Title Three",
    category: "AI Integration / Dashboard",
  },
  {
    id: 4,
    title: "Project Title Four",
    category: "E-commerce / Responsive Design",
  },
  { id: 5, title: "Project Title Five", category: "Brand Identity / Web App" },
  { id: 6, title: "Project Title Six", category: "SaaS Platform / Full Stack" },
];

export default function Projects() {
  return (
    <section id="projects" className={styles.projects}>
      <div className="container">
        <SectionHeader tag="My Work" title="Featured Projects" />
        <div className={styles.projectsGrid}>
          {projects.map((project) => (
            <div key={project.id} className={styles.projectCard}>
              <div className={styles.projectImage}>
                <div className={styles.imagePlaceholder}>
                  <span>Project {project.id}</span>
                </div>
                <div className={styles.projectOverlay}>
                  <a href="#" className={styles.projectLink}>
                    View Project
                  </a>
                </div>
              </div>
              <div className={styles.projectInfo}>
                <h3>{project.title}</h3>
                <p>{project.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
