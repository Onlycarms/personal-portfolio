import styles from "@/styles/sections/Footer.module.css";
import { TextHoverEffect } from "@/components/ui/text-hover-effect";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerBackground}>
        {/* Gradient orbs */}
        <div className={styles.gradientOrb1}></div>
        <div className={styles.gradientOrb2}></div>
        <div className={styles.gradientOrb3}></div>
      </div>

      <div className={styles.footerContent}>
        {/* Large "marc" text */}
        <div className={styles.footerNameContainer}>
          <TextHoverEffect text="MARC" />
        </div>
      </div>
    </footer>
  );
}
