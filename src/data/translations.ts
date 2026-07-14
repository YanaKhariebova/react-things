import type { Copy, Language } from "../types";

export const translations: Record<Language, Copy> = {
  de: {
    languageLabel: "Sprache der Oberfläche",
    themeLabel: "Farbschema",
    lightTheme: "Hell",
    darkTheme: "Dunkel",
    metricsTitle: "Übersicht",
    totalTopics: "Themen gesamt",
    visibleTopics: "Gefundene Themen",
    categories: "Kategorien",
    examples: "Beispiele",
    cardsEyebrow: "Themen",
    cardsTitle: "React-Themenkatalog",
    pointsLabel: "Kernpunkte",
    exampleLabel: "Codebeispiel",
    openTopic: "Thema öffnen",
    backToTopics: "Zurück zum Katalog",
    searchLabel: "Suche nach Thema oder Begriff",
    searchPlaceholder: "Zum Beispiel: useState, Forms, Context, Auth",
    emptyState: "Keine Themen gefunden. Probiere ein anderes Wort.",
    topicNotFound: "Dieses Thema wurde nicht gefunden.",
    authCardTitle: "Authentifizierung",
    authCardText:
      "Clerk ist ein Dienst für Authentifizierung in React-Projekten. Er wird hier als Thema erklärt, aber nicht in die App eingebaut.",
    authInfoTitle: "Auth Thema",
    authInfoText:
      "Die Karte zu Authentifizierung bleibt sichtbar, damit du verstehen kannst, wie Clerk in echten React-Dashboards eingesetzt wird.",
    footerTitle: "React Lernfläche",
    footerText:
      "Gebaut als Karten-Dashboard mit getrennten Komponenten, Suche, Sprachen und dunklem Modus.",
  },
  ru: {
    languageLabel: "Язык интерфейса",
    themeLabel: "Тема",
    lightTheme: "Светлая",
    darkTheme: "Тёмная",
    metricsTitle: "Обзор",
    totalTopics: "Всего тем",
    visibleTopics: "Найдено тем",
    categories: "Категорий",
    examples: "Примеров",
    cardsEyebrow: "Темы",
    cardsTitle: "Каталог тем React",
    pointsLabel: "Основные пункты",
    exampleLabel: "Пример кода",
    openTopic: "Открыть тему",
    backToTopics: "Назад к каталогу",
    searchLabel: "Поиск по теме или слову",
    searchPlaceholder: "Например: useState, формы, context, auth",
    emptyState: "Темы не найдены. Попробуй другое слово.",
    topicNotFound: "Такая тема не найдена.",
    authCardTitle: "Аутентификация",
    authCardText:
      "Clerk - это сервис для аутентификации в React-проектах. Здесь он остаётся как учебная тема, но не встроен в приложение.",
    authInfoTitle: "Тема auth",
    authInfoText:
      "Карточка про аутентификацию остаётся, чтобы было понятно, как Clerk используют в реальных React-dashboard приложениях.",
    footerTitle: "React учебная зона",
    footerText:
      "Сайт собран как dashboard с карточками, отдельными компонентами, поиском, языками и тёмной темой.",
  },
};
