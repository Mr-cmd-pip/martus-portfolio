import { createElement, StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { MotionConfig } from 'framer-motion';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';
import { siteData } from './data/portfolio.js';
import { headElements, pageMeta } from './seo.js';
import { loadCaseStudy } from './pages/CaseStudyRoute.jsx';
import geist500 from '@fontsource/geist/files/geist-latin-500-normal.woff2?url';
import inter400 from '@fontsource/inter/files/inter-latin-400-normal.woff2?url';

/** Runs once per route at build time. Links listed here are prerendered too (home plus one page per project). */
export async function prerender({ url }) {
  await loadCaseStudy();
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
    head: {
      lang: 'en',
      title: meta.title,
      // The two faces the first screen needs, fetched before the stylesheet asks for them
      elements: new Set([...[geist500, inter400].map((href) => ({ type: 'link', props: { rel: 'preload', as: 'font', type: 'font/woff2', href, crossorigin: '' } })), ...headElements(meta)]),
    },
  };
}
