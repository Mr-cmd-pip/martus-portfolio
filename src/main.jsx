import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import { inject } from '@vercel/analytics';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { loadCaseStudy } from './pages/CaseStudyRoute';
import './index.css';
// Geist for headings, Inter for body, IBM Plex Mono for labels and metadata
import '@fontsource/geist/latin-500.css';
import '@fontsource/geist/latin-600.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';

const rootElement = document.getElementById('root');
const app = (
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </MotionConfig>
  </StrictMode>
);

const mount = () => (rootElement.hasChildNodes() ? hydrateRoot(rootElement, app) : createRoot(rootElement).render(app));
if (location.pathname.startsWith('/work/')) loadCaseStudy().then(mount);
else mount();

// Page views only, no cookies. Turn on Analytics in the Vercel project to start collecting.
inject();
