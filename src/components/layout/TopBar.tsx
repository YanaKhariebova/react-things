import styles from "./TopBar.module.css";
import type { Copy, Language, Theme } from "../../types";

type TopBarProps = {
  copy: Copy;
  language: Language;
  onLanguageChange: (language: Language) => void;
  onThemeChange: (theme: Theme) => void;
  theme: Theme;
};

export function TopBar({
  copy,
  language,
  onLanguageChange,
  onThemeChange,
  theme,
}: TopBarProps) {
  const nextTheme = theme === "light" ? "dark" : "light";
  const themeButtonLabel = theme === "light" ? copy.darkTheme : copy.lightTheme;

  return (
    <header className={styles.topbar}>
      <section className={styles.panel}>
        <div className={styles.brand}>
          <p className={styles.eyebrow}>React</p>
          <p className={styles.title}>{copy.footerTitle}</p>
        </div>
        <div className={styles.controls}>
          <div className={styles.languageGroup}>
            <div className={styles.buttons}>
              <button
                className={`${styles.button} ${language === "de" ? styles.buttonActive : ""}`}
                type="button"
                onClick={() => onLanguageChange("de")}
              >
                Deutsch
              </button>
              <button
                className={`${styles.button} ${language === "ru" ? styles.buttonActive : ""}`}
                type="button"
                onClick={() => onLanguageChange("ru")}
              >
                Русский
              </button>
            </div>
          </div>

          <button
            className={styles.button}
            type="button"
            onClick={() => onThemeChange(nextTheme)}
          >
            {themeButtonLabel}
          </button>
        </div>
      </section>
    </header>
  );
}
