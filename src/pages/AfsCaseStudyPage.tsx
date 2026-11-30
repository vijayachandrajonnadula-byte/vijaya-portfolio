import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import NextProject from '../components/case-study/NextProject';
import ChapterBar from '../components/case-study/ChapterBar';
import { Panel } from '../components/pulse/PulseKit';
import { Part, PulseHero } from '../components/pulse/PulseStory';
import { Decisions, ModelPerson, Screens, StageMap, StageTrack } from '../components/afs/AfsStory';
import { afsCaseStudy as cs } from '../data/afsCaseStudy';
import '../styles/audit-afs.css';
import '../styles/pulse-v3.css';
import '../styles/pulse-v3b.css';
import '../styles/afs-v2.css';
import '../styles/afs-v3.css';

const stages = cs.stages;

const chapters = [
  { id: 'problem', label: 'The problem' },
  { id: 'process', label: 'The AI process' },
  ...stages.map((s, i) => ({ id: s.id, label: `${i + 1}. ${s.name}` })),
  { id: 'today', label: 'AFS in 2025' },
  { id: 'results', label: 'Results' },
  { id: 'structure', label: 'Structure and parts' },
  { id: 'build', label: 'Notes for build' },
  { id: 'reflection', label: 'Reflection and sources' },
];

const STAGE_TITLES: Record<string, string> = {
  teach: 'Teach: get the right deals in',
  define: 'Define: say which deals count',
  train: 'Train: make a long wait feel safe',
  explain: 'Explain: show why an account fits',
  improve: 'Improve: keep the model current',
};

/**
 * Account Fit Score (2026-11-30). The whole case study follows the AI process: a map of the five stages
 * (Teach, Define, Train, Explain, Improve), then one chapter per stage with what the model does, what the person needs,
 * the screens for that stage and the design decisions behind them. 2025 releases and published customer results follow,
 * with sources. Every reason given for a decision is my reading of the final screens.
 */
export default function AfsCaseStudyPage() {
  const screenOf = (n: string) => cs.screens.find(s => s.num === n)!;
  const decisionOf = (n: string) => cs.decisions.find(d => d.num === n)!;

  return (
    <>
      <Header />
      <ChapterBar chapters={chapters} />
      <main className="pk p3 aud-afs" id="main">
        <PulseHero
          word="AFS"
          trace={false}
          line="Teaching an AI model what a great customer looks like"
          summary={<>Account Fit Score learns from the deals a sales team has already won, then scores every other account by how closely it fits. I was a UX/UI design contributor on the Account Fit Score team in ZoomInfo’s Admin Portal. This page follows the setup flow stage by stage: getting the data in, shaping the model, the long wait while it trains, and the results that explain it.</>}
          meta={[
            { k: 'My role', v: 'UX/UI Designer, ZoomInfo' },
            { k: 'Year', v: '2025' },
            { k: 'Product', v: 'ZoomInfo Admin Portal' },
            { k: 'Scope', v: 'Setup, conditions, training, results' },
          ]}
        />

        <div className="p3-lead">
          <Panel slot={{ src: '/images/projects/afs/screens/afs-05-preview.png', alt: cs.screens.find(s => s.num === '05')!.alt, caption: 'Defining the conditions, with the accounts that match them previewed on the right.', hint: '' }} />
        </div>

        <Part id="problem" act={1} title="Thousands of accounts, and no shared way to rank them" intro={
          <>
            <p>{cs.problem.main}</p>
            <p>{cs.overview}</p>
          </>
        }>
          <div className="afs-users">
            {cs.users.map(u => (
              <div key={u.type}>
                <h3>{u.label}</h3>
                <p>{u.description}</p>
                <ul>{u.tasks.map(t => <li key={t}>{t}</li>)}</ul>
              </div>
            ))}
          </div>
          <aside className="afs-note" aria-labelledby="afs-read-h">
            <h3 id="afs-read-h">How to read this page</h3>
            <ul>{cs.readingNote.items.map(i => <li key={i}>{i}</li>)}</ul>
          </aside>
        </Part>

        <Part id="process" tone="ink" wide title="The AI process, in five stages" intro={
          <p>The model learns what a team’s best customers have in common. The hard part for the interface is that the people setting it up know their customers, not machine learning. So every stage has two sides: what the model needs, and what the person needs to feel in control. The rest of this page takes one stage at a time. Pick one to jump to it.</p>
        }>
          <StageMap stages={stages} />
        </Part>

        {stages.map((st, i) => (
          <Part key={st.id} id={st.id} tone={i % 2 ? 'tile' : 'paper'} title={`${i + 1}. ${STAGE_TITLES[st.id]}`} intro={<p>{cs.stageLines[st.id]}</p>}>
            <StageTrack stages={stages} at={i} />
            <ModelPerson stage={st} />
            <h3 className="p3-h3">{st.screens.length === 1 ? 'The screen' : `The screens (${st.screens.length})`}</h3>
            <Screens screens={st.screens.map(screenOf)} />
            {st.decisions.length > 0 && (
              <>
                <h3 className="p3-h3">{st.decisions.length === 1 ? 'The decision behind it' : 'The decisions behind them'}</h3>
                <Decisions items={st.decisions.map(decisionOf)} />
              </>
            )}
          </Part>
        ))}

        <Part id="today" tone="ink" title="Where Account Fit Score went in 2025" intro={
          <p>ZoomInfo’s public release notes show the same setup pattern reaching two more CRMs and Salesforce, and two releases answering problems these screens had already raised.</p>
        }>
          <ol className="afs-rel">
            {cs.releases.map(r => (
              <li key={r.date}>
                <span className="afs-rel__date">{r.date}</span>
                <div>
                  <h3>{r.title}</h3>
                  <p>{r.body}</p>
                  {r.link && <p className="afs-rel__link"><b>Back to these screens:</b> {r.link}</p>}
                </div>
              </li>
            ))}
          </ol>
        </Part>

        <Part id="results" title="What customers report from scoring" intro={<p>ZoomInfo publishes these customer results on the page where it presents Account Fit Score.</p>}>
          <dl className="afs-num">
            {cs.reported.map(r => (
              <div key={r.value + r.label}><dd>{r.value}</dd><dt><b>{r.label}</b><span>{r.detail}</span></dt></div>
            ))}
          </dl>
          <p className="afs-num__note">{cs.reportedNote}</p>
          <h3 className="p3-h3">What I would measure on the setup flow itself</h3>
          <div className="afs-cards">
            {cs.measures.map(m => <div key={m.title}><h3>{m.title}</h3><p>{m.body}</p></div>)}
          </div>
        </Part>

        <Part id="structure" tone="tile" title="Where it lives, and what it is made of" intro={<p>{cs.iaDescription}</p>}>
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

        <Part id="build" title="Notes for build" intro={<p>What a developer would need that the screens do not show, and the accessibility checks to make when it is built.</p>}>
          <div className="afs-cards">
            {cs.handoff.map(h => <div key={h.title}><h3>{h.title}</h3><p>{h.body}</p></div>)}
          </div>
          <h3 className="p3-h3">Accessibility checks</h3>
          <ul className="afs-list">
            {cs.notesForBuild.map(n => <li key={n.text}>{n.text} <b>({n.criteria})</b></li>)}
          </ul>
        </Part>

        <Part id="reflection" tone="ink" title="Reflection" intro={<p>{cs.reflection}</p>}>
          <h3 className="p3-h3">Sources</h3>
          <ul className="afs-list afs-sources-list">
            {cs.sources.map(s => <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}
          </ul>
        </Part>
      </main>
      <NextProject />
      <Footer />
    </>
  );
}
