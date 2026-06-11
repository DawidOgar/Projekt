import { ClipboardList, Plus, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useWorkout } from '../context/WorkoutContext.jsx';

const emptyForm = {
  name: '',
  description: '',
  exerciseIds: [],
};

export default function PlansManager({ onNavigate }) {
  const { exercises, plans, addPlan, deletePlan } = useWorkout();
  const [form, setForm] = useState(emptyForm);

  const exercisesById = useMemo(
    () => Object.fromEntries(exercises.map((exercise) => [exercise.id, exercise])),
    [exercises],
  );

  const updateForm = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const toggleExercise = (exerciseId) => {
    setForm((current) => {
      const exists = current.exerciseIds.includes(exerciseId);
      return {
        ...current,
        exerciseIds: exists
          ? current.exerciseIds.filter((id) => id !== exerciseId)
          : [...current.exerciseIds, exerciseId],
      };
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || form.exerciseIds.length === 0) return;

    addPlan(form);
    setForm(emptyForm);
  };

  return (
    <div className="two-column">
      <section className="panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Plan</p>
            <h2>Nowy plan</h2>
          </div>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            <span>Nazwa</span>
            <input
              onChange={(event) => updateForm('name', event.target.value)}
              placeholder="np. Upper A"
              type="text"
              value={form.name}
            />
          </label>

          <label>
            <span>Opis</span>
            <input
              onChange={(event) => updateForm('description', event.target.value)}
              placeholder="Cel lub zakres"
              type="text"
              value={form.description}
            />
          </label>

          <fieldset className="form-grid__full choice-fieldset">
            <legend>Cwiczenia</legend>
            {exercises.length > 0 ? (
              <div className="choice-grid">
                {exercises.map((exercise) => (
                  <label className="choice-pill" key={exercise.id}>
                    <input
                      checked={form.exerciseIds.includes(exercise.id)}
                      onChange={() => toggleExercise(exercise.id)}
                      type="checkbox"
                    />
                    <span>{exercise.name}</span>
                  </label>
                ))}
              </div>
            ) : (
              <button className="ghost-button" onClick={() => onNavigate('exercises')} type="button">
                <Plus size={17} />
                Dodaj cwiczenie
              </button>
            )}
          </fieldset>

          <button
            className="primary-button form-grid__full"
            disabled={!form.name.trim() || form.exerciseIds.length === 0}
            type="submit"
          >
            <Plus size={18} />
            Utworz plan
          </button>
        </form>
      </section>

      <section className="panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{plans.length} aktywnych</p>
            <h2>Plany treningowe</h2>
          </div>
        </div>

        <div className="card-list">
          {plans.map((plan) => (
            <article className="item-card plan-card" key={plan.id}>
              <div>
                <div className="item-card__title">
                  <strong>{plan.name}</strong>
                  <span>
                    <ClipboardList size={14} /> {plan.exerciseIds.length}
                  </span>
                </div>
                {plan.description && <p>{plan.description}</p>}
                <div className="tag-row">
                  {plan.exerciseIds.map((id) => {
                    const exercise = exercisesById[id];
                    return exercise ? <span key={id}>{exercise.name}</span> : null;
                  })}
                </div>
              </div>
              <button
                className="icon-button danger"
                onClick={() => deletePlan(plan.id)}
                title="Usun plan"
                type="button"
              >
                <Trash2 size={17} />
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
