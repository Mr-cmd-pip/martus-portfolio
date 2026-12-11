import { useRef, useState } from 'react';
import { siteData } from '../data/portfolio';

const inputCls = 'min-h-12 w-full border border-control bg-bg px-4 py-3 text-ink placeholder:text-muted focus:border-ink aria-[invalid=true]:border-danger';

function Field({ id, label, error, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="t-label">{label}</label>
      {children}
      {error && <p id={`${id}-err`} className="t-base text-danger">{error}</p>}
    </div>
  );
}

/** Posts to /api/contact. Errors come back per field; status is announced through role=status / role=alert. */
export default function ContactForm() {
  const [state, setState] = useState({ phase: 'idle', error: '', fields: {} });
  const opened = useRef(Date.now());
  const { phase, error, fields } = state;

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState({ phase: 'sending', error: '', fields: {} });
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, t: opened.current }),
      });
      const json = await r.json().catch(() => ({}));
      if (r.ok && json.ok) {
        form.reset();
        setState({ phase: 'sent', error: '', fields: {} });
      } else {
        setState({ phase: 'error', error: json.error ?? 'Something went wrong. Please email me directly.', fields: json.fields ?? {} });
        const first = Object.keys(json.fields ?? {})[0];
        if (first) form.elements[first]?.focus();
      }
    } catch {
      setState({ phase: 'error', error: 'Network problem. Please try again or email me directly.', fields: {} });
    }
  };

  if (phase === 'sent') {
    return (
      <div role="status" className="flex flex-col gap-3 border border-ok p-6">
        <p className="t-h3">Message sent.</p>
        <p className="t-base text-muted">Thanks. I'll reply to the email you gave.</p>
        <button type="button" onClick={() => setState({ phase: 'idle', error: '', fields: {} })} className="t-label min-h-11 self-start underline underline-offset-4">Send another</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6" aria-label="Contact form">
      <Field id="name" label="Name" error={fields.name}>
        <input id="name" name="name" autoComplete="name" required maxLength={100} aria-invalid={!!fields.name} aria-describedby={fields.name ? 'name-err' : undefined} className={inputCls} />
      </Field>
      <Field id="email" label="Email" error={fields.email}>
        <input id="email" name="email" type="email" autoComplete="email" required maxLength={200} aria-invalid={!!fields.email} aria-describedby={fields.email ? 'email-err' : undefined} className={inputCls} />
      </Field>
      <Field id="message" label="Message" error={fields.message}>
        <textarea id="message" name="message" rows={6} required maxLength={4000} aria-invalid={!!fields.message} aria-describedby={fields.message ? 'message-err' : undefined} className={`${inputCls} resize-y`} />
      </Field>
      {/* Honeypot: hidden from people and assistive tech, bots fill it */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {phase === 'error' && (
        <p role="alert" className="t-base border border-danger p-4 text-danger">
          {error} <a className="underline underline-offset-4" href={`mailto:${siteData.contact.email}`}>Email directly</a>
        </p>
      )}
      <button type="submit" disabled={phase === 'sending'} className="t-label min-h-12 self-start border border-inverse bg-inverse px-8 text-on-inverse transition-opacity duration-150 disabled:opacity-60 sm:min-w-48">
        {phase === 'sending' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}
