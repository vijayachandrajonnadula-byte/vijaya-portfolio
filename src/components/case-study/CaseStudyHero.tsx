import { useLocation } from 'react-router-dom';
import Button from '../ui/Button';
import { projects } from '../../data/projects';
import Img from './Img';
import '../../styles/case-v2.css';
import '../../styles/audit-shared.css';

interface CaseStudyHeroProps {
  title: string;
  subtitle: string;
  tags: string[];
  prototypeUrl?: string;
  githubUrl?: string;
  heroImage?: string;
  heroImageAlt?: string;
  heroImage2?: string;
  heroImageAlt2?: string;
  prototypeUrlLabel?: string;
  label?: string;
  prototypeLabel?: string;
  githubLabel?: string;
  /** Replaces the year / category / format strip when a project has facts worth showing instead. */
  meta?: { k: string; v: string }[];
  /** One plain line: what the author owned on this project. Shown under the subtitle. */
  myPart?: string;
  /** One plain line: the evidenced result or the honest state of the work. Shown with myPart. */
  outcome?: string;
  /** Overrides the generic status derived from projects.ts (e.g. 'Prototype', 'Reconstructed from final screens'). */
  statusLabel?: string;
}

/**
 * Shared dark opening for the older case studies: title, one sentence, what I did, the outcome, links, facts, screen.
 * The facts strip (year, category, format) comes from src/data/projects.ts, matched on the current route.
 * `tags` and `label` are accepted but not shown: a row of keyword pills and a "Case study" eyebrow said nothing new.
 */
export default function CaseStudyHero({
  title,
  subtitle,
  prototypeUrl,
  githubUrl,
  heroImage,
  heroImageAlt,
  heroImage2,
  heroImageAlt2,
  prototypeUrlLabel = 'renewly-ux.vercel.app',
  prototypeLabel = 'View live prototype ↗',
  githubLabel = 'View GitHub repository ↗',
  meta: metaOverride,
  myPart,
  outcome,
  statusLabel,
}: CaseStudyHeroProps) {
  const { pathname } = useLocation();

  const project = projects.find(p => p.href === pathname);
  const meta = metaOverride ?? (project
    ? [
        { k: 'Year', v: project.year },
        { k: 'Category', v: project.category },
        { k: 'Format', v: project.sprint ?? '–' },
      ]
    : []);

  // Datasheet strip: Role / Platform / Year / Status, only from data that exists.
  // Keys already shown in the meta strip below are skipped so nothing repeats.
  const metaHas = (k: string) => meta.some(m => m.k.toLowerCase() === k.toLowerCase());
  const fromMeta = (k: string) => (metaOverride ?? []).find(m => m.k.toLowerCase() === k.toLowerCase())?.v;
  const STATUS: Record<string, string> = {
    complete: 'Complete', 'in-progress': 'In progress', 'process-showcase': 'Process study', 'creative-showcase': 'Creative study',
  };
  const datasheet = [
    { k: 'Role', v: fromMeta('Role') },
    { k: 'Platform', v: fromMeta('Platform') },
    { k: 'Year', v: project?.year },
    { k: 'Status', v: statusLabel ?? (project ? STATUS[project.status] : undefined) },
  ].filter((d): d is { k: string; v: string } => Boolean(d.v) && !metaHas(d.k));

  return (
    <section className="cs-hero">
      <div className="container cs-hero__inner">
        <h1 className="cs-hero__title">{title}</h1>
        <p className="cs-hero__subtitle">{subtitle}</p>
        {(myPart || outcome) && (
          <dl className="cs-hero__brief">
            {myPart && (
              <div className="cs-hero__brief-row">
                <dt>My part</dt>
                <dd>{myPart}</dd>
              </div>
            )}
            {outcome && (
              <div className="cs-hero__brief-row">
                <dt>Outcome</dt>
                <dd>{outcome}</dd>
              </div>
            )}
          </dl>
        )}
        {(prototypeUrl || githubUrl) && (
          <div className="cs-hero__actions">
            {prototypeUrl && <Button href={prototypeUrl} external size="lg">{prototypeLabel}</Button>}
            {githubUrl && <Button href={githubUrl} variant="secondary" external size="lg">{githubLabel}</Button>}
          </div>
        )}

        {meta.length + datasheet.length > 0 && (
          <dl className="cs-hero__meta cs-datasheet">
            {meta.map(m => (
              <div key={m.k} className="cs-hero__meta-item">
                <dt>{m.k}</dt>
                <dd>{m.v}</dd>
              </div>
            ))}
            {datasheet.map(d => (
              <div key={d.k} className="cs-hero__meta-item cs-hero__meta-item--sheet">
                <dt>{d.k}</dt>
                <dd>{d.v}</dd>
              </div>
            ))}
          </dl>
        )}

        {heroImage && (
          <div className="cs-hero__preview">
            <div className="cs-hero__browser">
              <div className="cs-hero__browser-bar">
                <span className="cs-hero__browser-url">{prototypeUrlLabel}</span>
              </div>
              <div className={`cs-hero__browser-body${heroImage2 ? ' cs-hero__browser-body--dual' : ''}`}>
                <Img src={heroImage} alt={heroImageAlt ?? title} className="cs-hero__browser-img" priority />
                {heroImage2 && <Img src={heroImage2} alt={heroImageAlt2 ?? title} className="cs-hero__browser-img" />}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
