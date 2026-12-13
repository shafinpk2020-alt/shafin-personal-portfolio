import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles/theme.css';
import './styles/immersive.css';
import App from './App';
import { applyMotion, initialMotion } from './lib/motion';

applyMotion(initialMotion());

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
