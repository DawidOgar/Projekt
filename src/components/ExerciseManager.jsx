import { Plus, Search, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useWorkout } from '../context/WorkoutContext.jsx';
import { muscleGroups } from '../data/seedData.js';

const emptyForm = {
  name: '',
  muscleGroup: muscleGroups[0],
  description: '',
};

export default function ExerciseManager() {
  const { exercises, addExercise, deleteExercise } = useWorkout();
  const [form, setForm] = useState(emptyForm);
  const [query, setQuery] = useState('');

  const filteredExercises = useMemo(() => {
    const needle = query.toLowerCase().trim();
    if (!needle) return exercises;

    return exercises.filter(
      (exercise) =>
        exercise.name.toLowerCase().includes(needle) ||
        exercise.muscleGroup.toLowerCase().includes(needle),
    );
  }, [exercises, query]);

  const updateForm = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim()) return;

    addExercise(form);
    setForm(emptyForm);
  };

  return (
    <div className="two-column">
      <section className="panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Biblioteka</p>
            <h2>Nowe cwiczenie</h2>
          </div>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            <span>Nazwa</span>
            <input
              onChange={(event) => updateForm('name', event.target.value)}
              placeholder="np. Przysiad front"
              type="text"
              value={form.name}
            />
          </label>

          <label>
            <span>Grupa</span>
            <select
              onChange={(event) => updateForm('muscleGroup', event.target.value)}
              value={form.muscleGroup}
            >
              {muscleGroups.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>
          </label>

          <label className="form-grid__full">
            <span>Opis</span>
            <textarea
              onChange={(event) => updateForm('description', event.target.value)}
              placeholder="Tempo, ustawienie, wariant"
              rows="4"
              value={form.description}
            />
          </label>

          <button className="primary-button form-grid__full" type="submit">
            <Plus size={18} />
            Dodaj cwiczenie
          </button>
        </form>
      </section>

      <section className="panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{filteredExercises.length} pozycji</p>
            <h2>Cwiczenia</h2>
          </div>
        </div>

        <label className="search-field">
          <Search size={18} />
          <input
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Szukaj"
            type="search"
            value={query}
          />
        </label>

        <div className="card-list">
          {filteredExercises.map((exercise) => (
            <article className="item-card" key={exercise.id}>
              <div>
                <div className="item-card__title">
                  <strong>{exercise.name}</strong>
                  <span>{exercise.muscleGroup}</span>
                </div>
                {exercise.description && <p>{exercise.description}</p>}
              </div>
              <button
                className="icon-button danger"
                onClick={() => deleteExercise(exercise.id)}
                title="Usun cwiczenie"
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
