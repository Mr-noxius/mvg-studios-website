import { useState } from 'react';
import content from '../content.json';

const NEW_PROJECT = {
  title: 'Nieuw project', year: String(new Date().getFullYear()), youtubeId: '', video: '', published: '', duration: '', image: 'juichen', makers: '',
  nl: { kind: '', context: '', text: '', alt: '' },
  en: { kind: '', context: '', text: '', alt: '' },
};

function Field({ name, value, onChange }) {
  if (value !== null && typeof value === 'object') {
    const entries = Object.entries(value);
    const set = (key, next) => onChange(Array.isArray(value) ? value.map((v, i) => (String(i) === key ? next : v)) : { ...value, [key]: next });
    return (
      <details>
        <summary>{value.title || name}</summary>
        {entries.map(([key, child]) => <Field key={key} name={key} value={child} onChange={(next) => set(key, next)} />)}
      </details>
    );
  }
  const Tag = value.length > 70 ? 'textarea' : 'input';
  return (
    <label>
      {name}
      <Tag value={value} rows={Tag === 'textarea' ? 4 : undefined} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

export default function Editor() {
  const [data, setData] = useState(content);
  const [status, setStatus] = useState('');
  const set = (key) => (next) => setData((old) => ({ ...old, [key]: next }));

  const save = async () => {
    const response = await fetch('/api/save-content', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).catch(() => null);
    setStatus(response?.ok ? 'Opgeslagen in src/content.json' : 'Opslaan mislukt. Draait npm run dev nog?');
  };

  return (
    <div className="editor light">
      <h1>Inhoud bewerken</h1>
      <p>Alleen op je eigen computer. Opslaan past src/content.json aan; daarna commit en push je zelf.</p>
      {Object.keys(data).map((key) => <Field key={key} name={key} value={data[key]} onChange={set(key)} />)}
      <div className="actions">
        <button type="button" className="button button-dark" onClick={save}>Opslaan</button>
        <button type="button" onClick={() => set('projects')([...data.projects, { id: `project-${Date.now()}`, ...NEW_PROJECT }])}>Project toevoegen</button>
        <button type="button" onClick={() => set('projects')(data.projects.slice(0, -1))}>Laatste project verwijderen</button>
      </div>
      <p role="status">{status}</p>
    </div>
  );
}
