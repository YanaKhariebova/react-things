export type Language = "de" | "ru";
export type Theme = "light" | "dark";

export type LessonCard = {
  id: string;
  category: Record<Language, string>;
  title: Record<Language, string>;
  level: Record<Language, string>;
  description: Record<Language, string>;
  points: Record<Language, string[]>;
  exampleTitle: Record<Language, string>;
  exampleCode: string;
  exampleNote: Record<Language, string>;
};

export type Copy = {
  languageLabel: string;
  themeLabel: string;
  lightTheme: string;
  darkTheme: string;
  metricsTitle: string;
  totalTopics: string;
  visibleTopics: string;
  categories: string;
  examples: string;
  cardsEyebrow: string;
  cardsTitle: string;
  pointsLabel: string;
  exampleLabel: string;
  openTopic: string;
  backToTopics: string;
  searchLabel: string;
  searchPlaceholder: string;
  emptyState: string;
  topicNotFound: string;
  authCardTitle: string;
  authCardText: string;
  authInfoTitle: string;
  authInfoText: string;
  footerTitle: string;
  footerText: string;
};
