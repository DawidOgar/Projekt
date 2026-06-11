import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { Moon, RotateCcw, Sun } from 'lucide-react';
import Dashboard from './components/Dashboard.jsx';
import ExerciseManager from './components/ExerciseManager.jsx';
import History from './components/History.jsx';
import Navigation from './components/Navigation.jsx';
import PlansManager from './components/PlansManager.jsx';
import WorkoutLogger from './components/WorkoutLogger.jsx';
import { useWorkout } from './context/WorkoutContext.jsx';

const Progress = lazy(() => import('./components/Progress.jsx'));

const views = {
  dashboard: Dashboard,
  log: WorkoutLogger,
  history: History,
  progress: Progress,
  plans: PlansManager,
  exercises: ExerciseManager,
};

export default function App() {
  const { settings, setTheme, resetDemoData } = useWorkout();
  const [activeView, setActiveView] = useState('dashboard');
  const ActiveView = useMemo(() => views[activeView] || Dashboard, [activeView]);
  const isDark = settings.theme === 'dark';

  useEffect(() => {
    document.documentElement.dataset.theme = settings.theme;
  }, [settings.theme]);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand__mark">ST</span>
          <div>
            <strong>Strength Tracker</strong>
            <small>Training log</small>
          </div>
        </div>
        <Navigation activeView={activeView} onChange={setActiveView} placement="sidebar" />
      </aside>

      <div className="main-shell">
        <header className="topbar">
          <div>
            <p className="eyebrow">Logger treningow silowych</p>
            <h1>{getViewTitle(activeView)}</h1>
          </div>
          <div className="topbar__actions">
            <button
              className="icon-button"
              onClick={resetDemoData}
              title="Przywroc dane demo"
              type="button"
            >
              <RotateCcw size={18} />
            </button>
            <button
              className="icon-button"
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              title={isDark ? 'Tryb jasny' : 'Tryb ciemny'}
              type="button"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </header>

        <main className="content">
          <Suspense
            fallback={
              <section className="panel centered-panel">
                <p>Ladowanie</p>
              </section>
            }
          >
            <ActiveView onNavigate={setActiveView} />
          </Suspense>
        </main>
      </div>
    </div>
  );
}

function getViewTitle(view) {
  const titles = {
    dashboard: 'Dashboard',
    log: 'Start trening',
    history: 'Historia',
    progress: 'Progres',
    plans: 'Plany treningowe',
    exercises: 'Cwiczenia',
  };

  return titles[view] || 'Dashboard';
}
