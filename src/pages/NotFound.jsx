import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="page flex flex-col items-start gap-6 py-24">
      <p className="t-label text-muted">404</p>
      <h1 className="t-h1">Page not found.</h1>
      <p className="t-lg max-w-[32rem] text-muted">That link doesn't lead anywhere. The projects are on the home page.</p>
      <Link to="/" className="inline-flex min-h-12 items-center border border-ink px-6 font-medium">Back home</Link>
    </section>
  );
}
