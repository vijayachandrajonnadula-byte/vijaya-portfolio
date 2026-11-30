import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../../data/projects';
import { gridOrder } from '../../data/home';
import { canPlay } from '../../lib/calm';

/**
 * The work, as a starting grid: one row per project, P1 first. With a mouse, a screenshot of the project follows the
 * pointer and leans into the direction it moves; on touch and under reduced motion the screenshot sits in the row.
 * Every row is one link to the case study.
 */
export default function StartingGrid() {
  const rows = gridOrder.map(g => ({ ...g, p: projects.find(p => p.id === g.id)! })).filter(r => r.p);
  const [hover, setHover] = useState<string | null>(null);
  const card = useRef<HTMLDivElement>(null);
  const play = useRef(false);

  useEffect(() => {
    play.current = canPlay();
    if (!play.current) return;
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, raf = 0;
    const loop = () => {
      const dx = x - cx;
      cx += dx * 0.16; cy += (y - cy) * 0.16;
      if (card.current) card.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(32px, -50%) rotate(${Math.max(-12, Math.min(12, dx * 0.08))}deg)`;
      raf = Math.abs(dx) + Math.abs(y - cy) > 0.3 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e: PointerEvent) => { x = e.clientX; y = e.clientY; if (!raf) raf = requestAnimationFrame(loop); };
    addEventListener('pointermove', move, { passive: true });
    return () => { removeEventListener('pointermove', move); if (raf) cancelAnimationFrame(raf); };
  }, []);

  const cur = rows.find(r => r.id === hover);

  return (
    <section className="grid sec" id="work" aria-labelledby="work-h">
      <div className="grid__head">
        <h2 id="work-h" className="grid__h">Selected work</h2>
        <p className="grid__sub">Nine projects, in grid order. Enterprise and regulated software first, then the rest.</p>
      </div>
      <ol className="grid__list" onPointerLeave={() => setHover(null)}>
        {rows.map((r, i) => (
          <li key={r.id} className="gr">
            <Link
              to={r.p.href}
              className="gr__a"
              onPointerEnter={() => setHover(r.id)}
              onFocus={() => setHover(null)}
            >
              <span className="gr__pos" aria-hidden="true">P{i + 1}</span>
              <img className="gr__pic" src={`/images/thumb/${r.img}.jpg`} alt="" loading="lazy" width={640} height={360} />
              <span className="gr__main">
                <span className="gr__title">{r.title}</span>
                <span className="gr__line">{r.line}</span>
              </span>
              <span className="gr__meta">{r.p.year}<br />{r.p.category}</span>
              <span className="gr__arrow" aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ol>
      <div ref={card} className={`gr-card${cur ? ' is-on' : ''}`} aria-hidden="true">
        {rows.map(r => <img key={r.id} src={`/images/work/${r.img}.jpg`} alt="" className={r.id === hover ? 'is-on' : undefined} loading="lazy" />)}
      </div>
    </section>
  );
}
