import { useEffect, useRef, useState } from 'react';

// Follow the reading position without rewriting the URL or browser history.
export function useReadingSection() {
  const contentRef = useRef(null);
  const [currentSection, setCurrentSection] = useState(null);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    const sections = [...content.querySelectorAll(':scope > section[id]')];
    let frame = 0;

    const update = () => {
      frame = 0;
      const headerBottom = document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0;
      const readingLine = Math.max(0, headerBottom) + 36;
      const positions = sections.map(section => ({ id: section.id, bounds: section.getBoundingClientRect() }));
      let active = null;
      for (const { id, bounds } of positions) {
        if (bounds.top <= readingLine) active = id;
      }

      const last = positions.at(-1);
      if (last && last.bounds.bottom <= readingLine) active = null;
      // A short final section can be visible at the page end without reaching
      // the reading line. It should still be selected while it is on screen.
      const atPageEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      if (atPageEnd && last && last.bounds.top < window.innerHeight && last.bounds.bottom > headerBottom) active = last.id;
      setCurrentSection(active);
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(content);
    schedule();
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return { contentRef, currentSection };
}
