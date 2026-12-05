import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const rootEl = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// La home viene prerenderizada (SEO) y se hidrata. Las demás rutas (/privacidad,
// /terminos) reciben ese mismo HTML por el rewrite de Vercel, así que se limpia
// y se renderiza desde cero para evitar errores de hidratación.
if (window.location.pathname === '/' && rootEl.hasChildNodes()) {
  hydrateRoot(rootEl, app);
} else {
  rootEl.innerHTML = '';
  createRoot(rootEl).render(app);
}
