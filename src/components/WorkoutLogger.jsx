import { Plus, Save, Trash2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useWorkout } from '../context/WorkoutContext.jsx';

const today = () => new Date().toISOString().slice(0, 10);

const makeId = (prefix) => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `${prefix}-${crypto.randomUUID()}`;
  }

  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

const makeSet = () => ({
  id: makeId('set'),
  reps: 8,
  weight: 0,
});

const makeExerciseLog = (exercise) => ({
  exerciseId: exercise.id,
  name: exercise.name,
  muscleGroup: exercise.muscleGroup,
  sets: [makeSet()],
});

export default function WorkoutLogger({ onNavigate }) {
  const { exercises, plans, saveSession } = useWorkout();
  const [selectedPlanId, setSelectedPlanId] = useState(plans[0]?.id || '');
  const [date, setDate] = useState(today());
  const [notes, setNotes] = useState('');
  const [sessionExercises, setSessionExercises] = useState([]);
  const [extraExerciseId, setExtraExerciseId] = useState('');

  const selectedPlan = useMemo(
    () => plans.find((plan) => plan.id === selectedPlanId) || null,
    [plans, selectedPlanId],
  );

  const exercisesById = useMemo(
    () => Object.fromEntries(exercises.map((exercise) => [exercise.id, exercise])),
    [exercises],
  );

  const availableExtraExercises = exercises.filter(
    (exercise) => !sessionExercises.some((item) => item.exerciseId === exercise.id),
  );

  useEffect(() => {
    if (!selectedPlanId && plans.length > 0) {
      setSelectedPlanId(plans[0].id);
    }
  }, [plans, selectedPlanId]);

  useEffect(() => {
    if (!selectedPlan) {
      setSessionExercises([]);
      return;
    }

    const logs = selectedPlan.exerciseIds
      .map((id) => exercisesById[id])
      .filter(Boolean)
      .map(makeExerciseLog);

    setSessionExercises(logs);
  }, [exercisesById, selectedPlan]);

  const addSet = (exerciseId) => {
    setSessionExercises((current) =>
      current.map((exercise) =>
        exercise.exerciseId === exerciseId
          ? { ...exercise, sets: [...exercise.sets, makeSet()] }
          : exercise,
      ),
    );
  };

  const removeSet = (exerciseId, setId) => {
    setSessionExercises((current) =>
      current.map((exercise) =>
        exercise.exerciseId === exerciseId
          ? {
              ...exercise,
              sets:
                exercise.sets.length > 1
                  ? exercise.sets.filter((set) => set.id !== setId)
                  : exercise.sets,
            }
          : exercise,
      ),
    );
  };

  const updateSet = (exerciseId, setId, field, value) => {
    setSessionExercises((current) =>
      current.map((exercise) =>
        exercise.exerciseId === exerciseId
          ? {
              ...exercise,
              sets: exercise.sets.map((set) =>
                set.id === setId ? { ...set, [field]: value } : set,
              ),
            }
          : exercise,
      ),
    );
  };

  const addExtraExercise = () => {
    const exercise = exercisesById[extraExerciseId];
    if (!exercise) return;

    setSessionExercises((current) => [...current, makeExerciseLog(exercise)]);
    setExtraExerciseId('');
  };

  const removeExerciseFromSession = (exerciseId) => {
    setSessionExercises((current) => current.filter((exercise) => exercise.exerciseId !== exerciseId));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!selectedPlan || sessionExercises.length === 0) return;

    const normalizedExercises = sessionExercises
      .map((exercise) => ({
        ...exercise,
        sets: exercise.sets
          .map((set) => ({
            id: set.id,
            reps: Number(set.reps),
            weight: Number(set.weight),
          }))
          .filter((set) => set.reps > 0 && set.weight >= 0),
      }))
      .filter((exercise) => exercise.sets.length > 0);

    if (normalizedExercises.length === 0) return;

    saveSession({
      date,
      planId: selectedPlan.id,
      planName: selectedPlan.name,
      notes,
      exercises: normalizedExercises,
    });

    setNotes('');
    onNavigate('history');
  };

  if (plans.length === 0) {
    return (
      <section className="panel centered-panel">
        <h2>Brak planow treningowych</h2>
        <button className="primary-button" onClick={() => onNavigate('plans')} type="button">
          <Plus size={18} />
          Utworz plan
        </button>
      </section>
    );
  }

  return (
    <form className="logger" onSubmit={handleSubmit}>
      <section className="panel logger__setup">
        <div className="form-grid">
          <label>
            <span>Data</span>
            <input onChange={(event) => setDate(event.target.value)} type="date" value={date} />
          </label>

          <label>
            <span>Plan</span>
            <select onChange={(event) => setSelectedPlanId(event.target.value)} value={selectedPlanId}>
              {plans.map((plan) => (
                <option key={plan.id} value={plan.id}>
                  {plan.name}
                </option>
              ))}
            </select>
          </label>

          <label className="form-grid__full">
            <span>Notatki</span>
            <textarea
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Opcjonalnie"
              rows="3"
              value={notes}
            />
          </label>
        </div>
      </section>

      <section className="logger__exercises">
        {sessionExercises.map((exercise) => (
          <article className="exercise-log panel" key={exercise.exerciseId}>
            <div className="exercise-log__header">
              <div>
                <strong>{exercise.name}</strong>
                <span>{exercise.muscleGroup}</span>
              </div>
              <button
                className="icon-button danger"
                onClick={() => removeExerciseFromSession(exercise.exerciseId)}
                title="Usun z sesji"
                type="button"
              >
                <Trash2 size={17} />
              </button>
            </div>

            <div className="sets-table" role="table" aria-label={`Serie: ${exercise.name}`}>
              <div className="sets-table__head" role="row">
                <span>Seria</span>
                <span>Powt.</span>
                <span>Ciezar</span>
                <span />
              </div>

              {exercise.sets.map((set, index) => (
                <div className="sets-table__row" key={set.id} role="row">
                  <span>{index + 1}</span>
                  <input
                    min="1"
                    onChange={(event) =>
                      updateSet(exercise.exerciseId, set.id, 'reps', event.target.value)
                    }
                    type="number"
                    value={set.reps}
                  />
                  <input
                    min="0"
                    onChange={(event) =>
                      updateSet(exercise.exerciseId, set.id, 'weight', event.target.value)
                    }
                    step="0.5"
                    type="number"
                    value={set.weight}
                  />
                  <button
                    className="icon-button"
                    onClick={() => removeSet(exercise.exerciseId, set.id)}
                    title="Usun serie"
                    type="button"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>

            <button className="ghost-button" onClick={() => addSet(exercise.exerciseId)} type="button">
              <Plus size={17} />
              Dodaj serie
            </button>
          </article>
        ))}
      </section>

      <section className="panel session-footer">
        <div className="extra-exercise">
          <select
            onChange={(event) => setExtraExerciseId(event.target.value)}
            value={extraExerciseId}
          >
            <option value="">Dodaj cwiczenie do sesji</option>
            {availableExtraExercises.map((exercise) => (
              <option key={exercise.id} value={exercise.id}>
                {exercise.name}
              </option>
            ))}
          </select>
          <button
            className="ghost-button"
            disabled={!extraExerciseId}
            onClick={addExtraExercise}
            type="button"
          >
            <Plus size={17} />
            Dodaj
          </button>
        </div>

        <button className="primary-button" disabled={sessionExercises.length === 0} type="submit">
          <Save size={18} />
          Zapisz trening
        </button>
      </section>
    </form>
  );
}
