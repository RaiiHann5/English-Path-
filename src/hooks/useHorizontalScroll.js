import { useEffect, useRef, useState } from 'react';

/**
 * Drives a "pin and slide" horizontal-scroll section.
 *
 * The returned `sectionRef` should wrap a tall spacer whose height
 * equals `100vh + horizontal distance to travel`. Inside it, a
 * `position: sticky` viewport holds `trackRef`, the row of cards that
 * gets translated on the X axis as the user scrolls down the page.
 *
 * Progress is driven by a rAF loop (not React state) so it stays butter
 * smooth at 60fps and works together with Lenis, which is still just
 * moving the native scroll position under the hood.
 */
export default function useHorizontalScroll() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [active, setActive] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const io = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: '0px' }
    );
    io.observe(section);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId;

    const tick = () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (section && track) {
        const rect = section.getBoundingClientRect();
        const travel = section.offsetHeight - window.innerHeight;
        const scrolled = -rect.top;
        const p = travel > 0 ? Math.min(Math.max(scrolled / travel, 0), 1) : 0;
        const distance = Math.max(track.scrollWidth - track.parentElement.clientWidth, 0);

        if (!reduceMotion) {
          track.style.transform = `translate3d(${-p * distance}px,0,0)`;
        }
        setProgress(p);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active]);

  return { sectionRef, trackRef, progress };
}
