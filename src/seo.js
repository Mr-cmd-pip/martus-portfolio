import { siteData } from './data/portfolio';

export const SITE = 'https://martus-portfolio.vercel.app';
const OG_IMAGE = `${SITE}/og-preview.png`;

const HOME = {
  title: 'Matthew Rimar Martus — UI/UX Designer, Front-end Developer & Project Management',
  description:
    'Portfolio of Matthew Rimar Martus, a fourth-year BS Information Technology student at Cebu Institute of Technology – University. Open to internships and freelance work.',
};

/** Title, description and canonical path for a route. Unknown paths get the home text and noindex-style 404 title. */
export function pageMeta(path = '/') {
  const m = path.match(/^\/work\/([^/]+)\/?$/);
  if (m) {
    const p = siteData.projects.find((x) => x.id === m[1]);
    if (p) return { title: `${p.title} — Case study | Matthew Rimar Martus`, description: p.description, path: `/work/${p.id}`, image: `${SITE}/images/og/${p.id}.jpg` };
  }
  if (path === '/' || path === '') return { ...HOME, path: '/' };
  return { title: 'Page not found | Matthew Rimar Martus', description: HOME.description, path };
}

/** Head tags that change per page. Same list is used at build time (prerender) and on the client (route changes). */
export function headElements(meta) {
  const image = meta.image ?? OG_IMAGE;
  const url = `${SITE}${meta.path === '/' ? '/' : meta.path}`;
  return [
    { type: 'meta', props: { name: 'description', content: meta.description } },
    { type: 'link', props: { rel: 'canonical', href: url } },
    { type: 'meta', props: { property: 'og:title', content: meta.title } },
    { type: 'meta', props: { property: 'og:description', content: meta.description } },
    { type: 'meta', props: { property: 'og:url', content: url } },
    { type: 'meta', props: { property: 'og:image', content: image } },
    { type: 'meta', props: { name: 'twitter:title', content: meta.title } },
    { type: 'meta', props: { name: 'twitter:description', content: meta.description } },
    { type: 'meta', props: { name: 'twitter:image', content: image } },
  ];
}

/** Client-side: update the tags the prerender wrote. */
export function applyMeta(meta) {
  document.title = meta.title;
  for (const { type, props } of headElements(meta)) {
    const key = props.name ? `name="${props.name}"` : props.property ? `property="${props.property}"` : `rel="${props.rel}"`;
    let el = document.head.querySelector(`${type}[${key}]`);
    if (!el) {
      el = document.createElement(type);
      Object.entries(props).forEach(([k, v]) => el.setAttribute(k, v));
      document.head.appendChild(el);
    } else {
      el.setAttribute(type === 'link' ? 'href' : 'content', props.href ?? props.content);
    }
  }
}
