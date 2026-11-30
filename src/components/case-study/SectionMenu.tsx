import { useEffect, useId, useRef, useState } from 'react';
import { useCalm } from '../../lib/calm';
import '../../styles/section-menu.css';

export interface MenuSection { id: string; label: string }

/**
 * Section navigation without a modal. A small button shows where you are ("4 of 11, What I found"); pressing it opens
 * a list just above it. Nothing dims, focus is not trapped and the page keeps scrolling. Escape or a click elsewhere
 * closes it and focus returns to the button. Picking a section scrolls there and moves focus to its heading.
 * Hidden while the page opening is on screen, so it never covers the first things a visitor reads.
 */
export default function SectionMenu({ sections, after = '.p3-hero' }: { sections: MenuSection[]; after?: string }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(false);
  const calm = useCalm();
  const btn = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const listId = useId();

  // which section is being read: the last one whose top has passed 40% of the screen
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const line = innerHeight * 0.4;
      let at = 0;
      sections.forEach((s, i) => { const el = document.getElementById(s.id); if (el && el.getBoundingClientRect().top <= line) at = i; });
      setActive(at);
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    return () => { removeEventListener('scroll', ask); removeEventListener('resize', ask); if (raf) cancelAnimationFrame(raf); };
  }, [sections]);

  // stay out of the way of the opening
  useEffect(() => {
    const hero = document.querySelector(after);
    if (!hero) { setShown(true); return; }
    const io = new IntersectionObserver(([e]) => setShown(!e.isIntersecting), { threshold: 0.15 });
    io.observe(hero);
    return () => io.disconnect();
  }, [after]);

  // close on Escape or a click outside
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } };
    const down = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('keydown', key);
    document.addEventListener('pointerdown', down);
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('pointerdown', down); };
  }, [open]);

  useEffect(() => { if (!shown) setOpen(false); }, [shown]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    setOpen(false);
    history.replaceState(null, '', `#${id}`);
    el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
    // images above can finish loading during the scroll and push the target down; when the scroll ends, land on it.
    // 'instant', because the site's CSS makes 'auto' smooth.
    let tries = 3;
    const fix = () => {
      if (Math.abs(el.getBoundingClientRect().top) > 4 && tries-- > 0) {
        el.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' });
        window.setTimeout(fix, 250);
      }
    };
    if ('onscrollend' in window) addEventListener('scrollend', fix, { once: true });
    else setTimeout(fix, 1200);
    const h = el.querySelector<HTMLElement>('h2');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  };

  const cur = sections[active] ?? sections[0]!;
  const pct = ((active + 1) / sections.length) * 100;

  return (
    <div ref={box} className="smenu" data-shown={shown ? 'true' : 'false'} data-open={open ? 'true' : 'false'}>
      <nav id={listId} className="smenu__list" aria-label="Sections of this case study" hidden={!open}>
        <ol>
          {sections.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} onClick={go(s.id)} aria-current={i === active ? 'location' : undefined}>
                <span aria-hidden="true">{i + 1}</span>{s.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <button ref={btn} type="button" className="smenu__btn" aria-expanded={open} aria-controls={listId} onClick={() => setOpen(o => !o)}
        tabIndex={shown ? 0 : -1} aria-hidden={shown ? undefined : true}>
        <span className="smenu__bar" aria-hidden="true"><i style={{ width: `${pct}%` }} /></span>
        <span className="smenu__txt">
          <b>Sections</b>
          <span>{active + 1} of {sections.length} · {cur.label}</span>
        </span>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M6 15l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
    </div>
  );
}
