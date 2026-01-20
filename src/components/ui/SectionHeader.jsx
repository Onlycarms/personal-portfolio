import styles from "@/styles/ui/SectionHeader.module.css";

export default function SectionHeader({ tag, title }) {
  return (
    <div className={styles.sectionHeader}>
      <span className={styles.sectionTag}>{tag}</span>
      <h2 className={styles.sectionTitle}>{title}</h2>
    </div>
  );
}
