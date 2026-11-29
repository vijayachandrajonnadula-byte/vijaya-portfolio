import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useCalm } from '../../lib/calm';
import '../../styles/motion.css';

/** Pictures wipe into place; list rows follow one another. */
const PICTURES = '.wk-frame, .wk-mini__vis, .ab-photo, .af-shot, .af-wf__frame, .renewly-wireframe-frame, .pk-lead .pk-panel__frame, .aud-screen__frame, .illus-portrait-card, .illus-artwork-card';
const ROWS = '.jobs li, .contact__links li, .ab-about__text .el-spec > *, .iteration-card, .tech-stack-card, .af-phase, .wf-ci-card';

/**
 * One-time arrivals. Everything is visible by default: only elements that are still below the screen are marked as
 * waiting, and each is released the first time it scrolls into view. Nothing is hidden when motion is reduced, or for
 * content already on screen. Renders nothing.
 */
export default function Reveals() {
  const { pathname } = useLocation();
  const calm = useCalm();

  useEffect(() => {
    if (calm) return;
    const marked = new Set<HTMLElement>();
    const waiting = new Set<HTMLElement>();
    let raf = 0;

    // Position, not IntersectionObserver: a fully clipped element reports no visible area, so it would never arrive.
    // Anything already above the line (a jump link can skip it) is released too.
    const release = () => {
      raf = 0;
      const line = window.innerHeight * 0.92;
      waiting.forEach(el => {
        if (el.getBoundingClientRect().top > line) return;
        el.classList.add('mo-in');
        waiting.delete(el);
      });
    };
    const onScroll = () => { if (!raf && waiting.size) raf = requestAnimationFrame(release); };

    const scan = () => {
      for (const [selector, kind] of [[PICTURES, 'mo-pic'], [ROWS, 'mo-row']] as const) {
        document.querySelectorAll<HTMLElement>(selector).forEach(el => {
          if (marked.has(el)) return;
          marked.add(el);
          if (el.getBoundingClientRect().top < window.innerHeight) return;
          const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
          el.style.setProperty('--mo-i', String(Math.min(5, Math.max(0, siblings.indexOf(el)))));
          el.classList.add(kind);
          waiting.add(el);
        });
      }
    };
    scan();
    // pages build parts of themselves after the first paint
    const late = window.setTimeout(() => { scan(); onScroll(); }, 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.clearTimeout(late);
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      marked.forEach(el => el.classList.remove('mo-pic', 'mo-row', 'mo-in'));
    };
  }, [pathname, calm]);

  return null;
}
