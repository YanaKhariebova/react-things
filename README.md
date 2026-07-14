# React Themenkatalog

Ein zweisprachiges React-Lernprojekt mit Karten zu wichtigen React-Themen, Suche, Detailseiten, dunklem Modus und eigener kleiner Router-Struktur ohne zusätzliche Routing-Bibliothek.

## Funktionen

- Deutsch und Russisch im Interface
- Hell-/Dunkel-Umschaltung
- Themenkatalog mit React-Karten
- Eigene Detailseite für jede Karte
- Suche und Filter über Themeninhalte
- CSS Modules und getrennte Komponentenstruktur

## Themen im Projekt

Das Projekt enthält unter anderem:

- JSX
- Komponenten
- Props
- useState
- Events
- Bedingtes Rendern
- Listen und Keys
- Formulare
- Formularvalidierung
- State anheben
- useEffect
- Context API
- useRef
- Custom Hooks
- useReducer
- Suche und Filter
- useMemo
- useCallback
- useLayoutEffect
- Memoisierung
- lazy und Suspense
- Portals
- Fragments
- Error Boundaries
- Daten laden
- Routing
- Testing
- Accessibility
- Authentifizierung als Lernthema

## Projektstruktur

```text
src/
  components/
    cards/
    dashboard/
    layout/
    ui/
  data/
  pages/
  router/
  App.tsx
  App.module.css
  index.css
  main.tsx
  types.ts
```

## Entwicklung starten

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Hinweise

- Das Projekt nutzt Vite, React und TypeScript.
- Routing ist lokal in `src/router/index.ts` umgesetzt.
- Die Themeninhalte liegen zentral in `src/data/lessons.ts`.
- Die UI-Texte liegen in `src/data/translations.ts`.

## Autorin

Yana Khariebova
