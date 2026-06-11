export const formatDate = (dateValue) =>
  new Intl.DateTimeFormat('pl-PL', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(dateValue));

export const toNumber = (value) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
};

export const getSessionVolume = (session) =>
  session.exercises.reduce((sessionTotal, exercise) => {
    const exerciseTotal = exercise.sets.reduce(
      (sum, set) => sum + toNumber(set.reps) * toNumber(set.weight),
      0,
    );
    return sessionTotal + exerciseTotal;
  }, 0);

export const getSessionSetCount = (session) =>
  session.exercises.reduce((total, exercise) => total + exercise.sets.length, 0);

export const getLastSession = (sessions) =>
  [...sessions].sort((a, b) => new Date(b.date) - new Date(a.date))[0] || null;

export const getExerciseProgress = (sessions, exerciseId) => {
  const entries = [];

  sessions.forEach((session) => {
    const exercise = session.exercises.find((item) => item.exerciseId === exerciseId);
    if (!exercise) return;

    const maxWeight = Math.max(...exercise.sets.map((set) => toNumber(set.weight)), 0);
    const volume = exercise.sets.reduce(
      (sum, set) => sum + toNumber(set.reps) * toNumber(set.weight),
      0,
    );

    entries.push({
      sessionId: session.id,
      date: session.date,
      label: formatDate(session.date),
      maxWeight,
      volume,
      sets: exercise.sets.length,
    });
  });

  entries.sort((a, b) => new Date(a.date) - new Date(b.date));

  return entries;
};

export const getExerciseSummary = (sessions, exerciseId) => {
  const entries = getExerciseProgress(sessions, exerciseId);
  const maxWeight = entries.reduce((best, entry) => Math.max(best, entry.maxWeight), 0);
  const lastEntry = entries.at(-1) || null;
  const totalVolume = entries.reduce((total, entry) => total + entry.volume, 0);

  return {
    entries,
    maxWeight,
    lastEntry,
    totalVolume,
  };
};
