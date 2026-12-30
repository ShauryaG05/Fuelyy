import { useEffect } from 'react';

/** Name the browser tab after the current page. */
export function useTitle(page) {
  useEffect(() => {
    document.title = `${page} · Fuelyy`;
  }, [page]);
}
