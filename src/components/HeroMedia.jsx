import { useEffect, useRef, useState } from 'react';
import { useSite } from '../hooks';
import { site } from '../site';
import Still from './Still';

/** Shows a still, or a silent loop when site.heroVideo is set in content.json. */
export default function HeroMedia() {
  const { t } = useSite();
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (video.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.current.play().catch(() => {});
    }
  }, []);

  if (!site.heroVideo) return <Still name={site.heroImage} alt={t.home.heroAlt} eager />;

  return (
    <>
      <video
        ref={video}
        src={site.heroVideo}
        poster={`/media/${site.heroImage}-1280.webp`}
        aria-label={t.home.heroAlt}
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className="hero-pause"
        onClick={() => (playing ? video.current.pause() : video.current.play())}
      >
        {playing ? t.actions.pause : t.actions.play}
      </button>
    </>
  );
}
