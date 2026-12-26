import { useCallback, useEffect, useRef, useState } from 'react';
import { FilmContext, useSite } from '../hooks';

/** Holds one dialog for the whole site. YouTube is only contacted once a film is opened. */
export default function FilmPlayer({ children }) {
  const { t } = useSite();
  const [film, setFilm] = useState(null);
  const dialog = useRef(null);
  const open = useCallback((project) => setFilm(project), []);

  useEffect(() => {
    if (film) dialog.current.showModal();
  }, [film]);

  return (
    <FilmContext.Provider value={open}>
      {children}
      <dialog
        ref={dialog}
        className="film"
        aria-label={film?.title}
        onClose={() => setFilm(null)}
        onClick={(event) => event.target === dialog.current && dialog.current.close()}
      >
        {film && (
          <div className="film-inner">
            <div className="film-frame">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${film.youtubeId}?autoplay=1&rel=0`}
                title={film.title}
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="film-bar">
              <a href={`https://www.youtube.com/watch?v=${film.youtubeId}`} target="_blank" rel="noopener">
                {t.actions.youtube}
              </a>
              <button type="button" className="button" onClick={() => dialog.current.close()}>
                {t.actions.closeFilm}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </FilmContext.Provider>
  );
}
