import { siteData } from '../data/portfolio';
import NavAnchor from './NavAnchor';

export default function Footer() {
  return (
    <footer className="border-t border-line py-4">
      <div className="page flex flex-wrap items-center justify-between gap-x-4">
        <p className="t-label-sm text-muted">© {new Date().getFullYear()} {siteData.brand.name}</p>
        <NavAnchor href="/" className="t-label inline-flex min-h-11 items-center gap-1.5"><span className="link-u">Back to top</span> <span aria-hidden="true">↑</span></NavAnchor>
      </div>
    </footer>
  );
}
