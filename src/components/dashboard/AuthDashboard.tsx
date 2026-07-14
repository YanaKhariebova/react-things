import styles from "./AuthDashboard.module.css";
import type { Copy } from "../../types";

type AuthDashboardProps = {
  copy: Copy;
};

export function AuthDashboard({ copy }: AuthDashboardProps) {
  return (
    <section className={styles.dashboard}>
      <article className={styles.card}>
        <p className={styles.eyebrow}>{copy.authCardTitle}</p>
        <h3>{copy.authCardTitle}</h3>
        <p className={styles.text}>{copy.authCardText}</p>
      </article>

      <article className={styles.card}>
        <div>
          <p className={styles.eyebrow}>{copy.authInfoTitle}</p>
          <h3>{copy.authInfoTitle}</h3>
          <p className={styles.text}>{copy.authInfoText}</p>
        </div>
      </article>
    </section>
  );
}
