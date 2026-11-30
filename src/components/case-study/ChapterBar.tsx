import { useEffect, useRef, useState } from 'react';
import { useCalm } from '../../lib/calm';
import '../../styles/chapter-bar.css';

export interface Chapter { id: string; label: string }

/**
 * In-page navigation that is always there once the opening has scrolled away, and small. Desktop: a column of tick
 * marks on the right edge; the current chapter's name shows beside its tick, and every name shows while the column is
 * hovered or focused. Phones: a slim strip of names at the top that steps aside while you scroll down. Any chapter is one click away, the current one is marked and kept in view inside the row, and a
 * thin line under the row shows how far through the page you are. A plain nav of links: no menu, no modal.
 */
export default function ChapterBar({ chapters, after = '.p3-hero' }: { chapters: Chapter[]; after?: string }) {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(false);
  const [down, setDown] = useState(false);
  const calm = useCalm();
  const row = useRef<HTMLOListElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const nav = useRef<HTMLElement>(null);
  const jumping = useRef(0); // time a jump from the bar ends; its own scrolling does not hide the strip
  // while hidden, its links are out of the tab order and the accessibility tree
  useEffect(() => { if (nav.current) nav.current.inert = !shown; }, [shown]);

  // the current chapter (the last one whose top has passed 35% of the screen) and the page progress
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const line = innerHeight * 0.35;
      let at = 0;
      chapters.forEach((c, i) => { const el = document.getElementById(c.id); if (el && el.getBoundingClientRect().top <= line) at = i; });
      setActive(at);
      const max = document.documentElement.scrollHeight - innerHeight;
      if (fill.current) fill.current.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    };
    let lastY = scrollY;
    const ask = () => {
      // on phones the strip steps aside while you read down the page and comes back when you scroll up
      const y = scrollY;
      if (Math.abs(y - lastY) > 6) { setDown(Date.now() < jumping.current ? false : y > lastY); lastY = y; }
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    return () => { removeEventListener('scroll', ask); removeEventListener('resize', ask); if (raf) cancelAnimationFrame(raf); };
  }, [chapters]);

  // appear once the opening has gone
  useEffect(() => {
    const hero = document.querySelector(after);
    if (!hero) { setShown(true); return; }
    const io = new IntersectionObserver(([e]) => setShown(!e.isIntersecting), { threshold: 0.1 });
    io.observe(hero);
    return () => io.disconnect();
  }, [after]);

  // keep the current chapter visible inside the row, without moving the page
  useEffect(() => {
    const r = row.current, a = r?.querySelector<HTMLElement>('[aria-current]');
    if (!r || !a) return;
    const left = a.offsetLeft - r.clientWidth / 2 + a.offsetWidth / 2;
    r.scrollTo({ left, behavior: calm ? 'auto' : 'smooth' });
  }, [active, calm]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    history.replaceState(null, '', `#${id}`);
    jumping.current = Date.now() + 2500;
    setDown(false);
    el.scrollIntoView({ behavior: calm ? ('instant' as ScrollBehavior) : 'smooth', block: 'start' });
    // images above can finish loading during the scroll and push the target down; when the scroll ends, land on it
    let tries = 3;
    const fix = () => {
      if (Math.abs(el.getBoundingClientRect().top - parseFloat(getComputedStyle(el).scrollMarginTop || '0')) > 4 && tries-- > 0) {
        el.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' });
        setTimeout(fix, 250);
      }
    };
    if ('onscrollend' in window) addEventListener('scrollend', fix, { once: true });
    else setTimeout(fix, 1200);
    const h = el.querySelector<HTMLElement>('h2');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  };

  return (
    <nav ref={nav} className="chbar" aria-label="Chapters of this case study" data-shown={shown ? 'true' : 'false'} data-down={down ? 'true' : 'false'} style={{ '--n': chapters.length } as React.CSSProperties}>
      <ol ref={row}>
        {chapters.map((c, i) => (
          <li key={c.id}>
            <a href={`#${c.id}`} onClick={go(c.id)} aria-current={i === active ? 'location' : undefined}><span className="chbar__label">{c.label}</span><i className="chbar__tick" aria-hidden="true" /></a>
          </li>
        ))}
      </ol>
      <span className="chbar__track" aria-hidden="true"><span ref={fill} /></span>
    </nav>
  );
}
