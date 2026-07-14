import { LessonGrid } from "../components/cards/LessonGrid";
import { MetricsGrid } from "../components/dashboard/MetricsGrid";
import { SearchBox } from "../components/ui/SearchBox";
import styles from "./CatalogPage.module.css";
import type { Copy, Language, LessonCard as LessonCardType } from "../types";

type CatalogPageProps = {
  categoryCount: number;
  copy: Copy;
  language: Language;
  lessons: LessonCardType[];
  onSearchChange: (value: string) => void;
  search: string;
  totalLessons: number;
};

export function CatalogPage({
  categoryCount,
  copy,
  language,
  lessons,
  onSearchChange,
  search,
  totalLessons,
}: CatalogPageProps) {
  return (
    <>
      <section id="overview">
        <MetricsGrid
          categoryCount={categoryCount}
          copy={copy}
          totalLessons={totalLessons}
          visibleLessons={lessons.length}
        />
      </section>

      <section className={styles.section} id="topics">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>{copy.cardsEyebrow}</p>
          <h2>{copy.cardsTitle}</h2>
        </div>

        <SearchBox
          label={copy.searchLabel}
          onChange={onSearchChange}
          placeholder={copy.searchPlaceholder}
          value={search}
        />

        <LessonGrid copy={copy} language={language} lessons={lessons} />

        {lessons.length === 0 ? (
          <p className={styles.empty}>{copy.emptyState}</p>
        ) : null}
      </section>
    </>
  );
}
