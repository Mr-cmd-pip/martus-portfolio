import { createElement, StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { MotionConfig } from 'framer-motion';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';
import { siteData } from './data/portfolio.js';
import { headElements, pageMeta } from './seo.js';

/** Runs once per route at build time. Links listed here are prerendered too (home plus one page per project). */
export function prerender({ url }) {
  const path = url.split('?')[0].split('#')[0] || '/';
  const app = createElement(
    StrictMode,
    null,
    createElement(
      MotionConfig,
      { reducedMotion: 'user' },
      createElement(StaticRouter, { location: path }, createElement(App))
    )
  );
  const meta = pageMeta(path);
  return {
    html: renderToString(app),
    links: new Set(['/', ...siteData.projects.map((p) => `/work/${p.id}`)]),
    head: { lang: 'en', title: meta.title, elements: new Set(headElements(meta)) },
  };
}
