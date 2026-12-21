import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// Si el enlace de recuperación del correo maestro cae en otra ruta
// (por ejemplo la Site URL de Supabase), llevarlo a la página de
// recuperación conservando el hash con la sesión temporal.
const recoveryHash = window.location.hash || '';
const recoveryParams = new URLSearchParams(recoveryHash.replace(/^#/, ''));
if (
  recoveryParams.get('type') === 'recovery' &&
  window.location.pathname !== '/zeply-core-v9x/recuperar'
) {
  window.location.replace(`/zeply-core-v9x/recuperar${recoveryHash}`);
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
