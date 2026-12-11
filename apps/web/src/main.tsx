import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App.tsx';
import { detectLocale, I18nProvider, readSaved } from './i18n/I18nProvider.tsx';
import { BASE, hrefFor } from './lib/routing.ts';
import './styles/tokens.css';
import './styles/global.css';

// Every other address says which language it is in.
if (window.location.pathname === BASE) {
  const locale = detectLocale(readSaved(), navigator.languages);
  if (locale !== 'en')
    window.history.replaceState(null, '', hrefFor({ name: 'home' }, locale));
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <App />
    </I18nProvider>
  </StrictMode>,
);
