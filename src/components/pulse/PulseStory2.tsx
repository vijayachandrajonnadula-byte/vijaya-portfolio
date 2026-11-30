import { useRef, useState, type KeyboardEvent } from 'react';
import { useSeen } from './PulseStory';

/* More blocks for the PULSE case study. Readable without motion; motion marks arrival or change only. */

/** Three ways to build; the two turned down are struck through as the list arrives. */
export function BuildOptions({ options }: { options: { title: string; body: string; chosen: boolean }[] }) {
  const [ref, seen] = useSeen<HTMLOListElement>();
  return (
    <ol ref={ref} className={`p3-opts${seen ? ' is-in' : ''}`}>
      {options.map((o, i) => (
        <li key={o.title} className={o.chosen ? 'is-chosen' : 'is-out'} style={{ '--i': i } as React.CSSProperties}>
          <span className="p3-opts__k">Option {i + 1}<em>{o.chosen ? 'Chosen' : 'Turned down'}</em></span>
          <h3>{o.chosen ? o.title : <s>{o.title}</s>}</h3>
          <p>{o.body}</p>
          {o.chosen && (
            <div className="p3-opts__split" aria-hidden="true">
              <span>PULSE: how it looks and behaves</span>
              <span>MUI: how the parts work</span>
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}

/** The six layers, laid down from the bottom up as the block arrives. Pick one to read it. */
export function LayerStack({ layers }: { layers: { name: string; role: string; gives: string; body: string }[] }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [at, setAt] = useState(0);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const order = [...layers.keys()].reverse(); // products on top, primitives at the bottom
  const keys = (e: KeyboardEvent) => {
    const k = order.indexOf(at);
    const to = ({ ArrowDown: k + 1, ArrowRight: k + 1, ArrowUp: k - 1, ArrowLeft: k - 1, Home: 0, End: order.length - 1 } as Record<string, number>)[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const n = order[(to + order.length) % order.length]!;
    setAt(n); btns.current[n]?.focus();
  };
  const cur = layers[at]!;
  return (
    <div ref={ref} className={`p3-stack${seen ? ' is-in' : ''}`}>
      <div className="p3-stack__pile" role="radiogroup" aria-label="Layers of the system" onKeyDown={keys}>
        {order.map(i => {
          const l = layers[i]!;
          return (
            <button key={l.name} ref={el => { btns.current[i] = el; }} type="button" role="radio" aria-checked={i === at} tabIndex={i === at ? 0 : -1}
              className="p3-stack__layer" style={{ '--i': i, '--w': `${100 - i * 7}%` } as React.CSSProperties} onClick={() => setAt(i)}>
              <b>{l.name}</b><span>{l.role}</span>
            </button>
          );
        })}
      </div>
      <div className="p3-stack__out" aria-live="polite">
        <h3>{cur.name}</h3>
        <p>{cur.body}</p>
        <p className="p3-stack__gives"><b>Gives the layer above:</b> {cur.gives.toLowerCase()}</p>
      </div>
    </div>
  );
}

/** The same documentation, as a person reads it and as an assistant reads it. */
export function PersonAgent({ items }: { items: { name: string; body: string }[] }) {
  const [agent, setAgent] = useState(false);
  return (
    <div className={`p3-pa${agent ? ' is-agent' : ''}`}>
      <div className="p3-pa__switch" role="radiogroup" aria-label="Read it as">
        <button type="button" role="radio" aria-checked={!agent} onClick={() => setAgent(false)}>Read by a person</button>
        <button type="button" role="radio" aria-checked={agent} onClick={() => setAgent(true)}>Read by an assistant</button>
      </div>
      <ol className="p3-pa__list">
        {items.map(it => (
          <li key={it.name}>
            {agent
              ? <pre><code>{`name: ${it.name}\nreads: ${it.body}`}</code></pre>
              : <><h3>{it.name}</h3><p>{it.body}</p></>}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The name: one heartbeat per meaning, drawn once as the block arrives. */
export function NameBeats({ beats, note }: { beats: string[]; note: string }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const w = 1000, step = w / beats.length;
  const d = beats.map((_, i) => { const x = i * step + step / 2; return `L${x - 40} 70 l12 -6 l10 6 h8 l12 -52 l16 92 l14 -52 l10 12 h8`; }).join(' ');
  return (
    <div ref={ref} className={`p3-beats${seen ? ' is-in' : ''}`}>
      <p className="p3-beats__q">PULSE, the heartbeat of design and development.</p>
      <svg viewBox={`0 0 ${w} 130`} preserveAspectRatio="none" aria-hidden="true" focusable="false"><path pathLength={1} d={`M0 70 ${d} L${w} 70`} /></svg>
      <ol className="p3-beats__words">
        {beats.map((b, i) => <li key={b} style={{ '--i': i } as React.CSSProperties}>{b}</li>)}
      </ol>
      <p className="p3-beats__note">{note}</p>
    </div>
  );
}

/** The reverse brainstorm, as a board of notes. */
export function FailureBoard({ modes }: { modes: string[] }) {
  const [ref, seen] = useSeen<HTMLUListElement>();
  return (
    <ul ref={ref} className={`p3-fail${seen ? ' is-in' : ''}`}>
      {modes.map((m, i) => <li key={m} style={{ '--i': i, '--r': `${[-2, 1.5, -1, 2, -1.5, 1][i % 6]}deg` } as React.CSSProperties}>{m}</li>)}
    </ul>
  );
}

/**
 * The turning point: MUI underneath, the PULSE wrapper on top. One small screen drawn twice, MUI's default theme on the
 * left and PULSE's tokens on the right; drag the handle (a real range input) to move the seam.
 */
function MiniScreen() {
  return (
    <div className="wp-ui" aria-hidden="true">
      <div className="wp-tabs"><span className="on">Executions</span><span>Templates</span><span>Reports</span><span>Archive</span></div>
      <div className="wp-field"><label>Protocol name</label><div className="wp-input">Cleaning validation, line 4</div></div>
      <div className="wp-row"><span className="wp-chip">Approved</span><span className="wp-chip wp-chip--warn">In review</span><span className="wp-chip">Approved</span><span className="wp-chip wp-chip--warn">In review</span></div>
      <div className="wp-row wp-row--end"><span className="wp-btn wp-btn--line">Cancel</span><span className="wp-btn">Create execution</span></div>
    </div>
  );
}
export function WrapperPeel() {
  const [v, setV] = useState(50);
  return (
    <figure className="p3-wrap">
      <div className="p3-wrap__stage" style={{ '--v': `${v}%` } as React.CSSProperties}>
        <div className="p3-wrap__layer p3-wrap__layer--mui"><MiniScreen /></div>
        <div className="p3-wrap__layer p3-wrap__layer--pulse"><MiniScreen /></div>
        <span className="p3-wrap__seam" aria-hidden="true" />
      </div>
      <label className="p3-wrap__ctl">
        <span className="p3-wrap__end">MUI, default theme</span>
        <input type="range" min={0} max={100} value={v} onChange={e => setV(+e.target.value)} aria-label="Move the seam between MUI and the PULSE wrapper" aria-valuetext={`${v}% shows MUI underneath`} />
        <span className="p3-wrap__end">With the PULSE wrapper</span>
      </label>
      <figcaption>Drawn for this page: the same screen with MUI’s default theme and with PULSE’s own tokens (brand navy, Inter, sentence-case buttons, PULSE radii). The wrapper changes how the parts look and are named; MUI still does the work underneath.</figcaption>
    </figure>
  );
}

/** Three audiences, one tab each. */
export function Audiences({ items }: { items: { title: string; who: string; body: string; sessions?: string[] }[] }) {
  const [at, setAt] = useState(0);
  const cur = items[at]!;
  return (
    <div className="p3-aud">
      <div className="p3-aud__tabs" role="tablist" aria-label="Audiences">
        {items.map((it, i) => (
          <button key={it.title} type="button" role="tab" id={`aud-${i}`} aria-controls="aud-panel" aria-selected={i === at} tabIndex={i === at ? 0 : -1}
            onClick={() => setAt(i)}
            onKeyDown={e => { const to = ({ ArrowRight: i + 1, ArrowLeft: i - 1 } as Record<string, number>)[e.key]; if (to === undefined) return; const n = (to + items.length) % items.length; setAt(n); (e.currentTarget.parentElement?.children[n] as HTMLElement)?.focus(); }}>
            <b>{it.title}</b><span>{it.who}</span>
          </button>
        ))}
      </div>
      <div className="p3-aud__panel" id="aud-panel" role="tabpanel" aria-labelledby={`aud-${at}`}>
        <p>{cur.body}</p>
        {cur.sessions && <><h3>Sessions</h3><ul>{cur.sessions.map(s => <li key={s}>{s}</li>)}</ul></>}
      </div>
    </div>
  );
}
