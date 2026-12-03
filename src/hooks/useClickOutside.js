import { useEffect } from 'react';

export default function useClickOutside(ref, handler, active = true) {
  useEffect(() => {
    if (!active) return;
    const listener = (e) => {
      if (!ref.current || ref.current.contains(e.target)) return;
      handler(e);
    };
    const onKey = (e) => e.key === 'Escape' && handler(e);
    document.addEventListener('mousedown', listener);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('keydown', onKey);
    };
  }, [ref, handler, active]);
}
