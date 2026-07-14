import { useDeferredValue, useEffect, useState } from "react";
import styles from "./App.module.css";
import { Footer } from "./components/layout/Footer";
import { Header } from "./components/layout/Header";
import { lessons } from "./data/lessons";
import { translations } from "./data/translations";
import { CatalogPage } from "./pages/CatalogPage";
import { TopicPage } from "./pages/TopicPage";
import { matchRoute } from "./router";
import type { Language, Theme } from "./types";

function App() {
  const [language, setLanguage] = useState<Language>("de");
  const [theme, setTheme] = useState<Theme>("light");
  const [search, setSearch] = useState("");
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const copy = translations[language];
  const deferredSearch = useDeferredValue(search);
  const normalizedSearch = deferredSearch.trim().toLowerCase();

  useEffect(() => {
    function handleLocationChange() {
      setPathname(window.location.pathname);
    }

    window.addEventListener("popstate", handleLocationChange);
    return () => window.removeEventListener("popstate", handleLocationChange);
  }, []);

  useEffect(() => {
    document.body.dataset.theme = theme;

    return () => {
      delete document.body.dataset.theme;
    };
  }, [theme]);

  const filteredLessons = lessons.filter((lesson) => {
    if (!normalizedSearch) {
      return true;
    }

    const searchSource = [
      lesson.category[language],
      lesson.title[language],
      lesson.description[language],
      lesson.exampleTitle[language],
      lesson.exampleNote[language],
      ...lesson.points[language],
    ]
      .join(" ")
      .toLowerCase();

    return searchSource.includes(normalizedSearch);
  });

  const categoryCount = new Set(
    lessons.map((lesson) => lesson.category[language]),
  ).size;
  const routeMatch = matchRoute(pathname);

  return (
    <main className={styles.page}>
      <Header
        copy={copy}
        language={language}
        onLanguageChange={setLanguage}
        onThemeChange={setTheme}
        theme={theme}
      />

      {routeMatch.route.id === "catalog" ? (
        <CatalogPage
          categoryCount={categoryCount}
          copy={copy}
          language={language}
          lessons={filteredLessons}
          onSearchChange={setSearch}
          search={search}
          totalLessons={lessons.length}
        />
      ) : routeMatch.route.id === "topic" ? (
        <TopicPage
          copy={copy}
          language={language}
          topicId={routeMatch.params.topicId ?? null}
        />
      ) : (
        <TopicPage copy={copy} language={language} topicId={null} />
      )}

      <Footer copy={copy} />
    </main>
  );
}

export default App;
