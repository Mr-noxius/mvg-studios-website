import { useSite } from '../hooks';

export default function PauseButton({ playing, onClick }) {
  const { t } = useSite();
  return (
    <button type="button" className="pause" aria-label={playing ? t.actions.pause : t.actions.play} onClick={onClick}>
      <svg viewBox="0 0 14 14" aria-hidden="true" fill="currentColor">
        {playing ? <path d="M1 0h4v14H1zM9 0h4v14H9z" /> : <path d="M2 0v14l12-7z" />}
      </svg>
    </button>
  );
}
