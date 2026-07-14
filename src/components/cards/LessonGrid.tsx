import styles from "./LessonGrid.module.css";
import type { Copy, Language, LessonCard as LessonCardType } from "../../types";
import { LessonCard } from "./LessonCard";

type LessonGridProps = {
  copy: Copy;
  language: Language;
  lessons: LessonCardType[];
};

export function LessonGrid({ copy, language, lessons }: LessonGridProps) {
  return (
    <div className={styles.grid}>
      {lessons.map((lesson) => (
        <LessonCard
          key={lesson.id}
          copy={copy}
          language={language}
          lesson={lesson}
        />
      ))}
    </div>
  );
}
