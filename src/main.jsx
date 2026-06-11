import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { WorkoutProvider } from './context/WorkoutContext.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <WorkoutProvider>
      <App />
    </WorkoutProvider>
  </React.StrictMode>,
);
