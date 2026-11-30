import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import { useCalm } from '../../lib/calm';

/**
 * Building blocks for the PULSE case study (2026-11-30). One visual world with the motor-themed home page:
 * condensed type, asphalt bands, one red for the moving parts. Every number on them comes from the data files.
 * Each block is readable and complete without motion; motion only adds the moment of arrival or change.
 */

/** True once the element has been on screen. Starts true under reduced motion so nothing waits. */
export function useSeen<T extends HTMLElement>(margin = '0px 0px -15% 0px') {
  const ref = useRef<T>(null);
  const calm = useCalm();
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (calm || !ref.current) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: margin });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [calm, margin]);
  return [ref, seen] as const;
}

/* ---------- section ---------- */
export function Part({ id, title, intro, tone = 'paper', wide, act, children }: { id: string; title: string; intro?: ReactNode; tone?: 'paper' | 'ink' | 'tile'; wide?: boolean; act?: number; children?: ReactNode }) {
  return (
    <section className={`p3-part p3-part--${tone}${act ? ' p3-part--act' : ''}`} id={id} aria-labelledby={`${id}-h`}>
      <div className={`p3-in${wide ? ' p3-in--wide' : ''}`}>
        {act && <span className="p3-act" aria-hidden="true">{act}</span>}
        <h2 id={`${id}-h`} className="p3-h2">{title}</h2>
        {intro && <div className="p3-intro">{intro}</div>}
        {children}
      </div>
    </section>
  );
}

/* ---------- hero: the name, with one heartbeat drawn through it ---------- */
export function PulseHero({ line, summary, meta, actions, word = 'PULSE', trace = true }: { line: string; summary: ReactNode; meta: { k: string; v: string }[]; actions?: ReactNode; word?: string; trace?: boolean }) {
  return (
    <header className="p3-hero">
      <div className="p3-in p3-in--wide">
        <h1 className="p3-hero__h1">
          <span className="p3-hero__word">{word}</span>
          <span className="p3-hero__line">{line}</span>
          {trace && <svg className="p3-hero__trace" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path pathLength={1} d="M0 96 H430 l26 -8 l18 8 h30 l22 -86 l30 148 l24 -84 l16 22 h36 l20 -10 l20 10 H1200" />
          </svg>}
        </h1>
        <p className="p3-hero__sum">{summary}</p>
        {actions && <div className="p3-hero__actions">{actions}</div>}
        <dl className="p3-hero__meta">
          {meta.map(m => <div key={m.k}><dt>{m.k}</dt><dd>{m.v}</dd></div>)}
        </dl>
      </div>
    </header>
  );
}

/* ---------- converge: thousands of variants settle into a library, as you scroll ---------- */
const SHADES = ['#9db6ea', '#7d9fe3', '#b4ccff', '#5f86d8', '#d6e2ff', '#4a74c9', '#c3d4f7', '#8fa9df', '#ff3b30'];
const rand = (i: number) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };

export function Converge({ from, to, cats, before, after }: { from: number; to: number; cats: { name: string; n: number }[]; before: ReactNode; after: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const calm = useCalm();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', v => {
    if (!calm && box.current) box.current.style.setProperty('--p', Math.min(1, Math.max(0, (v - 0.1) / 0.7)).toFixed(3));
  });
  const tiles = cats.flatMap((c, ci) => Array.from({ length: c.n }, (_, k) => ({ ci, k })));
  return (
    <div ref={box} className={`p3-conv${calm ? ' is-still' : ''}`} style={{ '--p': calm ? 1 : 0 } as React.CSSProperties}>
      <div className="p3-conv__stick">
        <div className="p3-conv__cap p3-conv__cap--a"><b>{from.toLocaleString('en-US')}</b>{before}</div>
        <div className="p3-conv__cap p3-conv__cap--b"><b>{to}</b>{after}</div>
        <div className="p3-conv__field" role="img" aria-label={`${to} components in ${cats.length} categories, drawn as one square each`}>
          {tiles.map((t, i) => (
            <i key={i} style={{
              '--c': SHADES[t.ci % SHADES.length], '--dx': (rand(i) - 0.5) * 1400, '--dy': (rand(i + 99) - 0.5) * 900, '--r': (rand(i + 7) - 0.5) * 140, '--s': 0.4 + rand(i + 3),
            } as React.CSSProperties} />
          ))}
        </div>
        <ul className="p3-conv__legend">
          {cats.map((c, i) => <li key={c.name}><i style={{ background: SHADES[i % SHADES.length] }} aria-hidden="true" />{c.name} <b>{c.n}</b></li>)}
        </ul>
      </div>
    </div>
  );
}

/* ---------- the route: six stops on a road; the car drives to the one you pick ---------- */
export function Road({ stops, label = 'The steps', mineLabel = 'My part:' }: { stops: { title: string; body: string; tag?: string; mine?: string }[]; label?: string; mineLabel?: string }) {
  const [at, setAt] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const keys = (e: KeyboardEvent) => {
    const to = ({ ArrowRight: at + 1, ArrowDown: at + 1, ArrowLeft: at - 1, ArrowUp: at - 1, Home: 0, End: stops.length - 1 } as Record<string, number>)[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const n = (to + stops.length) % stops.length;
    setAt(n); btns.current[n]?.focus();
  };
  const cur = stops[at]!;
  const x = ((at + 0.5) / stops.length) * 100;
  return (
    <div ref={ref} className={`p3-road${seen ? ' is-in' : ''}`} style={{ '--x': `${x}%`, '--n': stops.length } as React.CSSProperties}>
      <div className="p3-road__track" aria-hidden="true"><span className="p3-road__car" /></div>
      <div className="p3-road__stops" role="tablist" aria-label={label} onKeyDown={keys}>
        {stops.map((s, i) => (
          <button key={s.title} ref={el => { btns.current[i] = el; }} type="button" role="tab" id={`road-t${i}`} aria-controls="road-panel" aria-selected={i === at} tabIndex={i === at ? 0 : -1} className="p3-road__stop" onClick={() => setAt(i)}>
            <i aria-hidden="true">{i + 1}</i>
            <span className="p3-road__name">{s.title}</span>
            {(s.tag || s.mine) && (
              <span className="p3-road__flags">
                {s.mine && mineLabel === 'My part:' && <em className="p3-road__flag p3-road__flag--mine">My part</em>}
                {s.tag && <em className="p3-road__flag">{s.tag}</em>}
              </span>
            )}
          </button>
        ))}
      </div>
      <div className="p3-road__panel" id="road-panel" role="tabpanel" aria-labelledby={`road-t${at}`}>
        <h3 key={at}>{cur.title}{cur.tag && <em>{cur.tag}</em>}</h3>
        <p key={`b${at}`}>{cur.body}</p>
        {cur.mine && <p key={`m${at}`} className="p3-road__mine"><b>{mineLabel}</b> {cur.mine}</p>}
        <div className="p3-road__nav">
          <button type="button" disabled={at === 0} onClick={() => setAt(at - 1)}>Previous step</button>
          <button type="button" disabled={at === stops.length - 1} onClick={() => setAt(at + 1)}>Next step</button>
        </div>
      </div>
    </div>
  );
}

/* ---------- struck-through rows: what one source said, and what held ---------- */
export function StrikeRows({ rows, struckLabel, keptLabel }: { rows: { title: string; struck: string; kept: string; note: string; noteLabel: string }[]; struckLabel: string; keptLabel: string }) {
  return (
    <ol className="p3-strike">
      {rows.map(r => <StrikeRow key={r.title} {...r} struckLabel={struckLabel} keptLabel={keptLabel} />)}
    </ol>
  );
}
function StrikeRow({ title, struck, kept, note, noteLabel, struckLabel, keptLabel }: { title: string; struck: string; kept: string; note: string; noteLabel: string; struckLabel: string; keptLabel: string }) {
  const [ref, seen] = useSeen<HTMLLIElement>();
  return (
    <li ref={ref} className={`p3-strike__row${seen ? ' is-in' : ''}`}>
      <h3>{title}</h3>
      <div className="p3-strike__pair">
        <p className="p3-strike__old"><span className="p3-strike__k">{struckLabel}</span><s>{struck}</s></p>
        <p className="p3-strike__new"><span className="p3-strike__k">{keptLabel}</span>{kept}</p>
      </div>
      <p className="p3-strike__note"><b>{noteLabel}</b> {note}</p>
    </li>
  );
}

/* ---------- the change loop: four steps that end where they start ---------- */
export function ChangeLoop({ steps }: { steps: { title: string; body: string }[] }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p3-loop${seen ? ' is-in' : ''}`}>
      <svg className="p3-loop__ring" viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="80" />
        <g className="p3-loop__dot"><circle cx="100" cy="20" r="7" /></g>
      </svg>
      <ol className="p3-loop__steps">
        {steps.map((s, i) => (
          <li key={s.title} style={{ '--i': i } as React.CSSProperties}>
            <b><span aria-hidden="true">{i + 1}</span> {s.title}</b>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>
      <p className="p3-loop__back">Then back to step 1, with one less way for the screen to go wrong.</p>
    </div>
  );
}

/* ---------- before and after bars ---------- */
export function ScanBars({ rows, caption }: { rows: { label: string; before: number; after: number }[]; caption: ReactNode }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <figure ref={ref} className={`p3-bars${seen ? ' is-in' : ''}`}>
      {rows.map(r => (
        <div key={r.label} className="p3-bars__set">
          <p className="p3-bars__label">{r.label}</p>
          <div className="p3-bars__row"><span>Before</span><i style={{ '--w': 1 } as React.CSSProperties}><b>{r.before}</b></i></div>
          <div className="p3-bars__row p3-bars__row--after"><span>After</span><i style={{ '--w': r.after / r.before } as React.CSSProperties}><b>{r.after}</b></i></div>
        </div>
      ))}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/* ---------- three columns: held, hurt, next ---------- */
export function Reflection({ cols }: { cols: { title: string; items: string[] }[] }) {
  return (
    <div className="p3-refl">
      {cols.map(c => (
        <div key={c.title}>
          <h3>{c.title}</h3>
          <ul>{c.items.map(t => <li key={t}>{t}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}

/* ---------- big counts ---------- */
export function Counts({ items }: { items: { v: number; l: string }[] }) {
  return (
    <dl className="p3-counts">
      {items.map(s => <div key={s.l}><dd>{s.v.toLocaleString('en-US')}</dd><dt>{s.l}</dt></div>)}
    </dl>
  );
}
