import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion,useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import type { Slot } from '../../data/pulseImages';
import SectionSheet from '../case-study/SectionSheet';
import Img from '../case-study/Img';
import { useIndicator } from '../case-study/useIndicator';
import { isJumping } from '../case-study/jump';
import '../../styles/case-v2.css';

const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------- reveal wrapper: content is simply there ---------- */
export function Rise({ children, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return <div className={className}>{children}</div>;
}

/* ---------- hero ---------- */
export function CaseHero({ minutes, title, summary, evidence, meta, actions }: {
  minutes: number | null; title: string; summary: string; evidence?: ReactNode; meta: { k: string; v: string }[]; actions?: ReactNode;
}) {
  return (
    <header className="pk-hero">
      <div className="pk-hero__in">
        <h1>{title}</h1>
        <p className="pk-hero__sum">{summary}</p>
        {evidence && <p className="pk-hero__evidence">{evidence}</p>}
        {actions && <div className="pk-hero__actions">{actions}</div>}
        <dl className="pk-hero__meta">
          {meta.map(m => <div key={m.k}><dt>{m.k}</dt><dd>{m.v}</dd></div>)}
          {minutes && <div><dt>Reading time</dt><dd>{minutes} min</dd></div>}
        </dl>
      </div>
    </header>
  );
}

/* ---------- shell: sticky side column + content ---------- */
export interface Section { id: string; label: string }

export function CaseShell({ side, sections, children }: { side: { k: string; v: string }[]; sections: Section[]; children: ReactNode }) {
  const [active, setActive] = useState(sections[0]?.id);
  const lock = useRef(false);
  const list = useRef<HTMLOListElement>(null);
  useIndicator(list, 'a.is-active', active);

  // keep the active entry visible when the list is taller than the screen
  useEffect(() => {
    const a = list.current?.querySelector<HTMLElement>('a.is-active');
    const box = a?.closest('aside');
    if (a && box) { const r = a.getBoundingClientRect(), b = box.getBoundingClientRect(); if (r.top < b.top + 8 || r.bottom > b.bottom - 8) a.scrollIntoView({ block: 'nearest' }); }
  }, [active]);

  useEffect(() => {
    const els = sections.map(s => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(entries => {
      if (lock.current) return;
      const vis = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (vis) setActive(vis.target.id);
    }, { rootMargin: '-18% 0px -70% 0px' });
    els.forEach(e => io.observe(e));
    return () => io.disconnect();
  }, [sections]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    setActive(id); lock.current = true; window.setTimeout(() => { lock.current = false; }, 900);
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -110 }); else el.scrollIntoView({ behavior: 'smooth' });
  };

  const skip = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.querySelector<HTMLElement>('.pk-main');
    if (!target) return;
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: 'auto', block: 'start' });
  };

  return (
    <div className="pk-shell">
      <aside className="pk-side" aria-label="Case study details">
        <dl>
          {side.map(m => <div key={m.k}><dt>{m.k}</dt><dd>{m.v}</dd></div>)}
        </dl>
        <nav aria-label="On this page">
          <a href="#main" className="cs-skip" onClick={skip}>Skip to case study</a>
          <p className="pk-side__h">On this page</p>
          <ol ref={list}>
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} onClick={go(s.id)} onFocus={e => e.currentTarget.scrollIntoView({ block: 'nearest' })} className={active === s.id ? 'is-active' : undefined} aria-current={active === s.id ? 'true' : undefined}>
                  {s.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </aside>
      <div className="pk-main">{children}</div>
      <SectionSheet sections={sections} variant="pk" />
    </div>
  );
}

/* ---------- section wrapper: one heading ---------- */
export function Sec({ id, title, intro, children }: { id: string; n: number; label: string; title: string; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section className="pk-sec" id={id} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>{title}</h2>
      {intro && <div className="pk-sec__intro">{intro}</div>}
      {children}
    </section>
  );
}

/* ---------- blocks ---------- */
export function Cards3({ cards }: { cards: { icon: string; title: string; items: string[] }[] }) {
  return (
    <div className="pk-cols">
      {cards.map(c => (
        <div key={c.title}>
          <h3>{c.title}</h3>
          <ul>{c.items.map(t => <li key={t}>{t}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}

export function Grid4({ items }: { items: { title: string; body: string }[] }) {
  return (
    <div className="pk-grid4">
      {items.map(it => (
        <div key={it.title} className="pk-grid4__item">
          <h3>{it.title}</h3>
          <p>{it.body}</p>
        </div>
      ))}
    </div>
  );
}

/** A numbered track. The orange line fills as you scroll, and each dot lights when you reach it. */
function useTrack(ref: React.RefObject<HTMLElement>) {
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.5'] });
  return useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
}

function TrackItem({ children, className }: { children: ReactNode; className: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const on = useInView(ref, { margin: '0px 0px -42% 0px' });
  const [seen, setSeen] = useState(false);
  useEffect(() => { if (on) setSeen(true); }, [on]);
  const reduced = useReducedMotion();
  return (
    <motion.li
      ref={ref}
      className={`${className}${seen || reduced ? ' is-on' : ''}`}
      initial={reduced ? false : { opacity: 0, x: -14 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      {children}
    </motion.li>
  );
}

export function Timeline({ steps }: { steps: { title: string; body: string; tag?: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const h = useTrack(ref);
  return (
    <div className="pk-time" ref={ref}>
      <motion.span className="pk-track" style={{ height: h }} aria-hidden="true" />
      <ol className="pk-list">
      {steps.map((s, i) => (
        <TrackItem key={s.title} className="pk-time__item">
          <span className="pk-time__dot" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <div>
            <h3>{s.title}</h3>
            {s.body && <p>{s.body}</p>}
            {s.tag && <p className="pk-time__tag">{s.tag}</p>}
          </div>
        </TrackItem>
      ))}
      </ol>
    </div>
  );
}

export function Layered({ rows }: { rows: { step: string; kicker: string; title: string; body: string; hands?: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const h = useTrack(ref);
  return (
    <div className="pk-layers" ref={ref}>
      <motion.span className="pk-track" style={{ height: h }} aria-hidden="true" />
      <ol className="pk-list">
      {rows.map(r => (
        <TrackItem key={r.title} className="pk-layers__item">
          <span className="pk-layers__n">{r.step}</span>
          <div>
            <h3>{r.title}</h3>
            <p>{r.body}</p>
            {r.hands && <p className="pk-layers__hands">{r.hands}</p>}
          </div>
        </TrackItem>
      ))}
      </ol>
    </div>
  );
}

export function Bullets({ items }: { items: ReactNode[] }) {
  return <ul className="pk-dots">{items.map((t, i) => <li key={i}>{t}</li>)}</ul>;
}

/** A framed image. It settles into place and drifts slightly against the scroll. */
export function Panel({ slot, tone = 'soft' }: { slot: Slot; tone?: 'soft' | 'plain' }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [18, -18]);
  return (
    <motion.figure
      ref={ref}
      className={`pk-panel pk-panel--${tone}`}
      initial={reduced ? false : { opacity: 0, scale: 0.965 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1, ease: EASE }}
    >
      <div className="pk-panel__frame">
        {slot.src
          ? <motion.div style={{ y }}><Img src={slot.src} alt={slot.alt} loading="lazy" zoom /></motion.div>
          : <div className="pk-ph" role="img" aria-label={`Image to come: ${slot.alt}`}><span>Image to come</span><small>{slot.hint}</small></div>}
      </div>
      <figcaption>{slot.caption}</figcaption>
    </motion.figure>
  );
}

export function Stats({ items }: { items: { v: string | number; l: string }[] }) {
  return (
    <dl className="pk-stats">
      {items.map(s => (
        <div key={s.l}><dd>{typeof s.v === 'number' ? s.v.toLocaleString('en-US') : s.v}</dd><dt>{s.l}</dt></div>
      ))}
    </dl>
  );
}
