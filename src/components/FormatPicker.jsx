import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSite } from '../hooks';
import { site } from '../site';
import Still from './Still';

const SHOT = 16 / 9;
const SUBJECT = 67; // Where the person stands in the shot, in percent from the left.

/** Position of a crop inside the 16:9 shot, like the frame guides on a camera monitor. */
const guideFor = (ratio) => {
  const [x, y] = ratio.split(':').map(Number);
  const width = Math.min(100, (x / y / SHOT) * 100);
  const height = Math.min(100, (SHOT / (x / y)) * 100);
  const left = Math.min(Math.max(SUBJECT - width / 2, 0), 100 - width);
  return { width: `${width}%`, height: `${height}%`, left: `${left}%`, top: `${(100 - height) / 2}%` };
};

/** Pick a type of film; the guide moves to the format that goes with it. */
export default function FormatPicker() {
  const { t, to } = useSite();
  const { items } = t.services;
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <div className="formats">
      <div>
        <ul className="formats-list">
          {items.map((item, index) => (
            <li key={item.id}>
              <button type="button" aria-expanded={index === active} aria-controls={`format-${item.id}`} onClick={() => setActive(index)}>
                {item.title}
              </button>
              <p id={`format-${item.id}`} hidden={index !== active}>{item.short}</p>
            </li>
          ))}
        </ul>
        <Link className="text-link" to={to('services')}>{t.actions.allServices}</Link>
      </div>
      <div className="formats-shot">
        <Still name={site.guideImage} alt="" sizes="(min-width: 900px) 60vw, 100vw" />
        <div className="formats-guide" style={guideFor(current.ratio)}><span>{current.ratio}</span></div>
      </div>
    </div>
  );
}
