import { createContext, useContext, useMemo } from 'react';
import { createInitialData } from '../data/seedData.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

const STORAGE_KEY = 'strength-training-logger:v1';

const WorkoutContext = createContext(null);

const makeId = (prefix) => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `${prefix}-${crypto.randomUUID()}`;
  }

  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

const normalizeText = (value) => value.trim().replace(/\s+/g, ' ');

export function WorkoutProvider({ children }) {
  const [state, setState] = useLocalStorage(STORAGE_KEY, createInitialData());

  const actions = useMemo(
    () => ({
      addExercise(payload) {
        const exercise = {
          id: makeId('ex'),
          name: normalizeText(payload.name),
          muscleGroup: payload.muscleGroup,
          description: payload.description.trim(),
          createdAt: new Date().toISOString(),
        };

        setState((current) => ({
          ...current,
          exercises: [...current.exercises, exercise],
        }));
      },

      deleteExercise(exerciseId) {
        setState((current) => ({
          ...current,
          exercises: current.exercises.filter((exercise) => exercise.id !== exerciseId),
          plans: current.plans.map((plan) => ({
            ...plan,
            exerciseIds: plan.exerciseIds.filter((id) => id !== exerciseId),
          })),
        }));
      },

      addPlan(payload) {
        const plan = {
          id: makeId('plan'),
          name: normalizeText(payload.name),
          description: payload.description.trim(),
          exerciseIds: payload.exerciseIds,
          createdAt: new Date().toISOString(),
        };

        setState((current) => ({
          ...current,
          plans: [...current.plans, plan],
        }));
      },

      deletePlan(planId) {
        setState((current) => ({
          ...current,
          plans: current.plans.filter((plan) => plan.id !== planId),
        }));
      },

      saveSession(payload) {
        const session = {
          id: makeId('session'),
          date: payload.date,
          planId: payload.planId,
          planName: payload.planName,
          notes: payload.notes.trim(),
          exercises: payload.exercises,
          createdAt: new Date().toISOString(),
        };

        setState((current) => ({
          ...current,
          sessions: [...current.sessions, session],
        }));

        return session.id;
      },

      deleteSession(sessionId) {
        setState((current) => ({
          ...current,
          sessions: current.sessions.filter((session) => session.id !== sessionId),
        }));
      },

      setTheme(theme) {
        setState((current) => ({
          ...current,
          settings: {
            ...current.settings,
            theme,
          },
        }));
      },

      resetDemoData() {
        setState(createInitialData());
      },
    }),
    [setState],
  );

  const value = useMemo(
    () => ({
      ...state,
      ...actions,
    }),
    [actions, state],
  );

  return <WorkoutContext.Provider value={value}>{children}</WorkoutContext.Provider>;
}

export function useWorkout() {
  const context = useContext(WorkoutContext);

  if (!context) {
    throw new Error('useWorkout musi byc uzyty wewnatrz WorkoutProvider');
  }

  return context;
}
