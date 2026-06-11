import { Activity, CalendarCheck, Dumbbell, TrendingUp } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useWorkout } from '../context/WorkoutContext.jsx';
import { formatDate, getExerciseSummary } from '../utils/stats.js';
import StatCard from './StatCard.jsx';

export default function Progress() {
  const { exercises, sessions } = useWorkout();
  const [selectedExerciseId, setSelectedExerciseId] = useState(exercises[0]?.id || '');

  useEffect(() => {
    if (!selectedExerciseId && exercises.length > 0) {
      setSelectedExerciseId(exercises[0].id);
    }
  }, [exercises, selectedExerciseId]);

  const selectedExercise = exercises.find((exercise) => exercise.id === selectedExerciseId) || null;

  const summary = useMemo(
    () => getExerciseSummary(sessions, selectedExerciseId),
    [selectedExerciseId, sessions],
  );

  if (exercises.length === 0) {
    return (
      <section className="panel centered-panel">
        <h2>Brak cwiczen</h2>
      </section>
    );
  }

  return (
    <div className="progress-view">
      <section className="panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Analiza</p>
            <h2>{selectedExercise?.name || 'Progres'}</h2>
          </div>
          <label className="select-inline">
            <span>Cwiczenie</span>
            <select
              onChange={(event) => setSelectedExerciseId(event.target.value)}
              value={selectedExerciseId}
            >
              {exercises.map((exercise) => (
                <option key={exercise.id} value={exercise.id}>
                  {exercise.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="stats-grid stats-grid--three">
          <StatCard icon={Dumbbell} label="Max ciezar" value={`${summary.maxWeight} kg`} />
          <StatCard
            icon={CalendarCheck}
            label="Ostatni trening"
            value={summary.lastEntry ? formatDate(summary.lastEntry.date) : '-'}
            tone="green"
          />
          <StatCard
            icon={Activity}
            label="Objetosc"
            value={`${Math.round(summary.totalVolume).toLocaleString('pl-PL')} kg`}
            tone="amber"
          />
        </div>
      </section>

      <section className="panel chart-panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Trend</p>
            <h2>Ciezar i objetosc</h2>
          </div>
          <TrendingUp size={20} />
        </div>

        {summary.entries.length > 0 ? (
          <div className="chart-wrap">
            <ResponsiveContainer height={310} width="100%">
              <ComposedChart data={summary.entries} margin={{ top: 10, right: 12, bottom: 0, left: 0 }}>
                <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="4 4" />
                <XAxis dataKey="label" stroke="var(--muted)" tickLine={false} />
                <YAxis stroke="var(--muted)" tickLine={false} />
                <Tooltip
                  contentStyle={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    color: 'var(--text)',
                  }}
                />
                <Bar dataKey="volume" fill="var(--accent-soft)" name="Objetosc" radius={[4, 4, 0, 0]} />
                <Line
                  dataKey="maxWeight"
                  dot={{ r: 4 }}
                  name="Max ciezar"
                  stroke="var(--accent)"
                  strokeWidth={3}
                  type="monotone"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="empty-state">
            <p>Brak wpisow dla tego cwiczenia.</p>
          </div>
        )}
      </section>
    </div>
  );
}
