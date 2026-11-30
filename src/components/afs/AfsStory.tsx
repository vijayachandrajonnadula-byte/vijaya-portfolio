import Img from '../case-study/Img';
import { imgSize } from '../../data/imageSizes';
import { useSeen } from '../pulse/PulseStory';

/* Blocks for the AFS case study (2026-11-30). The page is organised by the AI process: Teach, Define, Train, Explain,
   Improve. The map shows the whole process once; every stage chapter opens with a small tracker of the same five. */

export interface Stage { id: string; name: string; model: string; person: string }

/** The whole AI process, once. Each stage is a link to its chapter. The line draws and the stages light in turn. */
export function StageMap({ stages }: { stages: Stage[] }) {
  const [ref, seen] = useSeen<HTMLOListElement>();
  return (
    <ol ref={ref} className={`afs-map${seen ? ' is-in' : ''}`} style={{ '--n': stages.length } as React.CSSProperties}>
      {stages.map((s, i) => (
        <li key={s.id} style={{ '--i': i } as React.CSSProperties}>
          <a href={`#${s.id}`}>
            <span className="afs-map__dot" aria-hidden="true">{i + 1}</span>
            <span className="afs-map__name">{s.name}</span>
            <span className="afs-map__row"><b>The model</b> {s.model}</span>
            <span className="afs-map__row"><b>The person</b> {s.person}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

/** Where this chapter sits in the process: five small steps, the current one filled. */
export function StageTrack({ stages, at }: { stages: Stage[]; at: number }) {
  return (
    <div className="afs-track">
      <ol>
        {stages.map((s, i) => (
          <li key={s.id} className={i < at ? 'is-done' : i === at ? 'is-on' : undefined}>
            <a href={`#${s.id}`} aria-current={i === at ? 'step' : undefined}><span aria-hidden="true">{i + 1}</span>{s.name}</a>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** What the model does and what the person needs, side by side. */
export function ModelPerson({ stage }: { stage: Stage }) {
  return (
    <div className="afs-mp">
      <div><h3>What the model does</h3><p>{stage.model}</p></div>
      <div><h3>What the person needs</h3><p>{stage.person}</p></div>
    </div>
  );
}

export interface Screen { num: string; title: string; lead: string; body: string; alt: string; keyElements: string[]; src: string }

export function Screens({ screens }: { screens: Screen[] }) {
  return (
    <div className={`afs-shots${screens.length === 1 ? ' afs-shots--one' : ''}`}>
      {screens.map(s => (
        <figure key={s.num} className="afs-shot">
          <div className="afs-shot__frame"><Img src={s.src} {...imgSize(s.src)} alt={s.alt} zoom /></div>
          <figcaption>
            <span className="afs-shot__num">Screen {s.num}</span>
            <strong>{s.title}.</strong> {s.body}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export interface Decision { num: string; title: string; saw: string; reading: string; alternative?: string; instrument: string }

/** One design decision: what is on screen, why, what was turned down, what to measure. */
export function Decisions({ items }: { items: Decision[] }) {
  if (!items.length) return null;
  return (
    <ol className="afs-dec">
      {items.map(d => <DecisionRow key={d.num} d={d} />)}
    </ol>
  );
}
function DecisionRow({ d }: { d: Decision }) {
  const [ref, seen] = useSeen<HTMLLIElement>();
  const measure = d.instrument.replace(/^What I would instrument:\s*/, '');
  return (
    <li ref={ref} className={seen ? 'is-in' : undefined}>
      <h3>{d.title}</h3>
      <dl>
        <div><dt>On the screens</dt><dd>{d.saw}</dd></div>
        <div><dt>Why</dt><dd>{d.reading}</dd></div>
        {d.alternative && <div className="afs-dec__alt"><dt>Turned down</dt><dd><s>{d.alternative}</s></dd></div>}
        <div><dt>What to measure</dt><dd>{measure.charAt(0).toUpperCase() + measure.slice(1)}</dd></div>
      </dl>
    </li>
  );
}
