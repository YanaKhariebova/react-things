import cardStyles from "./LessonCard.module.css";
import styles from "./TopicDetail.module.css";
import { TopicButton } from "../ui/TopicButton";
import type { Copy, Language, LessonCard as LessonCardType } from "../../types";

type TopicDetailProps = {
  copy: Copy;
  language: Language;
  lesson: LessonCardType;
};

export function TopicDetail({ copy, language, lesson }: TopicDetailProps) {
  return (
    <article className={styles.topicDetail}>
      <TopicButton
        label={copy.backToTopics}
        to="/"
      />

      <div className={`${cardStyles.card} ${cardStyles.detail}`}>
        <div className={cardStyles.top}>
          <div className={cardStyles.meta}>
            <span className={cardStyles.badge}>{lesson.level[language]}</span>
            <span className={cardStyles.category}>{lesson.category[language]}</span>
          </div>
          <h1 className={styles.title}>{lesson.title[language]}</h1>
          <p>{lesson.description[language]}</p>
        </div>

        <div className={cardStyles.body}>
          <div>
            <p className={cardStyles.label}>{copy.pointsLabel}</p>
            <ul className={cardStyles.list}>
              {lesson.points[language].map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>

          <div className={cardStyles.exampleBox}>
            <p className={cardStyles.label}>{copy.exampleLabel}</p>
            <h4>{lesson.exampleTitle[language]}</h4>
            <pre className={cardStyles.code}>
              <code>{lesson.exampleCode}</code>
            </pre>
            <p className={cardStyles.note}>{lesson.exampleNote[language]}</p>
          </div>
        </div>
      </div>
    </article>
  );
}
