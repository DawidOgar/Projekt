import { Activity, CalendarCheck, Dumbbell, Layers3, TrendingUp } from 'lucide-react';
import { useWorkout } from '../context/WorkoutContext.jsx';
import {
  formatDate,
  getExerciseSummary,
  getLastSession,
  getSessionSetCount,
  getSessionVolume,
} from '../utils/stats.js';
import StatCard from './StatCard.jsx';

export default function Dashboard({ onNavigate }) {
  const { exercises, plans, sessions } = useWorkout();
  const lastSession = getLastSession(sessions);
  const topLifts = exercises
    .map((exercise) => ({
      ...exercise,
      maxWeight: getExerciseSummary(sessions, exercise.id).maxWeight,
    }))
    .filter((exercise) => exercise.maxWeight > 0)
    .sort((a, b) => b.maxWeight - a.maxWeight)
    .slice(0, 3);

  return (
    <div className="dashboard-grid">
      <section className="hero-panel">
        <div>
          <p className="eyebrow">Ostatni trening</p>
          {lastSession ? (
            <>
              <h2>{lastSession.planName}</h2>
              <p className="muted">
                {formatDate(lastSession.date)} · {getSessionSetCount(lastSession)} serii ·{' '}
                {Math.round(getSessionVolume(lastSession)).toLocaleString('pl-PL')} kg objetosci
              </p>
            </>
          ) : (
            <>
              <h2>Brak zapisanych sesji</h2>
              <p className="muted">Pierwszy trening czeka na zapis.</p>
            </>
          )}
        </div>
        <button className="primary-button" onClick={() => onNavigate('log')} type="button">
          <Dumbbell size={18} />
          Start trening
        </button>
      </section>

      <div className="stats-grid">
        <StatCard icon={Dumbbell} label="Cwiczenia" value={exercises.length} helper="w bibliotece" />
        <StatCard icon={Layers3} label="Plany" value={plans.length} helper="aktywnych" tone="green" />
        <StatCard
          icon={CalendarCheck}
          label="Sesje"
          value={sessions.length}
          helper="zapisanych"
          tone="amber"
        />
        <StatCard
          icon={Activity}
          label="Serie"
          value={sessions.reduce((sum, session) => sum + getSessionSetCount(session), 0)}
          helper="laczenie"
          tone="red"
        />
      </div>

      <section className="panel dashboard-panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Top lifts</p>
            <h2>Najlepsze ciezary</h2>
          </div>
          <button className="ghost-button" onClick={() => onNavigate('progress')} type="button">
            <TrendingUp size={17} />
            Progres
          </button>
        </div>

        {topLifts.length > 0 ? (
          <div className="compact-list">
            {topLifts.map((exercise) => (
              <article className="compact-row" key={exercise.id}>
                <div>
                  <strong>{exercise.name}</strong>
                  <span>{exercise.muscleGroup}</span>
                </div>
                <b>{exercise.maxWeight} kg</b>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>Brak danych progresu.</p>
          </div>
        )}
      </section>
    </div>
  );
}
