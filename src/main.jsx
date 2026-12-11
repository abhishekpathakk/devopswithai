import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';

const normalizePath = (p) => (p || '/').replace(/\/+$/, '') || '/';

function getPrerenderedCanonicalPath() {
  try {
    const canonicalHref = document
      .querySelector('link[rel="canonical"]')
      ?.getAttribute('href');
    if (!canonicalHref) return null;
    return normalizePath(new URL(canonicalHref, window.location.origin).pathname);
  } catch {
    return null;
  }
}

const rootEl = document.getElementById('root');
const appTree = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

const canonicalPath = getPrerenderedCanonicalPath();
const currentPath = normalizePath(window.location.pathname);

if (rootEl.hasChildNodes() && canonicalPath === currentPath) {
  hydrateRoot(rootEl, appTree);
} else {
  createRoot(rootEl).render(appTree);
}
