let finish = null;

/** Runs a route change as a view transition, so a still can grow into the next page. */
export function withTransition(change) {
  document.startViewTransition(() => new Promise((resolve) => {
    finish = resolve;
    change();
    setTimeout(resolve, 500); // Never leave the page frozen.
  }));
}

/** Called once the new page is in the document. */
export function transitionReady() {
  finish?.();
  finish = null;
}

export const canTransition = () =>
  'startViewTransition' in document && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
