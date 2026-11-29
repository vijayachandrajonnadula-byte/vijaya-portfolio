import { useEffect, useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import NextProject from '../components/case-study/NextProject';
import {
  Bullets, CaseHero, CaseShell, Cards3, Grid4, Layered, Panel, Sec, Stats, Timeline, type Section,
} from '../components/pulse/PulseKit';
import { ScreenShowcase } from '../components/pulse/PulseInteractive';
import PulseTable from '../components/pulse/PulseTable';
import '../styles/audit-pulse.css';
import {
  appUrl, componentMap, decisions, eeImages as im, executionSteps, galleryUrl, nextSteps, notPorted, notValidated, otherLimits, rules,
  startingPoint, stepStates, tryNote, tryThis, whatIDid,
} from '../data/executionCaseStudy';

const sections: Section[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'work', label: 'The work' },
  { id: 'decisions', label: 'Design decisions' },
  { id: 'recording', label: 'Recording and signing' },
  { id: 'exceptions', label: 'Verification and exceptions' },
  { id: 'ai', label: 'The AI agent' },
  { id: 'oversight', label: 'Oversight' },
  { id: 'system', label: 'Built on PULSE' },
  { id: 'limits', label: 'Limits and next steps' },
];

const Table = PulseTable;

export default function ExecutionCaseStudyPage() {
  const [minutes, setMinutes] = useState<number | null>(null);
  useEffect(() => {
    const words = (document.querySelector('.pk-main')?.textContent ?? '').trim().split(/\s+/).filter(Boolean).length;
    setMinutes(words ? Math.max(1, Math.round(words / 220)) : null);
  }, []);

  return (
    <>
      <Header />
      <main className="pk">
        <CaseHero
          kicker="Case study · Regulated software"
          minutes={minutes}
          title="Electronic execution: running a validation protocol on screen"
          summary="In regulated life-science work, a test protocol is carried out step by step, and every step has to be recorded, signed and checked by someone else. I rebuilt an existing single-file prototype of this as a working app, using the PULSE design system. It is still a prototype that has not been validated or tested with users."
          meta={[
            { k: 'Role', v: 'Senior UX Designer' },
            { k: 'Year', v: '2026' },
            { k: 'Built with', v: 'PULSE components, React, TypeScript' },
            { k: 'Focus', v: 'Execution, e-signature, review' },
          ]}
          actions={
            <>
              <a className="btn-c" href={appUrl} target="_blank" rel="noopener noreferrer">Open the working app</a>
              <a className="btn-c btn-c--ghost" href={galleryUrl} target="_blank" rel="noopener noreferrer">Component gallery</a>
              <p className="pk-hero__start">In four short steps you can record a step, force a Fail, open Execution Status and resize the evidence pane. <a href="#try">The steps</a>.</p>
            </>
          }
        />

        <CaseShell
          sections={sections}
          side={[
            { k: 'Role', v: 'Senior UX Designer' },
            { k: 'Starting point', v: 'An existing single-file HTML prototype' },
            { k: 'Status', v: 'Working prototype, not a validated system' },
          ]}
        >
          {/* 01 */}
          <Sec
            id="overview" n={1} label="Overview" title="Carrying out and recording a protocol on one screen"
            intro={
              <>
                <p>
                  A validation protocol is a document of numbered steps. Someone performs each step, writes down what happened, says whether it passed and
                  attaches evidence. Regulated work requires that record to be attributable, dated and checked, so a screen that lets someone record the wrong
                  thing is a real problem.
                </p>
                <p>
                  The brief was to move the whole experience onto our own design system as a running app, where mock-ups would not be enough. Recording, signing,
                  verifying, raising a discrepancy and reviewing all had to work, with the rules enforced in the code.
                </p>
              </>
            }
          >
            <div className="pk-own">
              <div>
                <h3>Starting point</h3>
                <p>{startingPoint}</p>
                <p>{notPorted}</p>
              </div>
              <div>
                <h3>What I designed and built</h3>
                <ul>{whatIDid.map(x => <li key={x}>{x}</li>)}</ul>
              </div>
            </div>
            <section className="pk-nv" aria-labelledby="nv-h">
              <h3 id="nv-h">Not validated</h3>
              <p>Please read the rest of the page with these limits in mind.</p>
              <ul>{notValidated.map(x => <li key={x.lead}><b>{x.lead}</b> {x.body}</li>)}</ul>
            </section>
            <Cards3 cards={[
              { icon: 'search', title: 'The problem', items: ['Steps, results, evidence and signatures are kept in different places', 'A mistake found late means doing the step again', 'Reviewers need to see how a result was reached'] },
              { icon: 'layers', title: 'What I built', items: ['A single screen with the protocol and the step in hand', 'Recording, e-signature, verification and discrepancies', 'Status, metrics, audit trail, split execution and an AI assistant'] },
              { icon: 'check', title: 'Where it stands', items: ['The rebuilt functions work end to end', 'Built only from PULSE components', 'Still a prototype, not validated or tested with users'] },
            ]} />
            <Panel slot={im.execution!} />
          </Sec>

          <section className="pk-try" id="try" aria-labelledby="try-h">
            <h3 id="try-h">Try the working app in four steps</h3>
            <ol>{tryThis.map(x => <li key={x}>{x}</li>)}</ol>
            <p>{tryNote}</p>
            <div className="pk-try__links">
              <a className="btn-c" href={appUrl} target="_blank" rel="noopener noreferrer">Open the working app</a>
            </div>
          </section>

          {/* 02 */}
          <Sec id="work" n={2} label="The work" title="What carrying out a protocol involves" intro={<p>My function list from the original prototype comes down to six stages of a run. Each stage has at least one rule that the app has to hold to.</p>}>
            <Timeline steps={executionSteps} />
            <h3 className="pk-h3">The life of one step</h3>
            <p className="pk-p">A step is always in one state, and that state decides what you can do with it.</p>
            <Grid4 items={stepStates.map(s => ({ title: s.state, body: s.body }))} />
          </Sec>

          {/* 03 */}
          <Sec id="decisions" n={3} label="Design decisions" title="Six decisions that shape the screen" intro={<p>Most of the interface follows from choosing which mistakes had to be hard to make.</p>}>
            <Layered rows={decisions.map((d, i) => ({ step: String(i + 1).padStart(2, '0'), kicker: 'Decision', title: d.title, body: d.body }))} />
          </Sec>

          {/* 04 */}
          <Sec id="recording" n={4} label="Recording and signing" title="What happens when you press Record" intro={<p>Record first checks the step for a result, a verdict and any evidence it requires, and lists whatever is missing. When nothing is missing the e-signature opens, showing the signer and time, then asking for the reason, credentials and an explicit accept.</p>}>
            <Panel slot={im.sign!} />
            <Bullets items={[
              'Control steps use a checkbox, radio or dropdown. The app writes the result from the choice, so the two cannot disagree.',
              'To mark a step N/A you give a justification and sign for it separately.',
              'Editing a recorded step opens a reason prompt. The edit becomes a new version and the old one stays in the step’s history.',
              'If you move to another step with unsaved changes, a dialog offers to discard them, save a draft or stay.',
            ]} />
            <h3 className="pk-h3">Rules the logic enforces</h3>
            <p className="pk-p">These rules are in the state logic. The app has a self-check function that runs 25 checks of them on fresh stores. I ran it and all 25 passed. That is the prototype checking its own logic. It is not independent testing and not validation with users.</p>
            <Table label="Rules the app enforces and why" head={['Rule', 'Why']} rows={rules.map(r => [r.rule, r.why])} />
          </Sec>

          {/* 05 */}
          <Sec id="exceptions" n={5} label="Verification and exceptions" title="Verifying a table and handling a failed step" intro={<p>Once all the steps in a table are recorded, someone other than the person who recorded them verifies it. A failed step brings up a prompt for a discrepancy, which is then tracked separately from the step.</p>}>
            <Panel slot={im.discrepancy!} />
            <Bullets items={[
              'A discrepancy goes from under assessment to pending review to closed. A comment is required to terminate one or mark it obsolete.',
              'You can assign a verifier to each table. The screen warns you if that person also recorded steps in it.',
              'A later table can be locked until an earlier one is verified, and the table shows the lock.',
            ]} />
          </Sec>

          {/* 06 */}
          <Sec id="ai" n={6} label="The AI agent" title="The assistant proposes, the person records" intro={<p>I kept the original prototype’s agent that fills in steps and gave it one rule, which is that it never signs. What it fills in carries its own draft label and colour until the executor has reviewed and recorded it.</p>}>
            <Panel slot={im.ai!} />
            <Bullets items={[
              'A note at the top of the results says they are drafts you must review and record.',
              'Each card shows the expected result with the proposed one, and marks a mismatch in red.',
              'The executor is the one who records an AI-filled step, and the signature reads “AI-assisted result accepted”.',
              'The same rules apply to it. It skips steps in a locked table, and a Fail still prompts a discrepancy.',
            ]} />
            <p className="pk-p">The output is scripted sample data, and the panel is labelled to say so. I built this to work out how reviewing and signing AI drafts should behave. No model is involved.</p>
          </Sec>

          {/* 07 */}
          <Sec id="oversight" n={7} label="Oversight" title="Status, metrics, audit trail and split" intro={<p>These four views open from the execution screen. Between them they show how far the run has got, what has been done to it and who is doing which part.</p>}>
            <ScreenShowcase screens={[
              { name: 'Execution status', slot: im.status! },
              { name: 'Metrics', slot: im.metrics! },
              { name: 'Audit trail', slot: im.audit! },
              { name: 'Split execution', slot: im.split! },
            ]} />
            <Bullets items={[
              'Each action adds an audit entry with the time, user, role, action and target, plus the reason if one was given.',
              'Spectators can follow a run, and the app refuses any write action from them.',
              'Split execution assigns tables or rows to different executors. An overlap is rejected with a message naming the rule it broke.',
            ]} />
          </Sec>

          {/* 08 */}
          <Sec id="system" n={8} label="Built on PULSE" title="Building a dense screen from the library" intro={<p>I wanted to know whether a screen this dense could be put together from PULSE without working around it. Mostly it could. Where something was missing, I added it to the library as a component and kept it out of the page. I measured the screen region by region against a screenshot of the real product design and used generic names and roles in place of the product’s own.</p>}>
            <Stats items={[
              { v: 21, l: 'PULSE components used directly' },
              { v: 60, l: 'files in the app' },
              { v: 52, l: 'store actions and selectors' },
              { v: 25, l: 'self-checks of its own rules, all passing (not user validation)' },
            ]} />
            <Table label="What each need uses" head={['Need', 'Component']} rows={componentMap.map(c => [c.need, c.component])} />
            <h3 className="pk-h3">What the system lacked</h3>
            <Bullets items={[
              'The library’s dialog title is 24px and this product’s small confirmations use 14px. Rather than override sizes on the page, I added CompactDialog and a compact mode for the e-signature.',
              'There was no component for the full-screen gallery or the slide-over, so I built FullScreenSurface and SlidePanel. I also built SideSurface for the side panels and later moved them to the system’s own Flyout. Each new component has a demo.',
              'I also built, from PULSE tokens, a rich-text editor compact enough for a 420px panel, a document card and a few chrome components for the status bar and toolbar.',
              'Whenever the page needed something the library did not have, I changed the library and logged the difference.',
            ]} />
          </Sec>

          {/* 09 */}
          <Sec id="limits" n={9} label="Limits and next steps" title="Remaining limits and next steps" intro={<p>The main limits of this prototype are listed under <a className="pk-link" href="#overview">Not validated</a> in the overview. Here are two smaller ones and then what I would do next.</p>}>
            <Bullets items={otherLimits} />
            <h3 className="pk-h3">What I would do next</h3>
            <Bullets items={nextSteps} />
          </Sec>
        </CaseShell>
      </main>
      <NextProject />
      <Footer />
    </>
  );
}
