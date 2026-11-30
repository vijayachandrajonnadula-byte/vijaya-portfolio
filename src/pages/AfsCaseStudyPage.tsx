import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import NextProject from '../components/case-study/NextProject';
import ChapterBar from '../components/case-study/ChapterBar';
import { Panel } from '../components/pulse/PulseKit';
import { Part, PulseHero } from '../components/pulse/PulseStory';
import { Decisions, ModelPerson, Screens, StageMap, StageTrack } from '../components/afs/AfsStory';
import { afsCaseStudy as cs } from '../data/afsCaseStudy';
import { afsStory as st } from '../data/afsStory';
import '../styles/audit-afs.css';
import '../styles/pulse-v3.css';
import '../styles/pulse-v3b.css';
import '../styles/afs-v2.css';
import '../styles/afs-v3.css';

/** The five AI stages, with the person's side in the case-study voice. */
const stages = cs.stages.map(s => ({ ...s, person: st.stagePeople[s.id] ?? s.person }));

const chapters = [
  { id: 'glance', label: 'At a glance' },
  { id: 'problem', label: 'The problem' },
  { id: 'approach', label: 'How I worked' },
  { id: 'process', label: 'The AI process' },
  ...stages.map((s, i) => ({ id: s.id, label: `${i + 1}. ${s.name}` })),
  { id: 'today', label: 'AFS in 2025' },
  { id: 'results', label: 'Results' },
  { id: 'structure', label: 'Structure and parts' },
  { id: 'build', label: 'Built to ship' },
  { id: 'takeaways', label: 'What I took from it' },
];

/**
 * Account Fit Score (2026-11-30), written for recruiters: at a glance, the problem, how I worked, then the AI process
 * in five stages (each with what the model does, what the person needs, its screens and decisions), where it went in
 * 2025, results, structure, handoff and takeaways. Copy lives in src/data/afsStory.ts.
 */
export default function AfsCaseStudyPage() {
  const screen = (n: string) => {
    const s = cs.screens.find(x => x.num === n)!;
    const t = st.screens[n];
    return { ...s, title: t?.title ?? s.title, body: t?.body ?? s.body };
  };
  const decision = (n: string) => {
    const d = st.decisions[n]!;
    return { num: n, title: d.title, saw: d.what, reading: d.why, alternative: d.instead, instrument: d.measure };
  };

  return (
    <>
      <Header />
      <ChapterBar chapters={chapters} />
      <main className="pk p3 aud-afs" id="main">
        <PulseHero word="AFS" trace={false} line={st.hero.line} summary={st.hero.summary} meta={st.hero.meta} />

        <div className="p3-lead">
          <Panel slot={{ src: '/images/projects/afs/screens/afs-05-preview.png', alt: cs.screens.find(s => s.num === '05')!.alt, caption: 'Defining the conditions, with matching accounts previewed live on the right.', hint: '' }} />
        </div>

        <Part id="glance" title="At a glance">
          <dl className="afs-glance">
            {st.glance.map(g => <div key={g.k}><dt>{g.k}</dt><dd>{g.v}</dd></div>)}
          </dl>
        </Part>

        <Part id="problem" tone="tile" title={st.problem.title} intro={<>{st.problem.body.map(p => <p key={p}>{p}</p>)}</>}>
          <h3 className="p3-h3">Who it is for</h3>
          <div className="afs-users">
            {st.users.map(u => (
              <div key={u.label}>
                <h3>{u.label}</h3>
                <p><b>{u.role}</b> {u.body}</p>
                <ul>{u.tasks.map(t => <li key={t}>{t}</li>)}</ul>
              </div>
            ))}
          </div>
        </Part>

        <Part id="approach" title="How I worked" intro={<p>{st.processIntro}</p>}>
          <ol className="afs-steps">
            {st.process.map((p, i) => (
              <li key={p.title}><span aria-hidden="true">{i + 1}</span><div><h3>{p.title}</h3><p>{p.body}</p></div></li>
            ))}
          </ol>
        </Part>

        <Part id="process" tone="ink" wide title="The AI process, in five stages" intro={<p>{st.aiIntro}</p>}>
          <StageMap stages={stages} />
        </Part>

        {stages.map((sg, i) => (
          <Part key={sg.id} id={sg.id} tone={i % 2 ? 'tile' : 'paper'} title={`${i + 1}. ${st.stageTitles[sg.id]}`} intro={<p>{st.stageLines[sg.id]}</p>}>
            <StageTrack stages={stages} at={i} />
            <ModelPerson stage={sg} />
            <h3 className="p3-h3">{sg.screens.length === 1 ? 'The screen' : `The screens (${sg.screens.length})`}</h3>
            <Screens screens={sg.screens.map(screen)} />
            {sg.decisions.length > 0 && (
              <>
                <h3 className="p3-h3">{sg.decisions.length === 1 ? 'The decision behind it' : 'The decisions behind them'}</h3>
                <Decisions items={sg.decisions.map(decision)} />
              </>
            )}
          </Part>
        ))}

        <Part id="today" tone="ink" title={st.today.title} intro={<p>{st.today.intro}</p>}>
          <ol className="afs-rel">
            {st.today.releases.map(r => (
              <li key={r.date}>
                <span className="afs-rel__date">{r.date}</span>
                <div>
                  <h3>{r.title}</h3>
                  <p>{r.body}</p>
                  <p className="afs-rel__link"><b>From the design:</b> {r.link}</p>
                </div>
              </li>
            ))}
          </ol>
        </Part>

        <Part id="results" title={st.results.title} intro={<p>{st.results.intro}</p>}>
          <dl className="afs-num">
            {st.results.reported.map(r => (
              <div key={r.value + r.label}><dd>{r.value}</dd><dt><b>{r.label}</b><span>{r.detail}</span></dt></div>
            ))}
          </dl>
          <h3 className="p3-h3">{st.results.metricsTitle}</h3>
          <div className="afs-cards">
            {st.results.metrics.map(m => <div key={m.title}><h3>{m.title}</h3><p>{m.body}</p></div>)}
          </div>
        </Part>

        <Part id="structure" tone="tile" title="Where it lives, and what it is made of" intro={<p>{st.structureIntro}</p>}>
          <div className="afs-two">
            <div>
              <h3 className="p3-h3">Admin Portal navigation</h3>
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
              <h3 className="p3-h3">Inside Account Fit Score</h3>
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
          <h3 className="p3-h3">Six patterns that repeat across the screens</h3>
          <div className="afs-cards">
            {cs.componentPatterns.map(c => <div key={c.name}><h3>{c.name}</h3><p>{c.description} {c.usage}</p></div>)}
          </div>
        </Part>

        <Part id="build" title="Built to ship" intro={<p>What the handoff covers, and the accessibility checklist that goes with it.</p>}>
          <div className="afs-cards">
            {st.handoff.map(h => <div key={h.title}><h3>{h.title}</h3><p>{h.body}</p></div>)}
          </div>
          <h3 className="p3-h3">Accessibility checklist</h3>
          <ul className="afs-list">
            {cs.notesForBuild.map(n => <li key={n.text}>{n.text} <b>({n.criteria})</b></li>)}
          </ul>
        </Part>

        <Part id="takeaways" tone="ink" title="What I took from it">
          <div className="afs-take">
            {st.takeaways.map(t => <div key={t.title}><h3>{t.title}</h3><p>{t.body}</p></div>)}
          </div>
          <p className="afs-small">{st.privacy}</p>
          <h3 className="p3-h3">Sources</h3>
          <ul className="afs-list afs-sources-list">
            {st.sources.map(s => <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}
          </ul>
        </Part>
      </main>
      <NextProject />
      <Footer />
    </>
  );
}
