import styles from "./MetricsGrid.module.css";
import type { Copy } from "../../types";

type MetricsGridProps = {
  categoryCount: number;
  copy: Copy;
  totalLessons: number;
  visibleLessons: number;
};

export function MetricsGrid({
  categoryCount,
  copy,
  totalLessons,
  visibleLessons,
}: MetricsGridProps) {
  return (
    <section className={styles.grid}>
      <article className={styles.card}>
        <span className={styles.label}>{copy.totalTopics}</span>
        <strong className={styles.value}>{totalLessons}</strong>
      </article>
      <article className={styles.card}>
        <span className={styles.label}>{copy.visibleTopics}</span>
        <strong className={styles.value}>{visibleLessons}</strong>
      </article>
      <article className={styles.card}>
        <span className={styles.label}>{copy.categories}</span>
        <strong className={styles.value}>{categoryCount}</strong>
      </article>
      <article className={styles.card}>
        <span className={styles.label}>{copy.examples}</span>
        <strong className={styles.value}>{totalLessons}</strong>
      </article>
    </section>
  );
}
