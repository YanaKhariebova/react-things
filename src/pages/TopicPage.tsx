import { TopicDetail } from "../components/cards/TopicDetail";
import { lessons } from "../data/lessons";
import styles from "./TopicPage.module.css";
import type { Copy, Language } from "../types";

type TopicPageProps = {
  copy: Copy;
  language: Language;
  topicId: string | null;
};

export function TopicPage({ copy, language, topicId }: TopicPageProps) {
  const lesson = lessons.find((item) => item.id === topicId);

  if (!lesson) {
    return (
      <section className={styles.section}>
        <div className={styles.missing}>
          <h2>{copy.topicNotFound}</h2>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.section}>
      <TopicDetail copy={copy} language={language} lesson={lesson} />
    </section>
  );
}
