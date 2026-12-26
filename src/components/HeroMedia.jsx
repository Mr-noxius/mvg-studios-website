import { useEffect, useState } from 'react';
import { usePlayInView, useSite } from '../hooks';
import { site } from '../site';
import PauseButton from './PauseButton';
import Still from './Still';

/** The opening: a still that turns into a silent loop when site.heroVideo is set in content.json. */
export default function HeroMedia() {
  const { t } = useSite();
  const [video, toggle] = usePlayInView(0.15);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  // Chosen here and not in the HTML, so a phone never fetches the large file.
  useEffect(() => {
    if (!video.current) return;
    const small = window.matchMedia('(max-width: 56.25rem)').matches && site.heroVideoSmall;
    video.current.src = small || site.heroVideo;
  }, [video]);

  return (
    <>
      <Still name={site.heroImage} alt={t.home.heroAlt} eager />
      {site.heroVideo && (
        <>
          <video
            ref={video}
            className={started ? 'is-started' : ''}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            onPlaying={() => { setPlaying(true); setStarted(true); }}
            onPause={() => setPlaying(false)}
          />
          <PauseButton playing={playing} onClick={toggle} />
        </>
      )}
    </>
  );
}
