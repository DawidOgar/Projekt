# Strength Training Logger

Kompletna aplikacja webowa w Vite + React do planowania i logowania treningow silowych. Dane sa zapisywane lokalnie w `localStorage`. Interfejs jest dostosowany pod PC: staly sidebar, szerokie siatki i minimalna szerokosc robocza okna.

## Uruchomienie

```bash
npm install
npm run dev
```

Build produkcyjny:

```bash
npm run build
```

## Struktura folderow

```text
strength-training-logger/
├─ index.html
├─ package.json
├─ vite.config.js
└─ src/
   ├─ App.jsx
   ├─ main.jsx
   ├─ styles.css
   ├─ components/
   │  ├─ Dashboard.jsx
   │  ├─ ExerciseManager.jsx
   │  ├─ History.jsx
   │  ├─ Navigation.jsx
   │  ├─ PlansManager.jsx
   │  ├─ Progress.jsx
   │  ├─ StatCard.jsx
   │  └─ WorkoutLogger.jsx
   ├─ context/
   │  └─ WorkoutContext.jsx
   ├─ data/
   │  └─ seedData.js
   ├─ hooks/
   │  └─ useLocalStorage.js
   └─ utils/
      └─ stats.js
```

## Glowne elementy

- `WorkoutContext.jsx` - globalny stan aplikacji, akcje CRUD i zapis do LocalStorage.
- `useLocalStorage.js` - hook do trwalego stanu lokalnego.
- `Dashboard.jsx` - podsumowanie, ostatni trening i szybkie przejscie do logowania.
- `ExerciseManager.jsx` - dodawanie i usuwanie cwiczen.
- `PlansManager.jsx` - tworzenie planow z wybranych cwiczen.
- `WorkoutLogger.jsx` - logowanie sesji, dynamiczne serie, powtorzenia i ciezary.
- `History.jsx` - historia treningow, sortowanie i szczegoly sesji.
- `Progress.jsx` - max ciezar, ostatni trening, objetosc i wykres progresu.

## Dobre praktyki

- React Hooks i Context zamiast globalnych zmiennych.
- Dane sesji zawieraja snapshot nazw cwiczen i planu, wiec historia zostaje czytelna po zmianach w planach.
- Formularze kontrolowane z walidacja podstawowa.
- UI desktop-only z boczna nawigacja i ukladem zoptymalizowanym pod monitor.
- Tryb jasny/ciemny zapisywany lokalnie.
