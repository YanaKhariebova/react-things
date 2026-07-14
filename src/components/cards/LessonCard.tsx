import styles from "./LessonCard.module.css";
import { TopicButton } from "../ui/TopicButton";
import type { Copy, Language, LessonCard as LessonCardType } from "../../types";

type LessonCardProps = {
  copy: Copy;
  language: Language;
  lesson: LessonCardType;
};

export function LessonCard({ copy, language, lesson }: LessonCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <div className={styles.meta}>
          <span className={styles.badge}>{lesson.level[language]}</span>
          <span className={styles.category}>{lesson.category[language]}</span>
        </div>
        <h3>{lesson.title[language]}</h3>
        <p>{lesson.description[language]}</p>
      </div>

      <div className={styles.body}>
        <div>
          <p className={styles.label}>{copy.pointsLabel}</p>
          <ul className={styles.list}>
            {lesson.points[language].map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        <div className={styles.exampleBox}>
          <p className={styles.label}>{copy.exampleLabel}</p>
          <h4>{lesson.exampleTitle[language]}</h4>
          <pre className={styles.code}>
            <code>{lesson.exampleCode}</code>
          </pre>
          <p className={styles.note}>{lesson.exampleNote[language]}</p>
        </div>
      </div>

      <TopicButton label={copy.openTopic} to={`/topics/${lesson.id}`} />
    </article>
  );
}
