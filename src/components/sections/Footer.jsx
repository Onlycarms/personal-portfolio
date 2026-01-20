import styles from "@/styles/sections/Footer.module.css";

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
        <h2 className={styles.footerName}>marc</h2>
      </div>
    </footer>
  );
}
