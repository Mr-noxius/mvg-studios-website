import { createContext, useContext, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { content, parsePath, pathFor } from './site';

export function useSite() {
  const { lang, page, project } = parsePath(useLocation().pathname);
  return { lang, page, project, t: content[lang], to: (key, id) => pathFor(lang, key, id) };
}

export const FilmContext = createContext(() => {});
/** Returns a function that opens a project in the film player. */
export const useFilm = () => useContext(FilmContext);

const wantsStillness = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData === true;

/**
 * Plays a silent video while it is on screen and pauses it when it is not.
 * Does nothing for people who prefer less motion or save data, or once someone pressed pause.
 * Returns [videoRef, toggle].
 */
export function usePlayInView(threshold = 0.35) {
  const video = useRef(null);
  const held = useRef(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return undefined;
    held.current = wantsStillness();
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) element.pause();
      else if (!held.current) element.play().catch(() => {});
    }, { threshold });
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  const toggle = () => {
    const element = video.current;
    held.current = !element.paused;
    if (element.paused) element.play().catch(() => {});
    else element.pause();
  };
  const hold = () => {
    held.current = true;
    video.current.pause();
  };
  return [video, toggle, hold];
}
