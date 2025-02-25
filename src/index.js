import React from 'react';
import { createRoot } from 'react-dom/client'; // Utilisez createRoot
import App from './App';

// Créez un root pour votre application
const container = document.getElementById('root');
const root = createRoot(container);

// Rendu de l'application
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);