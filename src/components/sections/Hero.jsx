import { Button } from "../ui";
import styles from "@/styles/sections/Hero.module.css";

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.heroBackground}>
        <div className={`${styles.gradientOrb} ${styles.orb1}`}></div>
        <div className={`${styles.gradientOrb} ${styles.orb2}`}></div>
        <div className={`${styles.gradientOrb} ${styles.orb3}`}></div>
      </div>
      <div className={styles.heroContent}>
        <p className={styles.heroGreeting}>Hello, I&apos;m</p>
        <h1 className={styles.heroName}>Marc Joseph Carmona</h1>
        <div className={styles.heroTitles}>
          <span className={styles.titleBadge}>AI Trainer</span>
          <span className={styles.titleBadge}>Front End Developer</span>
          <span className={styles.titleBadge}>UI/UX Designer</span>
        </div>
        <p className={styles.heroTagline}>
          Crafting digital experiences that inspire and innovate
        </p>
        <div className={styles.heroCta}>
          <Button href="#projects" variant="primary">
            View My Work
          </Button>
          <Button href="#contact" variant="secondary">
            Get In Touch
          </Button>
        </div>
      </div>
      <div className={styles.scrollIndicator}>
        <span>Scroll Down</span>
        <div className={styles.scrollArrow}></div>
      </div>
    </section>
  );
}
