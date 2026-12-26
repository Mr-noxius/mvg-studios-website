import { useState } from 'react';
import { usePlayInView } from '../hooks';
import PauseButton from './PauseButton';

/** A short silent loop from public/media: name.mp4 with name.webp as its first frame. */
export default function Clip({ name, ratio }) {
  const [video, toggle] = usePlayInView();
  const [playing, setPlaying] = useState(false);
  return (
    <div className="clip" style={{ aspectRatio: ratio.replace(':', ' / ') }}>
      <video
        ref={video}
        src={`/media/${name}.mp4`}
        poster={`/media/${name}.webp`}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <PauseButton playing={playing} onClick={toggle} />
    </div>
  );
}
