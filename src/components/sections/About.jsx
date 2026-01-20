import { SectionHeader } from "../ui";
import styles from "@/styles/sections/About.module.css";

const stats = [
  { number: "3+", label: "Years Experience" },
  { number: "20+", label: "Projects Completed" },
  { number: "15+", label: "Happy Clients" },
];

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <SectionHeader tag="About Me" title="Who I Am" />
        <div className={styles.aboutContent}>
          <div className={styles.aboutImage}>
            <img
              src="/profile.jpg"
              alt="Marc Joseph Carmona"
              className={styles.profileImage}
            />
          </div>
          <div className={styles.aboutText}>
            <p className={styles.aboutDescription}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
            <p className={styles.aboutDescription}>
              Duis aute irure dolor in reprehenderit in voluptate velit esse
              cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
              cupidatat non proident, sunt in culpa qui officia deserunt mollit
              anim id est laborum.
            </p>
            <div className={styles.aboutStats}>
              {stats.map((stat) => (
                <div key={stat.label} className={styles.statItem}>
                  <span className={styles.statNumber}>{stat.number}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
