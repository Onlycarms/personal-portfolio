import { Button } from "../ui";
import Antigravity from "../ui/Antigravity";
import styles from "@/styles/sections/Hero.module.css";

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.heroBackground}>
        <div style={{ width: "100%", height: "100%", position: "relative" }}>
          <Antigravity
            count={1000}
            magnetRadius={10}
            ringRadius={20}
            waveSpeed={5}
            waveAmplitude={0}
            particleSize={1}
            lerpSpeed={0.05}
            color="#fffbe0"
            autoAnimate
            particleVariance={0.5}
            rotationSpeed={0}
            depthFactor={1}
            pulseSpeed={3}
            particleShape="sphere"
            fieldStrength={10}
          />
        </div>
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
