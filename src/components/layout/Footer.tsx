import styles from "./Footer.module.css";
import type { Copy } from "../../types";

type FooterProps = {
  copy: Copy;
};

export function Footer({ copy }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <div className={styles.info}>
          <p className={styles.eyebrow}>{copy.footerTitle}</p>
          <p className={styles.text}>{copy.footerText}</p>
        </div>
        <p className={styles.credit}>{year} - Yana Khariebova</p>
      </div>
    </footer>
  );
}
