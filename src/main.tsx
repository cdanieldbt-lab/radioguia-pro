import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles.css';

// Registrar Service Worker para uso 100% offline en iPhone (salas plomadas sin señal)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Ignorar errores en entornos locales sin HTTPS
    });
  });
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
