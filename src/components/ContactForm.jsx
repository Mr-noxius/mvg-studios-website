import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSite } from '../hooks';
import { site } from '../site';

export default function ContactForm() {
  const { lang, t, to } = useSite();
  const c = t.contact;
  const [status, setStatus] = useState('idle');
  const [mailto, setMailto] = useState('');
  const [type, setType] = useState('');
  const result = useRef(null);

  // A link from the services page can carry the choice along: /contact?type=social
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('type');
    const item = t.services.items.find(({ id }) => id === wanted);
    if (item) setType(item.title);
  }, [t]);

  useEffect(() => {
    if (status === 'sent' || status === 'fallback') result.current?.focus();
  }, [status]);

  const asEmail = (data) => {
    const labels = { name: c.name, company: c.company, email: c.email, phone: c.phone, type: c.type, date: c.date, budget: c.budget };
    const lines = Object.entries(labels).filter(([key]) => data[key]).map(([key, label]) => `${label}: ${data[key]}`);
    const body = [...lines, '', data.message].join('\n');
    return `mailto:${site.email}?subject=${encodeURIComponent(`${c.subject}: ${data.type}`)}&body=${encodeURIComponent(body)}`;
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, lang }),
        signal: AbortSignal.timeout(15000),
      });
      const answer = await response.json();
      if (!response.ok || answer.sent !== true) throw new Error(answer.error);
      setStatus('sent');
    } catch {
      setMailto(asEmail(data));
      setStatus('fallback');
    }
  };

  if (status === 'sent') {
    return (
      <div className="form-result" ref={result} tabIndex={-1} role="status">
        <h2>{c.sentTitle}</h2>
        <p>{c.sentText}</p>
      </div>
    );
  }

  const optional = <span className="optional">({c.optional})</span>;

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="name">{c.name}</label>
        <input id="name" name="name" autoComplete="name" required maxLength={100} />
      </div>
      <div className="field">
        <label htmlFor="company">{c.company} {optional}</label>
        <input id="company" name="company" autoComplete="organization" maxLength={120} />
      </div>
      <div className="field">
        <label htmlFor="email">{c.email}</label>
        <input id="email" name="email" type="email" autoComplete="email" required maxLength={254} />
      </div>
      <div className="field">
        <label htmlFor="phone">{c.phone} {optional}</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={40} />
      </div>
      <div className="field field-wide">
        <label htmlFor="type">{c.type}</label>
        <select id="type" name="type" required value={type} onChange={(event) => setType(event.target.value)}>
          <option value="" disabled>{c.choose}</option>
          {t.services.items.map(({ id, title }) => <option key={id}>{title}</option>)}
          <option>{c.unsure}</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="date">{c.date} {optional}</label>
        <input id="date" name="date" type="date" />
      </div>
      <div className="field">
        <label htmlFor="budget">{c.budget} {optional}</label>
        <select id="budget" name="budget" defaultValue={c.budgets[0]}>
          {c.budgets.map((option) => <option key={option}>{option}</option>)}
        </select>
      </div>
      <div className="field field-wide">
        <label htmlFor="message">{c.message}</label>
        <p className="hint" id="message-hint">{c.messageHint}</p>
        <textarea id="message" name="message" rows={6} required maxLength={5000} aria-describedby="message-hint" />
      </div>
      {/* Hidden from people; bots tend to fill it in. */}
      <div className="trap" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="form-end">
        <button type="submit" className="button button-dark" disabled={status === 'sending'}>
          {status === 'sending' ? c.sending : c.submit}
        </button>
        <p>{c.privacy} <Link to={to('privacy')}>{c.privacyLink}</Link>.</p>
      </div>
      {status === 'fallback' && (
        <div className="form-result field-wide" ref={result} tabIndex={-1} role="alert">
          <h2>{c.fallbackTitle}</h2>
          <p>{c.fallbackText}</p>
          <a className="button button-dark" href={mailto}>{c.fallbackButton}</a>
        </div>
      )}
    </form>
  );
}
