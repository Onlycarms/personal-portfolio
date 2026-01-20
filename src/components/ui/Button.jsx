import styles from "@/styles/ui/Button.module.css";

export default function Button({
  children,
  variant = "primary",
  href,
  onClick,
  fullWidth = false,
}) {
  const className = `${styles.btn} ${styles[`btn${variant.charAt(0).toUpperCase() + variant.slice(1)}`]} ${fullWidth ? styles.btnFull : ""}`;

  if (href) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  return (
    <button className={className} onClick={onClick}>
      {children}
    </button>
  );
}
