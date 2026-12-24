import { useEffect, useState } from 'react';

// The case-study page and its long-form text are their own chunk. React.lazy would prerender a fallback,
// so the module is awaited instead: by prerender.js at build time and by main.jsx before hydrating a /work page.
let Page;
export const loadCaseStudy = () => import('./CaseStudy').then((m) => { Page = m.default; });

export default function CaseStudyRoute() {
  const [, setReady] = useState(Boolean(Page));
  useEffect(() => { if (!Page) loadCaseStudy().then(() => setReady(true)); }, []);
  return Page ? <Page /> : <div className="min-h-screen" />;
}
