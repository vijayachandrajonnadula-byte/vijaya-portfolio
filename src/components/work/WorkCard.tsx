import { Link } from 'react-router-dom';
import { motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { workImage } from '../../data/home';
import type { spotlight } from '../../data/home';
import { glimpseOf } from '../../data/glimpses';
import { getProject, statusLabel, isExternal } from './workMeta';
import GlimpseVideo from '../studio/GlimpseVideo';
import ArrowIcon from './ArrowIcon';
import '../../styles/work.css';

type Item = (typeof spotlight)[number];

/** Only these two statuses say something a visitor can act on or should know; "Complete" is the default and is not shown. */
const SHOWN_STATUS = new Set(['Working prototype', 'Process']);

/**
 * One featured project: a short looping clip of the real work beside its title, one sentence and one link,
 * alternating sides on wide screens. The title link covers the whole row; the play button and prototype link sit above it.
 */
export default function WorkCard({ item, index }: { item: Item; index: number }) {
  const p = getProject(item.id);
  const g = glimpseOf(p.id);
  const status = statusLabel(p);
  const proto = p.prototypeUrl;
  const external = proto ? isExternal(proto) : false;
  const flip = index % 2 === 1;

  return (
    <article className={`wk-row2${flip ? ' wk-row2--flip' : ''}`}>
      <div className="wk-text">
        <h3 className="wk-title">
          <Link to={p.href} className="wk-link">{p.title}<span className="sr-only"> case study</span></Link>
        </h3>
        <p className="wk-line">{item.line}</p>
        <p className="wk-meta">
          <span>{p.category.split(' / ')[0]}, {p.year}</span>
          {SHOWN_STATUS.has(status) && <span className="wk-chip">{status}</span>}
        </p>
        <div className="wk-foot">
          <span className="wk-cta" aria-hidden="true">Read the case study <ArrowIcon /></span>
          {proto && (
            <a
              className="wk-proto"
              href={proto}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              aria-label={`Open prototype: ${p.title}${external ? ' (opens in a new tab)' : ''}`}
            >
              Open prototype
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
            </a>
          )}
        </div>
      </div>

      <div className="wk-vis">
        <div className="wk-frame">
          {g ? (
            <GlimpseVideo id={g.clip ?? g.id} poster={g.poster} label={g.label} ratio="16 / 10" eager={index === 0} />
          ) : (
            <div className="wk-still" style={{ aspectRatio: '16 / 10' }}><img src={workImage(p.id)} alt="" loading="lazy" draggable={false} /></div>
          )}
        </div>
      </div>
    </article>
  );
}
