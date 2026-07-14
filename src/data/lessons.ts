import type { LessonCard } from "../types";

export const lessons: LessonCard[] = [
  {
    id: "jsx",
    category: { de: "Grundlagen", ru: "Основы" },
    title: { de: "JSX", ru: "JSX" },
    level: { de: "Start", ru: "Старт" },
    description: {
      de: "JSX ist die Syntax, mit der du HTML-ähnliche Struktur direkt in React beschreibst.",
      ru: "JSX - это синтаксис, с помощью которого в React описывают интерфейс, похожий на HTML.",
    },
    points: {
      de: [
        "JSX wird später in JavaScript-Funktionsaufrufe umgewandelt.",
        "Du kannst Variablen mit geschweiften Klammern direkt einbetten.",
        "Komponenten geben meistens JSX zurück.",
      ],
      ru: [
        "Позже JSX превращается в вызовы JavaScript-функций.",
        "Переменные можно вставлять прямо в фигурных скобках.",
        "Обычно компоненты возвращают именно JSX.",
      ],
    },
    exampleTitle: { de: "Beispiel: JSX mit Variable", ru: "Пример: JSX с переменной" },
    exampleCode: `const title = "React Dashboard";

return <h1>{title}</h1>;`,
    exampleNote: {
      de: "Der Wert von \`title\` wird direkt im Markup ausgegeben.",
      ru: "Значение \`title\` выводится прямо внутри разметки.",
    },
  },
  {
    id: "components",
    category: { de: "Grundlagen", ru: "Основы" },
    title: { de: "Komponenten", ru: "Компоненты" },
    level: { de: "Start", ru: "Старт" },
    description: {
      de: "Komponenten teilen eine große Seite in kleine, wiederverwendbare Bausteine.",
      ru: "Компоненты делят большую страницу на маленькие переиспользуемые блоки.",
    },
    points: {
      de: [
        "Jede Karte, Sidebar oder Navigation kann eine Komponente sein.",
        "Komponenten isolieren Verantwortung und erleichtern Wartung.",
        "Sie helfen dir, Design und Logik wiederzuverwenden.",
      ],
      ru: [
        "Каждая карточка, сайдбар или навигация может быть компонентом.",
        "Компоненты изолируют ответственность и упрощают поддержку.",
        "Они помогают переиспользовать дизайн и логику.",
      ],
    },
    exampleTitle: { de: "Beispiel: einfache Komponente", ru: "Пример: простой компонент" },
    exampleCode: `function WelcomeCard() {
  return <section>Willkommen bei React</section>;
}`,
    exampleNote: {
      de: "Eine normale Funktion wird zur React-Komponente, wenn sie JSX zurückgibt.",
      ru: "Обычная функция становится React-компонентом, если возвращает JSX.",
    },
  },
  {
    id: "props",
    category: { de: "Grundlagen", ru: "Основы" },
    title: { de: "Props", ru: "Props" },
    level: { de: "Start", ru: "Старт" },
    description: {
      de: "Props transportieren Daten von einer Elternkomponente in eine Kinderkomponente.",
      ru: "Props передают данные из родительского компонента в дочерний.",
    },
    points: {
      de: [
        "Props funktionieren ähnlich wie Attribute in HTML.",
        "So nutzt du dieselbe Komponente mit verschiedenen Inhalten.",
        "Props fließen standardmäßig von oben nach unten.",
      ],
      ru: [
        "Props работают почти как атрибуты в HTML.",
        "Так один и тот же компонент можно использовать с разными данными.",
        "Обычно props передаются сверху вниз.",
      ],
    },
    exampleTitle: { de: "Beispiel: Name weitergeben", ru: "Пример: передача имени" },
    exampleCode: `function UserCard({ name }: { name: string }) {
  return <p>Hallo, {name}</p>;
}

<UserCard name="Mila" />`,
    exampleNote: {
      de: "Die Kind-Komponente bekommt ihren Inhalt von außen.",
      ru: "Дочерний компонент получает содержимое извне.",
    },
  },
  {
    id: "state",
    category: { de: "State", ru: "Состояние" },
    title: { de: "useState", ru: "useState" },
    level: { de: "Wichtig", ru: "Важно" },
    description: {
      de: "Mit \`useState\` speicherst du Daten, die sich im Interface ändern.",
      ru: "С помощью \`useState\` хранятся данные, которые меняются в интерфейсе.",
    },
    points: {
      de: [
        "Geeignet für Formulare, Zähler, Filter und Tabs.",
        "Änderungen am State lösen ein Re-Rendering aus.",
        "State lebt innerhalb einer Komponente.",
      ],
      ru: [
        "Подходит для форм, счётчиков, фильтров и вкладок.",
        "Изменения state вызывают повторный рендер.",
        "State живёт внутри компонента.",
      ],
    },
    exampleTitle: { de: "Beispiel: Zähler", ru: "Пример: счётчик" },
    exampleCode: `const [count, setCount] = useState(0);

<button onClick={() => setCount(count + 1)}>
  {count}
</button>`,
    exampleNote: {
      de: "Nach jedem Klick aktualisiert React den Button mit dem neuen Wert.",
      ru: "После каждого клика React обновляет кнопку новым значением.",
    },
  },
  {
    id: "events",
    category: { de: "Interaktion", ru: "Взаимодействие" },
    title: { de: "Events", ru: "События" },
    level: { de: "Start", ru: "Старт" },
    description: {
      de: "Events reagieren auf Benutzeraktionen wie Klicks, Eingaben oder Fokus.",
      ru: "События реагируют на действия пользователя: клики, ввод, фокус и другое.",
    },
    points: {
      de: [
        "Die Namen sind in React camelCase, zum Beispiel \`onClick\`.",
        "Du übergibst Funktionen statt fertiger Aufrufe.",
        "Events werden oft mit State kombiniert.",
      ],
      ru: [
        "В React имена событий пишутся в camelCase, например \`onClick\`.",
        "Передавать нужно функцию, а не результат её вызова.",
        "Чаще всего события работают вместе со state.",
      ],
    },
    exampleTitle: { de: "Beispiel: Klick behandeln", ru: "Пример: обработка клика" },
    exampleCode: `function handleClick() {
  console.log("geklickt");
}

<button onClick={handleClick}>Klick</button>`,
    exampleNote: {
      de: "Die Funktion wird erst beim Klick ausgeführt.",
      ru: "Функция запускается только в момент клика.",
    },
  },
  {
    id: "conditional-rendering",
    category: { de: "Interaktion", ru: "Взаимодействие" },
    title: { de: "Bedingtes Rendern", ru: "Условный рендеринг" },
    level: { de: "Start", ru: "Старт" },
    description: {
      de: "React kann Inhalte nur dann anzeigen, wenn eine Bedingung wahr ist.",
      ru: "React может показывать элементы только при выполнении нужного условия.",
    },
    points: {
      de: [
        "Typisch sind \`if\`, \`? :\` und \`&&\`.",
        "So blendest du Loader, Fehler oder leere Zustande ein.",
        "Bedingtes Rendern ist zentral für auth- und datengetriebene UIs.",
      ],
      ru: [
        "Часто используют \`if\`, \`? :\` и \`&&\`.",
        "Так показывают лоадеры, ошибки и пустые состояния.",
        "Условный рендеринг важен для авторизации и данных.",
      ],
    },
    exampleTitle: { de: "Beispiel: Login-Hinweis", ru: "Пример: подсказка для входа" },
    exampleCode: `return isLoggedIn ? <Dashboard /> : <p>Bitte anmelden</p>;`,
    exampleNote: {
      de: "Je nach Zustand erscheint ein anderes Interface.",
      ru: "В зависимости от состояния отображается разный интерфейс.",
    },
  },
  {
    id: "lists",
    category: { de: "Rendering", ru: "Рендеринг" },
    title: { de: "Listen und Keys", ru: "Списки и ключи" },
    level: { de: "Praxis", ru: "Практика" },
    description: {
      de: "Listen entstehen meistens durch \`map()\`, wobei jedes Element einen stabilen \`key\` braucht.",
      ru: "Списки обычно строятся через \`map()\`, и каждому элементу нужен стабильный \`key\`.",
    },
    points: {
      de: [
        "React nutzt \`key\`, um Elemente korrekt zu aktualisieren.",
        "Verwende möglichst IDs statt Array-Indizes.",
        "Ideal für Karten, Menüs, Tabellen und Feeds.",
      ],
      ru: [
        "React использует \`key\`, чтобы корректно обновлять элементы.",
        "Лучше использовать ID, а не индекс массива.",
        "Это подходит для карточек, меню, таблиц и лент.",
      ],
    },
    exampleTitle: { de: "Beispiel: Liste rendern", ru: "Пример: рендер списка" },
    exampleCode: `const names = ["Anna", "Ben", "Sara"];

{names.map((name) => (
  <li key={name}>{name}</li>
))}`,
    exampleNote: {
      de: "Jeder Name wird zu einem eigenen Listenelement.",
      ru: "Каждое имя превращается в отдельный элемент списка.",
    },
  },
  {
    id: "forms",
    category: { de: "Formulare", ru: "Формы" },
    title: { de: "Formulare", ru: "Формы" },
    level: { de: "Wichtig", ru: "Важно" },
    description: {
      de: "Formulare in React sind meistens kontrollierte Inputs, deren Werte im State liegen.",
      ru: "Формы в React чаще всего строятся на контролируемых полях, чьи значения лежат в state.",
    },
    points: {
      de: [
        "Das Input-Feld zeigt den Wert aus dem State.",
        "Mit \`onChange\` aktualisierst du den State bei jeder Eingabe.",
        "So kannst du validieren, speichern und filtern.",
      ],
      ru: [
        "Поле ввода показывает значение из state.",
        "Через \`onChange\` state обновляется при каждом вводе.",
        "Так удобно делать валидацию, сохранение и фильтрацию.",
      ],
    },
    exampleTitle: { de: "Beispiel: kontrolliertes Feld", ru: "Пример: контролируемое поле" },
    exampleCode: `const [email, setEmail] = useState("");

<input
  value={email}
  onChange={(event) => setEmail(event.target.value)}
/>`,
    exampleNote: {
      de: "Der State ist die zentrale Quelle für den Input-Wert.",
      ru: "State становится главным источником значения поля.",
    },
  },
  {
    id: "lifting-state",
    category: { de: "State", ru: "Состояние" },
    title: { de: "State anheben", ru: "Подъём состояния" },
    level: { de: "Praxis", ru: "Практика" },
    description: {
      de: "Wenn mehrere Komponenten dieselben Daten brauchen, verschiebst du den State in den nächsten gemeinsamen Parent.",
      ru: "Если нескольким компонентам нужны одни и те же данные, состояние поднимают в ближайший общий родительский компонент.",
    },
    points: {
      de: [
        "So bleibt eine einzige Quelle für gemeinsame Daten.",
        "Kinder bekommen Werte und Handler über Props.",
        "Das verhindert widersprüchliche Zustände.",
      ],
      ru: [
        "Так появляется единый источник общих данных.",
        "Дочерние компоненты получают значения и обработчики через props.",
        "Это уменьшает риск противоречивых состояний.",
      ],
    },
    exampleTitle: { de: "Beispiel: Parent verwaltet Suche", ru: "Пример: родитель управляет поиском" },
    exampleCode: `function App() {
  const [query, setQuery] = useState("");
  return <SearchBar query={query} onChange={setQuery} />;
}`,
    exampleNote: {
      de: "Der Parent kontrolliert die Daten, Kinder bleiben fokussiert.",
      ru: "Родитель контролирует данные, а дочерние компоненты остаются проще.",
    },
  },
  {
    id: "useeffect",
    category: { de: "Hooks", ru: "Хуки" },
    title: { de: "useEffect", ru: "useEffect" },
    level: { de: "Wichtig", ru: "Важно" },
    description: {
      de: "Mit \`useEffect\` synchronisierst du Komponenten mit externen Dingen wie Requests, Timern oder DOM-APIs.",
      ru: "Через \`useEffect\` компонент синхронизируется с внешними вещами: запросами, таймерами, DOM API.",
    },
    points: {
      de: [
        "Effekte laufen nach dem Rendern.",
        "Das Dependency-Array steuert, wann der Effekt erneut startet.",
        "Rückgabefunktionen räumen Timer oder Listener wieder auf.",
      ],
      ru: [
        "Эффекты запускаются после рендера.",
        "Массив зависимостей определяет, когда эффект повторяется.",
        "Возвращаемая функция нужна для очистки таймеров и слушателей.",
      ],
    },
    exampleTitle: { de: "Beispiel: Titel aktualisieren", ru: "Пример: обновление заголовка" },
    exampleCode: `useEffect(() => {
  document.title = "React Kurs";
}, []);`,
    exampleNote: {
      de: "Hier wird der Effekt nur einmal beim ersten Mount ausgeführt.",
      ru: "Здесь эффект выполняется один раз при первом монтировании.",
    },
  },
  {
    id: "context",
    category: { de: "Hooks", ru: "Хуки" },
    title: { de: "Context API", ru: "Context API" },
    level: { de: "Fortgeschritten", ru: "Продвинуто" },
    description: {
      de: "Context verteilt gemeinsame Daten über viele Ebenen, ohne Props manuell durchzureichen.",
      ru: "Context распространяет общие данные через многие уровни, без ручной передачи props через каждую вложенность.",
    },
    points: {
      de: [
        "Gut für Theme, Sprache, Session oder globale Einstellungen.",
        "Ein Provider liefert Werte an tiefe Komponenten.",
        "Zu viel globaler Context kann Komponenten unnötig koppeln.",
      ],
      ru: [
        "Подходит для темы, языка, сессии или глобальных настроек.",
        "Provider передаёт значения глубоко вложенным компонентам.",
        "Слишком много глобального context может излишне связывать компоненты.",
      ],
    },
    exampleTitle: { de: "Beispiel: Theme Context", ru: "Пример: Theme Context" },
    exampleCode: `const ThemeContext = createContext("light");

<ThemeContext.Provider value="dark">
  <App />
</ThemeContext.Provider>`,
    exampleNote: {
      de: "Kinder können den Wert später mit \`useContext()\` lesen.",
      ru: "Дочерние компоненты потом могут читать значение через \`useContext()\`.",
    },
  },
  {
    id: "useref",
    category: { de: "Hooks", ru: "Хуки" },
    title: { de: "useRef", ru: "useRef" },
    level: { de: "Praxis", ru: "Практика" },
    description: {
      de: "Mit \`useRef\` speicherst du Werte zwischen Rendern oder greifst direkt auf DOM-Elemente zu.",
      ru: "С помощью \`useRef\` можно хранить значения между рендерами или получать прямой доступ к DOM-элементам.",
    },
    points: {
      de: [
        "Refs lösen kein Re-Rendering aus.",
        "Oft genutzt für Fokus, Scroll oder mutable Zwischenspeicher.",
        "DOM-Refs sind hilfreich für Inputs und Messungen.",
      ],
      ru: [
        "Refs не вызывают повторный рендер.",
        "Часто используются для фокуса, скролла и промежуточных mutable-значений.",
        "DOM refs полезны для инпутов и измерений.",
      ],
    },
    exampleTitle: { de: "Beispiel: Input fokussieren", ru: "Пример: фокус на поле" },
    exampleCode: `const inputRef = useRef<HTMLInputElement | null>(null);

inputRef.current?.focus();`,
    exampleNote: {
      de: "So kannst du ein Element direkt ansprechen.",
      ru: "Так можно обратиться к элементу напрямую.",
    },
  },
  {
    id: "custom-hooks",
    category: { de: "Hooks", ru: "Хуки" },
    title: { de: "Custom Hooks", ru: "Пользовательские хуки" },
    level: { de: "Fortgeschritten", ru: "Продвинуто" },
    description: {
      de: "Custom Hooks kapseln wiederverwendbare Logik in einer Funktion, die andere Hooks benutzt.",
      ru: "Пользовательские хуки выносят переиспользуемую логику в функцию, которая использует другие хуки.",
    },
    points: {
      de: [
        "Der Name startet mit \`use\`.",
        "Gut für Datenabruf, Responsive-Logik oder Auth-Helfer.",
        "Custom Hooks teilen Verhalten, nicht UI.",
      ],
      ru: [
        "Имя начинается с \`use\`.",
        "Подходят для загрузки данных, адаптивной логики или auth-хелперов.",
        "Пользовательские хуки переиспользуют поведение, а не UI.",
      ],
    },
    exampleTitle: { de: "Beispiel: Fensterbreite", ru: "Пример: ширина окна" },
    exampleCode: `function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  return width;
}`,
    exampleNote: {
      de: "In echten Hooks kommt meist noch ein Effekt für Resize-Listener dazu.",
      ru: "В реальном хуке сюда обычно добавляют эффект для resize-listener.",
    },
  },
  {
    id: "usereducer",
    category: { de: "State", ru: "Состояние" },
    title: { de: "useReducer", ru: "useReducer" },
    level: { de: "Fortgeschritten", ru: "Продвинуто" },
    description: {
      de: "Bei komplexen State-Übergängen ist \`useReducer\` oft klarer als viele einzelne \`useState\`-Werte.",
      ru: "При сложных переходах состояния \`useReducer\` часто понятнее, чем множество отдельных \`useState\`.",
    },
    points: {
      de: [
        "State-Aenderungen werden durch Actions beschrieben.",
        "Reducer-Funktionen machen Updates vorhersagbar.",
        "Nützlich für Form-Wizards, Filter oder Dashboard-Workflows.",
      ],
      ru: [
        "Изменения состояния описываются через actions.",
        "Reducer-функции делают обновления предсказуемыми.",
        "Это полезно для пошаговых форм, фильтров и dashboard-сценариев.",
      ],
    },
    exampleTitle: { de: "Beispiel: Reducer starten", ru: "Пример: запуск reducer" },
    exampleCode: `const [state, dispatch] = useReducer(reducer, initialState);

dispatch({ type: "open_modal" });`,
    exampleNote: {
      de: "Die Aktion beschreibt, was passieren soll, statt direkt Zustand zu mutieren.",
      ru: "Action описывает, что должно произойти, вместо прямого изменения состояния.",
    },
  },
  {
    id: "performance",
    category: { de: "Optimierung", ru: "Оптимизация" },
    title: { de: "Memoisierung", ru: "Мемоизация" },
    level: { de: "Fortgeschritten", ru: "Продвинуто" },
    description: {
      de: "Memoisierung verhindert unnötige Arbeit in rechenintensiven oder großen Interfaces.",
      ru: "Мемоизация помогает избежать лишней работы в тяжёлых или больших интерфейсах.",
    },
    points: {
      de: [
        "Typische Werkzeuge sind \`memo\`, \`useMemo\` und \`useCallback\`.",
        "Nicht jede Komponente braucht Optimierung.",
        "Erst messen, dann gezielt optimieren.",
      ],
      ru: [
        "Обычно используют \`memo\`, \`useMemo\` и \`useCallback\`.",
        "Оптимизация нужна не каждому компоненту.",
        "Сначала измеряй, потом оптимизируй.",
      ],
    },
    exampleTitle: { de: "Beispiel: teure Berechnung", ru: "Пример: дорогой расчёт" },
    exampleCode: `const filteredUsers = useMemo(() => {
  return users.filter((user) => user.active);
}, [users]);`,
    exampleNote: {
      de: "Die Berechnung wird nur neu ausgeführt, wenn sich \`users\` ändert.",
      ru: "Вычисление повторяется только при изменении \`users\`.",
    },
  },
  {
    id: "lazy-suspense",
    category: { de: "Optimierung", ru: "Оптимизация" },
    title: { de: "lazy und Suspense", ru: "lazy и Suspense" },
    level: { de: "Fortgeschritten", ru: "Продвинуто" },
    description: {
      de: "Mit Code-Splitting lädst du Teile der App erst dann, wenn sie wirklich gebraucht werden.",
      ru: "Code splitting позволяет загружать части приложения только тогда, когда они действительно нужны.",
    },
    points: {
      de: [
        "\`lazy()\` importiert Komponenten dynamisch.",
        "\`Suspense\` zeigt währenddessen einen Fallback an.",
        "Das reduziert initiale Bundle-Größe.",
      ],
      ru: [
        "\`lazy()\` динамически импортирует компоненты.",
        "\`Suspense\` показывает fallback во время загрузки.",
        "Это уменьшает начальный размер bundle.",
      ],
    },
    exampleTitle: { de: "Beispiel: Lazy-Komponente", ru: "Пример: lazy-компонент" },
    exampleCode: `const SettingsPage = lazy(() => import("./SettingsPage"));

<Suspense fallback={<p>Lädt...</p>}>
  <SettingsPage />
</Suspense>`,
    exampleNote: {
      de: "Die Seite wird erst geladen, wenn sie gerendert werden soll.",
      ru: "Страница загружается только когда её действительно нужно показать.",
    },
  },
  {
    id: "error-boundaries",
    category: { de: "Robustheit", ru: "Надёжность" },
    title: { de: "Error Boundaries", ru: "Error Boundaries" },
    level: { de: "Fortgeschritten", ru: "Продвинуто" },
    description: {
      de: "Error Boundaries verhindern, dass ein kompletter Teil der UI wegen eines Fehlers abstürzt.",
      ru: "Error Boundaries защищают часть интерфейса от полного падения из-за ошибки в дочерних компонентах.",
    },
    points: {
      de: [
        "Sie fangen Render-Fehler unterhalb ihrer Position ab.",
        "Hilfreich für Dashboards, Widgets und getrennte Bereiche.",
        "In React basieren sie klassisch auf Klassenkomponenten.",
      ],
      ru: [
        "Они перехватывают ошибки рендера ниже по дереву.",
        "Полезны для dashboard-виджетов и независимых блоков.",
        "Классически в React они строятся на class-компонентах.",
      ],
    },
    exampleTitle: { de: "Beispiel: Schutz für Widgets", ru: "Пример: защита виджетов" },
    exampleCode: `<ErrorBoundary>
  <AnalyticsWidget />
</ErrorBoundary>`,
    exampleNote: {
      de: "Fällt das Widget aus, bleibt der Rest der Seite erhalten.",
      ru: "Если виджет падает, остальная страница продолжает работать.",
    },
  },
  {
    id: "data-fetching",
    category: { de: "Daten", ru: "Данные" },
    title: { de: "Daten laden", ru: "Загрузка данных" },
    level: { de: "Wichtig", ru: "Важно" },
    description: {
      de: "Viele React-Apps leben davon, Daten von APIs zu laden und ihren Zustand sauber abzubilden.",
      ru: "Многие React-приложения живут за счёт загрузки данных из API и корректного отображения их состояния.",
    },
    points: {
      de: [
        "Plane immer Loading-, Error- und Empty-States ein.",
        "Requests werden oft in Effekten oder Datenbibliotheken verwaltet.",
        "Asynchrone Logik sollte sauber getrennt bleiben.",
      ],
      ru: [
        "Всегда продумывай loading, error и empty state.",
        "Запросы часто живут в эффектах или специальных data-библиотеках.",
        "Асинхронную логику лучше держать аккуратно отделённой.",
      ],
    },
    exampleTitle: { de: "Beispiel: Datenanforderung", ru: "Пример: запрос данных" },
    exampleCode: `useEffect(() => {
  fetch("/api/topics")
    .then((response) => response.json())
    .then(setTopics);
}, []);`,
    exampleNote: {
      de: "Zusammen mit State brauchst du hier meist noch Fehler- und Ladebehandlung.",
      ru: "Вместе со state здесь обычно нужны ещё обработка ошибок и загрузки.",
    },
  },
  {
    id: "form-validation",
    category: { de: "Formulare", ru: "Формы" },
    title: { de: "Formularvalidierung", ru: "Валидация форм" },
    level: { de: "Wichtig", ru: "Важно" },
    description: {
      de: "Validierung prüft Eingaben, bevor Daten gespeichert oder gesendet werden.",
      ru: "Валидация проверяет ввод перед сохранением или отправкой данных.",
    },
    points: {
      de: [
        "Typisch sind Pflichtfelder, Mindestlänge und E-Mail-Prüfung.",
        "Fehlertexte sollten direkt beim Feld oder nach dem Submit erscheinen.",
        "Validierung arbeitet oft mit kontrollierten Inputs und State zusammen.",
      ],
      ru: [
        "Часто проверяют обязательные поля, минимальную длину и формат e-mail.",
        "Тексты ошибок лучше показывать рядом с полем или после submit.",
        "Обычно валидация работает вместе с контролируемыми полями и state.",
      ],
    },
    exampleTitle: {
      de: "Beispiel: E-Mail validieren",
      ru: "Пример: валидация e-mail",
    },
    exampleCode: `const [email, setEmail] = useState("");
const [error, setError] = useState("");

function handleSubmit(event: React.FormEvent) {
  event.preventDefault();
  setError(email.includes("@") ? "" : "Bitte gib eine gültige E-Mail ein.");
}`,
    exampleNote: {
      de: "Die Prüfung kann beim Absenden oder schon während der Eingabe passieren.",
      ru: "Проверка может запускаться при отправке формы или уже во время ввода.",
    },
  },
  {
    id: "search-filter",
    category: { de: "Interaktion", ru: "Взаимодействие" },
    title: { de: "Suche und Filter", ru: "Поиск и фильтр" },
    level: { de: "Praxis", ru: "Практика" },
    description: {
      de: "Suche und Filter helfen Nutzern, große Listen schneller zu durchsuchen und einzugrenzen.",
      ru: "Поиск и фильтрация помогают быстрее находить нужное в больших списках.",
    },
    points: {
      de: [
        "Meistens speicherst du Suchbegriff und Filterwerte im State.",
        "Die Liste wird dann mit \`filter()\` oder kombinierten Bedingungen berechnet.",
        "Diese Technik ist typisch für Dashboards, Shops und Tabellen.",
      ],
      ru: [
        "Обычно строка поиска и фильтры хранятся в state.",
        "Список затем вычисляется через \`filter()\` или комбинацию условий.",
        "Это типичный сценарий для dashboard, магазинов и таблиц.",
      ],
    },
    exampleTitle: {
      de: "Beispiel: Themen filtern",
      ru: "Пример: фильтрация тем",
    },
    exampleCode: `const [query, setQuery] = useState("");

const visibleTopics = topics.filter((topic) =>
  topic.title.toLowerCase().includes(query.toLowerCase()),
);`,
    exampleNote: {
      de: "Bei jeder Eingabe berechnet React die sichtbare Liste neu.",
      ru: "При каждом вводе React заново вычисляет видимый список.",
    },
  },
  {
    id: "usememo",
    category: { de: "Hooks", ru: "Хуки" },
    title: { de: "useMemo", ru: "useMemo" },
    level: { de: "Fortgeschritten", ru: "Продвинуто" },
    description: {
      de: "Mit `useMemo` speicherst du das Ergebnis einer teuren Berechnung zwischen Rendern.",
      ru: "С помощью `useMemo` можно сохранять результат дорогого вычисления между рендерами.",
    },
    points: {
      de: [
        "Hilfreich bei Filtern, Sortierung und abgeleiteten Daten.",
        "Der Wert wird nur neu berechnet, wenn sich Abhängigkeiten ändern.",
        "Nicht jede Berechnung braucht `useMemo`.",
      ],
      ru: [
        "Полезен для фильтров, сортировки и производных данных.",
        "Значение пересчитывается только при изменении зависимостей.",
        "Не каждое вычисление требует `useMemo`.",
      ],
    },
    exampleTitle: { de: "Beispiel: Liste merken", ru: "Пример: запомнить список" },
    exampleCode: `const visibleUsers = useMemo(() => {
  return users.filter((user) => user.active);
}, [users]);`,
    exampleNote: {
      de: "So vermeidest du unnötige Wiederholungen bei jedem Rendern.",
      ru: "Так можно избежать лишних повторных вычислений при каждом рендере.",
    },
  },
  {
    id: "usecallback",
    category: { de: "Hooks", ru: "Хуки" },
    title: { de: "useCallback", ru: "useCallback" },
    level: { de: "Fortgeschritten", ru: "Продвинуто" },
    description: {
      de: "Mit `useCallback` merkst du dir eine Funktion zwischen Rendern.",
      ru: "С помощью `useCallback` можно сохранять одну и ту же функцию между рендерами.",
    },
    points: {
      de: [
        "Nützlich bei Child-Komponenten mit `memo`.",
        "Verhindert, dass Handler bei jedem Render neu erstellt wirken.",
        "Soll gezielt und nicht automatisch eingesetzt werden.",
      ],
      ru: [
        "Полезен для дочерних компонентов с `memo`.",
        "Помогает не создавать ощущение новой функции на каждом рендере.",
        "Его стоит использовать точечно, а не везде подряд.",
      ],
    },
    exampleTitle: { de: "Beispiel: Handler merken", ru: "Пример: запомнить handler" },
    exampleCode: `const handleSave = useCallback(() => {
  console.log("gespeichert");
}, []);`,
    exampleNote: {
      de: "Der Callback bleibt stabil, solange sich die Dependencies nicht ändern.",
      ru: "Callback остаётся стабильным, пока не изменятся зависимости.",
    },
  },
  {
    id: "uselayouteffect",
    category: { de: "Hooks", ru: "Хуки" },
    title: { de: "useLayoutEffect", ru: "useLayoutEffect" },
    level: { de: "Fortgeschritten", ru: "Продвинуто" },
    description: {
      de: "`useLayoutEffect` läuft synchron nach DOM-Änderungen, aber vor dem sichtbaren Paint.",
      ru: "`useLayoutEffect` запускается синхронно после изменений DOM, но до отрисовки на экране.",
    },
    points: {
      de: [
        "Gut für Messungen, Positionierung und visuelle Korrekturen.",
        "Er blockiert den Paint und sollte sparsam genutzt werden.",
        "Für normale Requests oder einfache Side-Effects ist meist `useEffect` besser.",
      ],
      ru: [
        "Подходит для измерений, позиционирования и визуальных корректировок.",
        "Он блокирует отрисовку и поэтому должен использоваться осторожно.",
        "Для обычных запросов и простых эффектов чаще лучше `useEffect`.",
      ],
    },
    exampleTitle: { de: "Beispiel: Höhe messen", ru: "Пример: измерить высоту" },
    exampleCode: `useLayoutEffect(() => {
  const height = cardRef.current?.getBoundingClientRect().height;
  console.log(height);
}, []);`,
    exampleNote: {
      de: "So kannst du Layout-Daten lesen, bevor der Nutzer Flackern sieht.",
      ru: "Так можно читать layout-данные до того, как пользователь увидит мерцание.",
    },
  },
  {
    id: "portals",
    category: { de: "Rendering", ru: "Рендеринг" },
    title: { de: "Portals", ru: "Portals" },
    level: { de: "Praxis", ru: "Практика" },
    description: {
      de: "Portals rendern UI an eine andere Stelle im DOM, bleiben aber Teil des gleichen React-Baums.",
      ru: "Portals рендерят UI в другое место DOM, но остаются частью того же React-дерева.",
    },
    points: {
      de: [
        "Typisch für Modals, Tooltips und Overlays.",
        "Hilfreich, wenn Eltern `overflow: hidden` oder komplexe Layer haben.",
        "Events und Context funktionieren trotzdem weiter.",
      ],
      ru: [
        "Часто используются для modal, tooltip и overlay.",
        "Полезны, если у родителя есть `overflow: hidden` или сложные слои.",
        "События и context при этом продолжают работать.",
      ],
    },
    exampleTitle: { de: "Beispiel: Modal Portal", ru: "Пример: modal через portal" },
    exampleCode: `return createPortal(
  <Modal />,
  document.body,
);`,
    exampleNote: {
      de: "Das Modal erscheint außerhalb des normalen Containers.",
      ru: "Modal появляется вне обычного контейнера страницы.",
    },
  },
  {
    id: "fragments",
    category: { de: "Grundlagen", ru: "Основы" },
    title: { de: "Fragments", ru: "Fragments" },
    level: { de: "Start", ru: "Старт" },
    description: {
      de: "Fragments gruppieren mehrere Elemente, ohne ein zusätzliches DOM-Element zu erzeugen.",
      ru: "Fragments позволяют сгруппировать несколько элементов без лишнего DOM-узла.",
    },
    points: {
      de: [
        "Du kannst `<>...</>` als Kurzschreibweise nutzen.",
        "Hilfreich in Listen, Tabellen und Layout-Strukturen.",
        "So bleibt das DOM sauberer.",
      ],
      ru: [
        "Можно использовать короткую запись `<>...</>`.",
        "Это полезно в списках, таблицах и layout-структурах.",
        "Так DOM остаётся чище.",
      ],
    },
    exampleTitle: { de: "Beispiel: zwei Elemente", ru: "Пример: два элемента" },
    exampleCode: `return (
  <>
    <h2>Titel</h2>
    <p>Beschreibung</p>
  </>
);`,
    exampleNote: {
      de: "React gibt zwei Nachbarelemente zurück, ohne ein zusätzliches `div`.",
      ru: "React возвращает два соседних элемента без лишнего `div`.",
    },
  },
  {
    id: "react-router",
    category: { de: "Architektur", ru: "Архитектура" },
    title: { de: "Routing", ru: "Routing" },
    level: { de: "Wichtig", ru: "Важно" },
    description: {
      de: "Routing verbindet verschiedene Ansichten einer React-App mit eigenen URLs.",
      ru: "Routing связывает разные экраны React-приложения с отдельными URL.",
    },
    points: {
      de: [
        "Typisch sind Katalogseiten, Detailseiten und geschützte Routen.",
        "Parameter wie `:topicId` helfen bei dynamischen Seiten.",
        "Routing verbessert Navigation und Deep-Linking.",
      ],
      ru: [
        "Часто это каталоги, detail-страницы и защищённые маршруты.",
        "Параметры вроде `:topicId` нужны для динамических страниц.",
        "Routing улучшает навигацию и прямые ссылки на нужный экран.",
      ],
    },
    exampleTitle: { de: "Beispiel: Topic Route", ru: "Пример: маршрут темы" },
    exampleCode: `"/topics/:topicId"`,
    exampleNote: {
      de: "So kann jede Karte eine eigene Seite mit URL bekommen.",
      ru: "Так каждая карточка может иметь собственную страницу и URL.",
    },
  },
  {
    id: "testing",
    category: { de: "Qualität", ru: "Качество" },
    title: { de: "Testing", ru: "Тестирование" },
    level: { de: "Praxis", ru: "Практика" },
    description: {
      de: "Tests prüfen, ob Komponenten korrekt rendern und auf Benutzeraktionen richtig reagieren.",
      ru: "Тесты проверяют, правильно ли компоненты рендерятся и реагируют на действия пользователя.",
    },
    points: {
      de: [
        "Typisch sind Render-, Interaktions- und Zustandsprüfungen.",
        "Getestet wird möglichst aus Sicht des Nutzers.",
        "Tests helfen gegen Regressionsfehler bei Refactoring.",
      ],
      ru: [
        "Обычно проверяют рендер, взаимодействие и состояние.",
        "Тестировать лучше как можно ближе к поведению пользователя.",
        "Тесты защищают от регрессий при рефакторинге.",
      ],
    },
    exampleTitle: { de: "Beispiel: Button prüfen", ru: "Пример: проверка кнопки" },
    exampleCode: `render(<Button />);
expect(screen.getByRole("button")).toBeInTheDocument();`,
    exampleNote: {
      de: "So wird geprüft, dass die Komponente im Interface sichtbar ist.",
      ru: "Так можно проверить, что компонент действительно появился в интерфейсе.",
    },
  },
  {
    id: "accessibility",
    category: { de: "Qualität", ru: "Качество" },
    title: { de: "Accessibility", ru: "Доступность" },
    level: { de: "Wichtig", ru: "Важно" },
    description: {
      de: "Accessibility sorgt dafür, dass deine React-App auch mit Tastatur, Screenreadern und Hilfstechnologien nutzbar bleibt.",
      ru: "Accessibility помогает сделать React-приложение удобным для клавиатуры, screen reader и вспомогательных технологий.",
    },
    points: {
      de: [
        "Nutze semantische HTML-Elemente statt unnötiger `div`-Strukturen.",
        "Formulare brauchen Labels und verständliche Fehlermeldungen.",
        "Fokuszustände und Tastaturbedienung sind Pflicht.",
      ],
      ru: [
        "Используй семантические HTML-элементы вместо лишних `div`.",
        "Формам нужны label и понятные сообщения об ошибках.",
        "Состояния фокуса и работа с клавиатурой обязательны.",
      ],
    },
    exampleTitle: { de: "Beispiel: Label verbinden", ru: "Пример: связать label" },
    exampleCode: `<label htmlFor="email">E-Mail</label>
<input id="email" type="email" />`,
    exampleNote: {
      de: "So verstehen Nutzer und Screenreader sofort, wofür das Feld gedacht ist.",
      ru: "Так и пользователь, и screen reader сразу понимают назначение поля.",
    },
  },
  {
    id: "auth",
    category: { de: "Architektur", ru: "Архитектура" },
    title: { de: "Authentifizierung", ru: "Аутентификация" },
    level: { de: "Praxis", ru: "Практика" },
    description: {
      de: "Auth in React verbindet UI-Zustand mit Session, Rollen und geschützten Bereichen.",
      ru: "Auth в React связывает UI с сессией, ролями и защищёнными разделами.",
    },
    points: {
      de: [
        "Typisch sind sign-in/sign-up Flows und geschützte Ansichten.",
        "Clerk liefert dafür fertige Komponenten und User-Kontext.",
        "Dashboard-Bereiche sollten für signed-in und signed-out klar getrennt sein.",
      ],
      ru: [
        "Обычно нужны sign-in/sign-up сценарии и защищённые разделы.",
        "Clerk даёт для этого готовые компоненты и user-context.",
        "В dashboard нужно явно разделять signed-in и signed-out состояние.",
      ],
    },
    exampleTitle: { de: "Beispiel: Bereich schützen", ru: "Пример: защита раздела" },
    exampleCode: `<Show when="signed-in">
  <Dashboard />
</Show>`,
    exampleNote: {
      de: "So sehen nur eingeloggte Nutzer den gesicherten Bereich.",
      ru: "Так только авторизованные пользователи видят защищённый раздел.",
    },
  },
];
