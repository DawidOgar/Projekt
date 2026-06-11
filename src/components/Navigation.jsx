import {
  BarChart3,
  CalendarDays,
  ClipboardList,
  Dumbbell,
  Home,
  ListChecks,
} from 'lucide-react';

const items = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'log', label: 'Trening', icon: Dumbbell },
  { id: 'history', label: 'Historia', icon: CalendarDays },
  { id: 'progress', label: 'Progres', icon: BarChart3 },
  { id: 'plans', label: 'Plany', icon: ClipboardList },
  { id: 'exercises', label: 'Cwiczenia', icon: ListChecks },
];

export default function Navigation({ activeView, onChange, placement = 'sidebar' }) {
  return (
    <nav className={`app-nav app-nav--${placement}`} aria-label="Glowne sekcje">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeView === item.id;

        return (
          <button
            className={isActive ? 'app-nav__item is-active' : 'app-nav__item'}
            key={item.id}
            onClick={() => onChange(item.id)}
            type="button"
          >
            <Icon size={18} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
