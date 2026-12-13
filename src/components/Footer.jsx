import { siteData } from '../data/portfolio';
import NavAnchor from './NavAnchor';

export default function Footer() {
  const { brand, footer, navLinks } = siteData;
  return (
    <footer className="border-t border-line pb-4 pt-12 md:pb-6 md:pt-16">
      <div className="page flex flex-col gap-12">
        <div className="grid-12 gap-y-10">
          <div className="col-span-4 flex flex-col gap-3 sm:col-span-6 md:col-span-4">
            <p className="t-h3">{brand.name}</p>
            <p className="t-base text-muted">{brand.location}</p>
            <ul className="t-base flex flex-col gap-1 text-muted">
              {footer.facts.map((f) => (
                <li key={f}>— {f}</li>
              ))}
            </ul>
          </div>
          <nav aria-label="Footer" className="col-span-4 sm:col-span-6 md:col-span-3">
            <p className="t-label mb-3 text-muted">Sitemap</p>
            <ul className="flex flex-col">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <NavAnchor href={l.href} className="inline-flex min-h-11 items-center"><span className="link-u">{l.label}</span></NavAnchor>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex flex-col gap-2 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <p className="t-label-sm text-muted">© {new Date().getFullYear()} {brand.name} · React, Vite, Tailwind</p>
          <NavAnchor href="/" className="inline-flex min-h-11 items-center font-medium"><span className="link-u">Back to top ↑</span></NavAnchor>
        </div>
      </div>
    </footer>
  );
}
