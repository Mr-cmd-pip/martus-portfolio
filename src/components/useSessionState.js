import { useEffect, useState } from 'react';

/** State that survives leaving the page and coming back, for this tab. Read after mount so the prerendered HTML matches. */
export function useSessionState(key, initial, allowed) {
  const [value, setValue] = useState(initial);
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(key);
      if (allowed.includes(saved)) setValue(saved);
    } catch { /* storage blocked: keep the default */ }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const set = (v) => {
    setValue(v);
    try { sessionStorage.setItem(key, v); } catch { /* not persisted */ }
  };
  return [value, set];
}
