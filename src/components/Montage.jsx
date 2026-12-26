import { useEffect, useState } from 'react';
import { usePlayInView, useSite } from '../hooks';
import { montages } from '../site';
import PauseButton from './PauseButton';

const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key]);
const two = (number) => String(number).padStart(2, '0');
/** Timecode as an editor reads it: seconds and frames, at 25 frames per second. */
const timecode = (time) => `${two(Math.floor(time + 0.001))}:${two(Math.floor(((time + 0.001) % 1) * 25))}`;

/** The real edit of a film on a timeline. Dragging moves through the footage shot by shot. */
export default function Montage({ id }) {
  const { t } = useSite();
  const m = t.montage;
  const { video: src, poster, strip, cuts, duration } = montages[id];
  const [video, toggle, hold] = usePlayInView(0.5);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const shot = cuts.filter((cut) => cut <= time + 0.02).length;
  const shotLabel = fill(m.shot, { n: shot, total: cuts.length });

  useEffect(() => {
    if (!playing) return undefined;
    let frame;
    const follow = () => {
      if (video.current) setTime(Math.min(video.current.currentTime, duration));
      frame = requestAnimationFrame(follow);
    };
    frame = requestAnimationFrame(follow);
    return () => cancelAnimationFrame(frame);
  }, [playing, video, duration]);

  const seek = (event) => {
    const next = Number(event.target.value);
    hold();
    setTime(next);
    video.current.currentTime = next;
  };

  return (
    <section className="montage">
      <div className="montage-top">
        <div className="montage-text">
          <h2>{fill(m.title, { shots: cuts.length, seconds: Math.round(duration) })}</h2>
          <p>{m.text}</p>
        </div>
        <div className="montage-monitor">
          <video
            ref={video}
            src={src}
            poster={`/media/${poster}-1280.webp`}
            aria-label={m.alt}
            muted
            loop
            playsInline
            preload="none"
            onPlaying={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
          <PauseButton playing={playing} onClick={toggle} />
        </div>
      </div>
      <div className="timeline">
        <img src={strip} alt="" width="2400" height="180" loading="lazy" decoding="async" />
        <span className="timeline-head" style={{ left: `${(time / duration) * 100}%` }} />
        <input
          type="range"
          min="0"
          max={duration}
          step="0.04"
          value={time}
          onChange={seek}
          aria-label={m.range}
          aria-valuetext={`${shotLabel}, ${timecode(time)}`}
        />
      </div>
      <div className="montage-status">
        <span>{shotLabel}</span>
        <span>{timecode(time)}</span>
      </div>
    </section>
  );
}
