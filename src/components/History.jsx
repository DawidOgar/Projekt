import { ChevronDown, ChevronUp, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useWorkout } from '../context/WorkoutContext.jsx';
import { formatDate, getSessionSetCount, getSessionVolume } from '../utils/stats.js';

export default function History() {
  const { sessions, deleteSession } = useWorkout();
  const [sortOrder, setSortOrder] = useState('desc');
  const [openSessionId, setOpenSessionId] = useState(null);

  const sortedSessions = useMemo(() => {
    return [...sessions].sort((a, b) => {
      const result = new Date(a.date) - new Date(b.date);
      return sortOrder === 'asc' ? result : -result;
    });
  }, [sessions, sortOrder]);

  if (sessions.length === 0) {
    return (
      <section className="panel centered-panel">
        <h2>Brak historii</h2>
      </section>
    );
  }

  return (
    <section className="panel history">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{sessions.length} sesji</p>
          <h2>Historia treningow</h2>
        </div>
        <button
          className="ghost-button"
          onClick={() => setSortOrder((current) => (current === 'desc' ? 'asc' : 'desc'))}
          type="button"
        >
          {sortOrder === 'desc' ? <ChevronDown size={17} /> : <ChevronUp size={17} />}
          Data
        </button>
      </div>

      <div className="timeline">
        {sortedSessions.map((session) => {
          const isOpen = openSessionId === session.id;

          return (
            <article className="history-card" key={session.id}>
              <button
                className="history-card__summary"
                onClick={() => setOpenSessionId(isOpen ? null : session.id)}
                type="button"
              >
                <div>
                  <strong>{session.planName}</strong>
                  <span>{formatDate(session.date)}</span>
                </div>
                <div className="history-card__stats">
                  <span>{getSessionSetCount(session)} serii</span>
                  <span>{Math.round(getSessionVolume(session)).toLocaleString('pl-PL')} kg</span>
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>
              </button>

              {isOpen && (
                <div className="history-card__details">
                  {session.notes && <p className="note">{session.notes}</p>}
                  {session.exercises.map((exercise) => (
                    <div className="history-exercise" key={exercise.exerciseId}>
                      <div>
                        <strong>{exercise.name}</strong>
                        <span>{exercise.muscleGroup}</span>
                      </div>
                      <div className="set-chip-row">
                        {exercise.sets.map((set, index) => (
                          <span key={set.id}>
                            {index + 1}. {set.reps} x {set.weight} kg
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                  <button
                    className="ghost-button danger-text"
                    onClick={() => deleteSession(session.id)}
                    type="button"
                  >
                    <Trash2 size={17} />
                    Usun sesje
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
