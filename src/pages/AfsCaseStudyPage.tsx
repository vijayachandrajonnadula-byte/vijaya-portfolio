import type { ReactNode } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import NextProject from '../components/case-study/NextProject';
import CaseStudyHero from '../components/case-study/CaseStudyHero';
import CaseStudyNav from '../components/case-study/CaseStudyNav';
import Button from '../components/ui/Button';
import Img from '../components/case-study/Img';
import { imgSize } from '../data/imageSizes';
import { afsCaseStudy as cs } from '../data/afsCaseStudy';
import { Road } from '../components/pulse/PulseStory';
import '../styles/audit-afs.css';
import '../styles/pulse-v3.css';
import '../styles/pulse-v3b.css';
import '../styles/afs-v2.css';

const afsNavItems = [
  { id: 'snapshot', label: 'Snapshot' },
  { id: 'problem', label: 'Problem' },
  { id: 'ai', label: 'How the AI works' },
  { id: 'users', label: 'Users and tasks' },
  { id: 'user-flow', label: 'User flow' },
  { id: 'decisions', label: 'Key UX decisions' },
  { id: 'screens', label: 'Screen walkthrough' },
  { id: 'launch', label: 'Launch and after' },
  { id: 'results', label: 'Results and measures' },
  { id: 'ia', label: 'Information architecture' },
  { id: 'design-system', label: 'Design system' },
  { id: 'handoff', label: 'Open questions for build' },
  { id: 'reflection', label: 'Reflection' },
  { id: 'appendix', label: 'Appendix and sources' },
];

// Decorative content: hidden from assistive tech and removed from the tab order.
const inertProps = { inert: '' } as Record<string, string>;

function Decorative({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={className} aria-hidden="true" {...inertProps}>
      {children}
    </div>
  );
}

function Appendix({ title, count, children }: { title: string; count: string; children: ReactNode }) {
  return (
    <details className="aud-details">
      <summary className="aud-details__summary">
        <span className="aud-details__title">{title}</span>
        <span className="aud-details__count">{count}</span>
      </summary>
      <div className="aud-details__body">{children}</div>
    </details>
  );
}

type Decision = (typeof cs.decisions)[number];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function DecisionCard({ d }: { d: Decision }) {
  return (
    <article className="aud-decision">
      <div className="aud-decision__head">
        <span className="aud-decision__num">{d.num}</span>
        <h3 className="aud-decision__title">{d.title}</h3>
      </div>
      <p className="aud-decision__basis">
        {d.basis === 'designed' ? 'Designed by Vijay' : 'Observed from the final screens'}
        <span className="aud-decision__screens"> · screens {d.screens}</span>
      </p>
      {d.crop && (
        <div className="aud-crop">
          <Img
            src={d.crop.src}
            alt={d.crop.alt}
            className="aud-crop__img"
            style={{ objectPosition: d.crop.pos }}
            zoom
          />
        </div>
      )}
      <dl className="aud-decision__list">
        <div>
          <dt>On the screens</dt>
          <dd>{d.saw}</dd>
        </div>
        <div>
          <dt>My reading</dt>
          <dd>{d.reading}</dd>
        </div>
        {d.alternative && (
          <div>
            <dt>Alternative</dt>
            <dd>{d.alternative}</dd>
          </div>
        )}
        <div>
          <dt>Instrument and risk</dt>
          <dd>{cap(d.instrument.replace(/^What I would instrument:\s*/, ''))}</dd>
        </div>
      </dl>
    </article>
  );
}

// ─── Reconstruction sketches (decorative, labeled) ────────────────────────
function renderSketch(key: string) {
  switch (key) {
    case 'csv':
      return (
        <div className="afs-wireframe">
          <div className="afs-wf-header">
            <div className="afs-wf-dots"><span /><span /><span /></div>
            <div className="afs-wf-breadcrumb">Account Fit Score (AFS) / Configure (file)</div>
            <div className="afs-wf-actions"><span className="afs-wf-btn-ghost">Cancel</span><span className="afs-wf-btn-primary">Save Configuration</span></div>
          </div>
          <div className="afs-wf-body">
            <div className="afs-wf-content afs-wf-content--full">
              <div className="afs-wf-heading">Configure Account Fit Score (AFS)</div>
              <div className="afs-wf-upload-area">
                <div className="afs-wf-upload-icon">☁</div>
                <div className="afs-wf-upload-label">Drag and drop a file here<br />or browse files</div>
              </div>
              <div className="afs-wf-toggle-row">Auto-update AFS model <span className="afs-wf-toggle">●</span></div>
            </div>
          </div>
        </div>
      );
    case 'datasource':
      return (
        <div className="afs-wireframe">
          <div className="afs-wf-header">
            <div className="afs-wf-dots"><span /><span /><span /></div>
            <div className="afs-wf-breadcrumb">Change data source</div>
          </div>
          <div className="afs-wf-body">
            <div className="afs-wf-content afs-wf-content--full">
              <div className="afs-wf-heading">Change data source</div>
              <div className="afs-wf-option-cards">
                <div className="afs-wf-option" style={{ border: '1.5px solid #1B7AFF', background: '#EFF6FF' }}>
                  <div className="afs-wf-option__icon">CRM</div>
                  <div className="afs-wf-option__label">Salesforce</div>
                </div>
                <div className="afs-wf-option">
                  <div className="afs-wf-option__icon">CSV</div>
                  <div className="afs-wf-option__label">Upload a file</div>
                </div>
              </div>
              <div className="afs-wf-actions-center">
                <span className="afs-wf-btn-ghost">Cancel</span>
                <span className="afs-wf-btn-primary">Confirm</span>
              </div>
            </div>
          </div>
        </div>
      );
    case 'error':
      return (
        <div className="afs-wireframe">
          <div className="afs-wf-header">
            <div className="afs-wf-dots"><span /><span /><span /></div>
            <div className="afs-wf-breadcrumb">Account Fit Score (AFS) / Configure</div>
          </div>
          <div className="afs-wf-body">
            <div className="afs-wf-content afs-wf-content--full">
              <div className="afs-wf-empty-state">
                <div className="afs-wf-empty-icon">⚠</div>
                <div className="afs-wf-empty-title">Salesforce not integrated</div>
                <div className="afs-wf-empty-body">Explanation and next step go here.</div>
                <div className="afs-wf-btn-primary afs-wf-btn-center">Primary action</div>
              </div>
            </div>
          </div>
        </div>
      );
    case 'retrain':
      return (
        <div className="afs-wireframe">
          <div className="afs-wf-header">
            <div className="afs-wf-dots"><span /><span /><span /></div>
            <div className="afs-wf-breadcrumb">Retrain model</div>
          </div>
          <div className="afs-wf-body">
            <div className="afs-wf-content afs-wf-content--full">
              <div className="afs-wf-heading">Retrain AFS model</div>
              <div className="afs-wf-info-list">
                <div className="afs-wf-info-row">Last trained: [date]</div>
                <div className="afs-wf-info-row">Conditions: [n]</div>
                <div className="afs-wf-info-row">Data source: [source]</div>
              </div>
              <div className="afs-wf-actions-row">
                <span className="afs-wf-btn-ghost">Cancel</span>
                <span className="afs-wf-btn-primary">Start retraining</span>
              </div>
            </div>
          </div>
        </div>
      );
    default:
      return null;
  }
}

const sketches = [
  { key: 'csv', label: 'File source: configure', purpose: 'The canvas has a separate "AFS Configuration (CSV)" group. I have guessed at the same page layout with an upload area.' },
  { key: 'datasource', label: 'Change data source', purpose: 'The canvas has a "Change Data Source" group, and the row menu on screen 12 offers this action.' },
  { key: 'error', label: 'Salesforce not integrated', purpose: 'The canvas has a "Salesforce not integrated" group. Copy here is placeholder.' },
  { key: 'retrain', label: 'Retrain model', purpose: 'Screen 11 has a Retrain Model button, and the canvas has a "Retrain Model" group.' },
];

// ─── Page component ────────────────────────────────────────────────────────
export default function AfsCaseStudyPage() {

  return (
    <>
      <Header />
      <main className="case-study-page aud-afs">
        <CaseStudyHero
          title={cs.title}
          subtitle={cs.subtitle}
          tags={cs.tags}
          heroImage="/images/projects/afs/screens/afs-screen-01.png"
          heroImageAlt="Configure Account Fit Score screen in the Admin Portal: a condition row, an info banner and an auto-update toggle, with the account preview still loading on the right."
          prototypeUrlLabel="ZoomInfo Admin Portal"
          label="Enterprise case study"
          myPart={cs.myPart}
          outcome={cs.outcome}
          statusLabel={cs.statusLabel}
        />

        <div className="cs-layout">
          <CaseStudyNav items={afsNavItems} />
          <div className="cs-content">

            {/* 1. SNAPSHOT + the one confidentiality box */}
            <section className="cs-section" id="snapshot">
              <h2 className="cs-section__title">Project snapshot</h2>
              <div className="snapshot-grid snapshot-grid--3">
                {cs.snapshot.map(item => (
                  <div key={item.label} className="snapshot-card">
                    <div className="snapshot-card__label">{item.label}</div>
                    <div className="snapshot-card__value">{item.value}</div>
                  </div>
                ))}
              </div>
              <aside className="aud-note" aria-labelledby="afs-reading">
                <h3 className="aud-note__title" id="afs-reading">{cs.readingNote.title}</h3>
                <ul className="aud-note__list">
                  {cs.readingNote.items.map(i => <li key={i}>{i}</li>)}
                </ul>
              </aside>
            </section>

            {/* 2. PROBLEM */}
            <section className="cs-section" id="problem">
              <h2 className="cs-section__title">Problem</h2>
              <p className="cs-section__body">{cs.overview}</p>
              <p className="cs-section__body">{cs.problem.main}</p>
              <p className="cs-section__body">{cs.problem.detail}</p>
              <div className="afs-highlight-callout">
                <div className="afs-highlight-callout__arrow" aria-hidden="true">→</div>
                <p className="afs-highlight-callout__text">{cs.problem.highlight}</p>
              </div>
            </section>

            {/* HOW THE AI WORKS */}
            <section className="cs-section p3 p3-part--ink afs-band" id="ai">
              <h2 className="cs-section__title">How the AI works, and where the screens show it</h2>
              <p className="cs-section__body">Account Fit Score is a predictive model. It learns what a team’s best customers have in common and ranks every other account against that pattern. The hard part for the interface is that the people setting it up know their customers, not machine learning. Pick a step: the top line is what the model does, the bottom line is how the screens make it understandable.</p>
              <Road stops={cs.aiSteps} label="How the model works" mineLabel="In the screens:" />
            </section>

            {/* USERS */}
            <section className="cs-section" id="users">
              <h2 className="cs-section__title">Who sets it up, and what they need to do</h2>
              <p className="cs-section__body">I inferred both groups from the product area, the copy and the frame names. There was no research artifact in my reference set.</p>
              <div className="afs-users-grid">
                {cs.users.map(user => (
                  <div key={user.type} className="afs-user-card">
                    <div className="afs-user-card__type">{user.type} users</div>
                    <div className="afs-user-card__label">{user.label}</div>
                    <p className="afs-user-card__desc">{user.description}</p>
                    <div className="afs-user-card__tasks-label">Core tasks</div>
                    <ul className="afs-user-card__tasks">
                      {user.tasks.map(task => (
                        <li key={task} className="afs-user-card__task">
                          <span className="afs-user-card__task-dot" aria-hidden="true" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* 3. USER FLOW */}
            <section className="cs-section" id="user-flow">
              <h2 className="cs-section__title">User flow</h2>
              <p className="cs-section__body">{cs.userFlowDescription}</p>
              <div className="afs-flow-section">
                <ol className="journey-flow aud-flow">
                  {cs.userFlowSteps.map((step, i) => (
                    <li key={step} className="journey-flow__step">
                      <span className="journey-flow__label">{step}</span>
                      {i < cs.userFlowSteps.length - 1 && <span className="journey-flow__arrow" aria-hidden="true">→</span>}
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* 4. KEY DECISIONS */}
            <section className="cs-section" id="decisions">
              <h2 className="cs-section__title">Key UX decisions</h2>
              <p className="cs-section__body">
                Eight decisions shape this flow. Each starts with what is on the screen, then gives my reading of why, the alternative where the screens allow one, and what I would measure.
              </p>
              <div className="aud-decisions">
                {cs.decisions.map(d => <DecisionCard key={d.num} d={d} />)}
              </div>
            </section>

            {/* 5. SCREENS */}
            <section className="cs-section" id="screens">
              <h2 className="cs-section__title">Screen walkthrough</h2>
              <p className="cs-section__body">
                The twelve final screens in flow order. Select a screen to open it at full size.
              </p>
              <div className="aud-screens">
                {cs.screens.map(screen => (
                  <figure key={screen.num} className="aud-screen">
                    <div className="aud-screen__frame">
                      <Img
                        src={screen.src}
                        {...imgSize(screen.src)}
                        alt={screen.alt}
                        className="aud-screen__img"
                        zoom
                      />
                    </div>
                    <figcaption className="aud-screen__caption">
                      <span className="aud-screen__num">{screen.num}</span>
                      <p className="aud-screen__text">
                        <strong>{screen.lead}</strong> {screen.body}
                      </p>
                      <details className="aud-mini">
                        <summary>Elements on this screen ({screen.keyElements.length})</summary>
                        <ul>
                          {screen.keyElements.map(el => <li key={el}>{el}</li>)}
                        </ul>
                      </details>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>

            {/* LAUNCH AND AFTER */}
            <section className="cs-section p3 p3-part--ink afs-band" id="launch">
              <h2 className="cs-section__title">It shipped in December 2023, and the setup kept growing</h2>
              <p className="cs-section__body">ZoomInfo’s public release notes trace what happened next. The same setup pattern carried Account Fit Score to two more CRMs and into Salesforce, and two later releases answered problems these screens had already raised.</p>
              <ol className="afs-rel">
                {cs.releases.map(r => (
                  <li key={r.date} className={r.mine ? 'is-mine' : undefined}>
                    <span className="afs-rel__date">{r.date}</span>
                    <div>
                      <h3>{r.title}</h3>
                      <p>{r.body}</p>
                      {r.link && <p className="afs-rel__link"><b>Back to these screens:</b> {r.link}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* RESULTS AND MEASURES */}
            <section className="cs-section" id="results">
              <h2 className="cs-section__title">What customers report from scoring</h2>
              <p className="cs-section__body">ZoomInfo publishes these customer results on the page where it presents Account Fit Score.</p>
              <dl className="afs-num">
                {cs.reported.map(r => (
                  <div key={r.value + r.label}><dd>{r.value}</dd><dt><b>{r.label}</b><span>{r.detail}</span></dt></div>
                ))}
              </dl>
              <p className="afs-num__note">{cs.reportedNote}</p>
              <h3 className="cs-section__subtitle">What I would measure on the setup flow itself</h3>
              <div className="afs-measure">
                {cs.measures.map(m => <div key={m.title}><h4>{m.title}</h4><p>{m.body}</p></div>)}
              </div>
            </section>

            {/* IA */}
            <section className="cs-section" id="ia">
              <h2 className="cs-section__title">Information architecture</h2>
              <p className="cs-section__body">{cs.iaDescription}</p>
              <div className="afs-two">
                <div>
                  <h3 className="cs-section__subtitle">Admin Portal navigation</h3>
                  <div className="afs-feature-tree">
                    {cs.iaTree.map(item => (
                      <div key={item.label} className={`afs-feature-tree__item afs-feature-tree__item--indent-${item.indent}`}>
                        <span className="afs-feature-tree__dot" aria-hidden="true" />
                        <span>{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="cs-section__subtitle">Inside Account Fit Score</h3>
                  <div className="afs-feature-tree">
                    {cs.afsIaTree.map(item => (
                      <div key={item.label} className={`afs-feature-tree__item afs-feature-tree__item--indent-${item.indent}${item.active ? ' afs-feature-tree__item--active' : ''}`}>
                        <span className="afs-feature-tree__dot" aria-hidden="true" />
                        <span>{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* DESIGN SYSTEM */}
            <section className="cs-section" id="design-system">
              <h2 className="cs-section__title">The parts the flow is made of</h2>
              <p className="cs-section__body">Six component patterns repeat across the twelve screens. The tiles that draw them, and the approximate colours, are in the appendix.</p>
              <div className="cs-cards-grid">
                {cs.componentPatterns.map(comp => (
                  <div key={comp.name} className="cs-card">
                    <div className="cs-card__title">{comp.name}</div>
                    <p className="cs-card__body">{comp.description}</p>
                    <div className="afs-comp-usage" style={{ marginTop: 'auto', paddingTop: 'var(--space-3)' }}>
                      <span className="afs-comp-usage__label">Used for</span>
                      <span className="afs-comp-usage__text">{comp.usage}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 6. HANDOFF */}
            <section className="cs-section" id="handoff">
              <h2 className="cs-section__title">Open questions for build</h2>
              <p className="cs-section__body">Things a developer would need to know that the screens do not show.</p>
              <div className="cs-cards-grid cs-cards-grid--2">
                {cs.handoff.map(card => (
                  <div key={card.title} className="cs-card">
                    <div className="cs-card__title">{card.title}</div>
                    <p className="cs-card__body">{card.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 8. REFLECTION */}
            <section className="cs-section" id="reflection">
              <h2 className="cs-section__title">Reflection</h2>
              <p className="cs-section__body">{cs.reflection}</p>
            </section>

            {/* 9. APPENDIX */}
            <section className="cs-section" id="appendix">
              <h2 className="cs-section__title">Appendix and sources</h2>
              <p className="cs-section__body">Supporting detail is kept closed here. Open any part with a click or from the keyboard.</p>

              <Appendix title="Design system tiles" count="9 tiles">
                <p className="cs-section__body">{cs.designSystemDescription} The drawings are decorative and hidden from assistive technology, so each caption says what its tile shows.</p>
                <div className="afs-ds-grid">
                  <figure className="afs-ds-tile">
                    <Decorative className="afs-ds-tile__body">
                      <div className="afs-ds-palette" style={{ width: '100%' }}>
                        {cs.designSystemColors.map(c => (
                          <div key={c.hex} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div className="afs-ds-swatch" style={{ background: c.hex }} />
                            <div className="afs-ds-swatch-hex">{c.hex}</div>
                          </div>
                        ))}
                      </div>
                    </Decorative>
                    <figcaption className="afs-ds-tile__label">
                      Approximate colours, estimated from screenshots, not extracted from Figma:{cs.designSystemColors.map(c => `${c.name} ${c.hex}`).join('; ')}.
                    </figcaption>
                  </figure>

                  <figure className="afs-ds-tile">
                    <Decorative className="afs-ds-tile__body">
                      <div className="afs-ds-type-stack">
                        <div className="afs-ds-type-h">Configure Account Fit Score</div>
                        <div className="afs-ds-type-sub">Account Fit Score (AFS) / Configure</div>
                        <div className="afs-ds-type-body">Account Fit Score predicts how well an account matches your ideal customer profile.</div>
                        <div className="afs-ds-type-chip">Account Type</div>
                      </div>
                    </Decorative>
                    <figcaption className="afs-ds-tile__label">Type roles: heading, breadcrumb, body, chip.</figcaption>
                  </figure>

                  <figure className="afs-ds-tile">
                    <Decorative className="afs-ds-tile__body">
                      <div className="afs-ds-nav">
                        <div className="afs-ds-nav-row">Overview</div>
                        <div className="afs-ds-nav-row afs-ds-nav-row--group">Go-to-Market</div>
                        <div className="afs-ds-nav-row afs-ds-nav-row--sub">Set Up</div>
                        <div className="afs-ds-nav-row afs-ds-nav-row--deepsub afs-ds-nav-row--active">Account Fit Score (AFS)</div>
                        <div className="afs-ds-nav-row afs-ds-nav-row--deepsub">Buying Committees</div>
                        <div className="afs-ds-nav-row afs-ds-nav-row--sub">General</div>
                      </div>
                    </Decorative>
                    <figcaption className="afs-ds-tile__label">Left navigation: collapsible groups with an active row.</figcaption>
                  </figure>

                  <figure className="afs-ds-tile">
                    <Decorative className="afs-ds-tile__body">
                      <div className="cd-condition-row">
                        <span className="cd-chip cd-chip--field">Account Type</span>
                        <span className="cd-chip cd-chip--op">Is</span>
                        <span className="cd-chip cd-chip--value">Customer</span>
                        <span className="cd-menu">···</span>
                      </div>
                    </Decorative>
                    <figcaption className="afs-ds-tile__label">Condition row: field, operator and value, with a row menu.</figcaption>
                  </figure>

                  <figure className="afs-ds-tile">
                    <Decorative className="afs-ds-tile__body">
                      <div className="cd-banner" style={{ width: '100%' }}>
                        <span className="cd-banner__icon">ℹ</span>
                        <span className="cd-banner__text">This is a default condition. You can edit or add more conditions as required.</span>
                        <span className="cd-banner__close">✕</span>
                      </div>
                    </Decorative>
                    <figcaption className="afs-ds-tile__label">Info banner: inline guidance with a dismiss icon.</figcaption>
                  </figure>

                  <figure className="afs-ds-tile">
                    <Decorative className="afs-ds-tile__body">
                      <div className="cd-radio-group">
                        <div className="cd-radio cd-radio--selected"><div className="cd-radio__dot" />Account Object</div>
                        <div className="cd-radio"><div className="cd-radio__dot" />Opportunity Object</div>
                      </div>
                      <div className="cd-toggle-row" style={{ maxWidth: '220px' }}>
                        <span className="cd-toggle-label">Auto-update AFS model</span>
                        <div className="cd-toggle"><div className="cd-toggle__knob" /></div>
                      </div>
                    </Decorative>
                    <figcaption className="afs-ds-tile__label">Radio options and a toggle.</figcaption>
                  </figure>

                  <figure className="afs-ds-tile">
                    <Decorative className="afs-ds-tile__body">
                      <div className="cd-btn-pair">
                        <span className="cd-btn-ghost">Cancel</span>
                        <span className="cd-btn-primary">Save Configuration</span>
                      </div>
                    </Decorative>
                    <figcaption className="afs-ds-tile__label">Action pair: outlined secondary, filled primary.</figcaption>
                  </figure>

                  <figure className="afs-ds-tile">
                    <Decorative className="afs-ds-tile__body">
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
                        <div style={{ fontSize: '9px', color: '#64748B' }}>Account Fit Score (AFS) / Configure</div>
                        <div style={{ fontSize: '14px', fontWeight: 700, color: '#0F172A' }}>Configure Account Fit Score (AFS)</div>
                      </div>
                    </Decorative>
                    <figcaption className="afs-ds-tile__label">Page header: breadcrumb and title.</figcaption>
                  </figure>

                  <figure className="afs-ds-tile">
                    <Decorative className="afs-ds-tile__body">
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'center' }}>
                        <span style={{ fontSize: '10px', fontWeight: 600, background: '#FFEDD5', color: '#9A3412', padding: '3px 10px', borderRadius: '10px' }}>Processing</span>
                        <span style={{ fontSize: '10px', fontWeight: 600, background: '#DCFCE7', color: '#166534', padding: '3px 10px', borderRadius: '10px' }}>Active</span>
                      </div>
                    </Decorative>
                    <figcaption className="afs-ds-tile__label">Status badges: Processing and Active.</figcaption>
                  </figure>
                </div>
              </Appendix>

              <Appendix title="Notes for build: accessibility" count={`${cs.notesForBuild.length} notes`}>
                <p className="cs-section__body">Checks to make when this is built. I do not claim that any of them is implemented.</p>
                <ul className="aud-notes">
                  {cs.notesForBuild.map(n => (
                    <li key={n.text}>
                      <span>{n.text}</span>
                      <span className="aud-notes__sc">{n.criteria}</span>
                    </li>
                  ))}
                </ul>
              </Appendix>

              <Appendix title="Reconstructed sketches" count={`${sketches.length} sketches`}>
                <p className="cs-section__body">
                  Reconstruction: not a shipped screen. These states exist as frames in the Figma canvas, but I do not have them in my reference set. The sketches below only show a plausible layout, with placeholder copy.
                </p>
                <div className="afs-wireframes-grid">
                  {sketches.map(s => (
                    <figure key={s.key} className="afs-wireframe-card">
                      <Decorative>{renderSketch(s.key)}</Decorative>
                      <figcaption>
                        <strong className="aud-sketch__label">{s.label}</strong>
                        <span className="aud-sketch__tag">Reconstruction: not a shipped screen</span>
                        <span className="aud-sketch__purpose">{s.purpose}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </Appendix>
            </section>

            <section className="cs-section afs-sources" aria-labelledby="afs-sources-h">
              <h2 className="cs-section__title" id="afs-sources-h">Sources</h2>
              <ul>
                {cs.sources.map(src => <li key={src.href}><a href={src.href} target="_blank" rel="noopener noreferrer">{src.label}</a></li>)}
              </ul>
            </section>

            <div className="cs-cta-section">
              <h3 className="cs-cta-section__title">More case studies</h3>
              <p className="cs-cta-section__body">The others go through design decisions, prototypes and how I take a design into code.</p>
              <div className="cs-cta-section__actions">
                <Button href="/projects/riverside-general">Riverside General case study</Button>
                <Button href="/projects/renewly" variant="ghost">Renewly case study</Button>
                <Button href="/projects/ai-assisted-product-workflow" variant="ghost">AI workflow process</Button>
              </div>
            </div>

          </div>
        </div>
      </main>
      <NextProject />
      <Footer />
    </>
  );
}
