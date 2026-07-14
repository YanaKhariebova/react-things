import styles from "./Header.module.css";
import { TopBar } from "./TopBar";
import type { Copy, Language, Theme } from "../../types";

type HeaderProps = {
  copy: Copy;
  language: Language;
  onLanguageChange: (language: Language) => void;
  onThemeChange: (theme: Theme) => void;
  theme: Theme;
};

export function Header({
  copy,
  language,
  onLanguageChange,
  onThemeChange,
  theme,
}: HeaderProps) {
  return (
    <header className={styles.siteHeader}>
      <TopBar
        copy={copy}
        language={language}
        onLanguageChange={onLanguageChange}
        onThemeChange={onThemeChange}
        theme={theme}
      />
    </header>
  );
}
