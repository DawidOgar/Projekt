const todayOffset = (offset) => {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date.toISOString().slice(0, 10);
};

export const muscleGroups = [
  'Klatka piersiowa',
  'Plecy',
  'Nogi',
  'Barki',
  'Ramiona',
  'Core',
  'Full body',
];

export const createInitialData = () => {
  const createdAt = new Date().toISOString();

  const exercises = [
    {
      id: 'ex-bench',
      name: 'Wyciskanie sztangi',
      muscleGroup: 'Klatka piersiowa',
      description: 'Lawka plaska, kontrolowane tempo i stabilne lopatki.',
      createdAt,
    },
    {
      id: 'ex-ohp',
      name: 'Wyciskanie zolnierskie',
      muscleGroup: 'Barki',
      description: 'Stojac, bez przeprostu w odcinku ledzwiowym.',
      createdAt,
    },
    {
      id: 'ex-squat',
      name: 'Przysiad',
      muscleGroup: 'Nogi',
      description: 'Pelny zakres ruchu dopasowany do mobilnosci.',
      createdAt,
    },
    {
      id: 'ex-deadlift',
      name: 'Martwy ciag',
      muscleGroup: 'Plecy',
      description: 'Neutralny kregoslup, mocne napiecie przed oderwaniem sztangi.',
      createdAt,
    },
    {
      id: 'ex-row',
      name: 'Wioslowanie sztanga',
      muscleGroup: 'Plecy',
      description: 'Ruch lokciem w tyl, bez szarpania tulowiem.',
      createdAt,
    },
    {
      id: 'ex-lunge',
      name: 'Wykroki',
      muscleGroup: 'Nogi',
      description: 'Stabilne kolano i rowny krok.',
      createdAt,
    },
  ];

  const plans = [
    {
      id: 'plan-push',
      name: 'Push',
      description: 'Klatka, barki i triceps.',
      exerciseIds: ['ex-bench', 'ex-ohp'],
      createdAt,
    },
    {
      id: 'plan-pull',
      name: 'Pull',
      description: 'Plecy i tylna tasma.',
      exerciseIds: ['ex-deadlift', 'ex-row'],
      createdAt,
    },
    {
      id: 'plan-legs',
      name: 'Legs',
      description: 'Ciezka praca nog.',
      exerciseIds: ['ex-squat', 'ex-lunge'],
      createdAt,
    },
  ];

  const sessions = [
    {
      id: 'session-demo-1',
      date: todayOffset(-7),
      planId: 'plan-push',
      planName: 'Push',
      notes: 'Dobry rytm, zostawiony zapas na kolejne serie.',
      createdAt,
      exercises: [
        {
          exerciseId: 'ex-bench',
          name: 'Wyciskanie sztangi',
          muscleGroup: 'Klatka piersiowa',
          sets: [
            { id: 'set-1', reps: 8, weight: 70 },
            { id: 'set-2', reps: 6, weight: 75 },
            { id: 'set-3', reps: 5, weight: 77.5 },
          ],
        },
        {
          exerciseId: 'ex-ohp',
          name: 'Wyciskanie zolnierskie',
          muscleGroup: 'Barki',
          sets: [
            { id: 'set-4', reps: 8, weight: 37.5 },
            { id: 'set-5', reps: 6, weight: 40 },
          ],
        },
      ],
    },
    {
      id: 'session-demo-2',
      date: todayOffset(-3),
      planId: 'plan-legs',
      planName: 'Legs',
      notes: '',
      createdAt,
      exercises: [
        {
          exerciseId: 'ex-squat',
          name: 'Przysiad',
          muscleGroup: 'Nogi',
          sets: [
            { id: 'set-6', reps: 6, weight: 95 },
            { id: 'set-7', reps: 5, weight: 100 },
            { id: 'set-8', reps: 5, weight: 102.5 },
          ],
        },
        {
          exerciseId: 'ex-lunge',
          name: 'Wykroki',
          muscleGroup: 'Nogi',
          sets: [
            { id: 'set-9', reps: 10, weight: 22.5 },
            { id: 'set-10', reps: 10, weight: 22.5 },
          ],
        },
      ],
    },
  ];

  return {
    exercises,
    plans,
    sessions,
    settings: {
      theme: 'dark',
    },
  };
};
