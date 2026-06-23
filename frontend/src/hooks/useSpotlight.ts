import { useState, useEffect, RefObject, useCallback } from 'react';

interface SpotlightState {
  isHovering: boolean;
}

/**
 * Hook for tracking mouse position for spotlight effects
 * Uses CSS variables for optimal performance — avoids React re-renders on mousemove
 */
export function useSpotlight(ref: RefObject<HTMLElement>): SpotlightState {
  const [state, setState] = useState<SpotlightState>({
    isHovering: false,
  });

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Update CSS variables directly — bypasses React render cycle
    el.style.setProperty('--mouse-x', `${x}px`);
    el.style.setProperty('--mouse-y', `${y}px`);
  }, [ref]);

  const handleMouseEnter = useCallback(() => {
    setState({ isHovering: true });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setState({ isHovering: false });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseenter', handleMouseEnter);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseenter', handleMouseEnter);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [ref, handleMouseMove, handleMouseEnter, handleMouseLeave]);

  return state;
}

export default useSpotlight;
