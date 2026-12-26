import { createContext, useContext } from 'react';
import { useLocation } from 'react-router-dom';
import { content, parsePath, pathFor } from './site';

export function useSite() {
  const { lang, page } = parsePath(useLocation().pathname);
  return { lang, page, t: content[lang], to: (key) => pathFor(lang, key) };
}

export const FilmContext = createContext(() => {});
/** Returns a function that opens a project in the film player. */
export const useFilm = () => useContext(FilmContext);
