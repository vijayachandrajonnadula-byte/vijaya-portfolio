import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import NextProject from '../components/case-study/NextProject';
import ChapterBar from '../components/case-study/ChapterBar';
import { Bullets, Grid4, Layered, Panel } from '../components/pulse/PulseKit';
import {
  AssistantCompare, AtomicBuilder, CodePanel, FlowDiagram, IntentChooser, ScreenHotspots, ScreenShowcase,
  StorybookTry, TabCompare, TokenExplorer,
} from '../components/pulse/PulseInteractive';
import PulseTable from '../components/pulse/PulseTable';
import { ChangeLoop, Converge, Counts, Part, PulseHero, Reflection, Road, ScanBars, StrikeRows } from '../components/pulse/PulseStory';
import { Audiences, BuildOptions, FailureBoard, LayerStack, NameBeats, PersonAgent } from '../components/pulse/PulseStory2';
import '../styles/audit-pulse.css';
import '../styles/pulse-v3.css';
import '../styles/pulse-v3b.css';
import metrics from '../data/pulse-metrics.json';
import audit from '../data/pulse-audit.json';
import { pulseImages as im } from '../data/pulseImages';
import {
  aiLayers, audiences, auditMethod, buildOptions, decisions, docAnatomy, failureModes, findings, galleryUrl, guards, intentExample,
  limits, nameBeats, nextSteps, ownership, phases, pressures, shellPanels, stack, storybookAnatomy, storybookUrl, templateFamilies,
} from '../data/pulseCaseStudy';

const chapters = [
  { id: 'context', label: 'The problem' },
  { id: 'library', label: 'File to library' },
  { id: 'mine', label: 'My part' },
  { id: 'phases', label: 'Phases' },
  { id: 'audit', label: 'Audit' },
  { id: 'name', label: 'The name' },
  { id: 'atomic', label: 'Atomic levels' },
  { id: 'docs', label: 'Documentation' },
  { id: 'templates', label: 'Templates' },
  { id: 'build', label: 'How it was built' },
  { id: 'layers', label: 'Six layers' },
  { id: 'agents', label: 'For AI assistants' },
  { id: 'rules', label: 'Rules and checks' },
  { id: 'product', label: 'In the product' },
  { id: 'adoption', label: 'Training and ownership' },
  { id: 'results', label: 'Lessons and limits' },
];

const n = (v: number) => v.toLocaleString('en-US');
const CATEGORY_NAMES: Record<string, string> = {
  form: 'Form', 'data-display': 'Data display', navigation: 'Navigation', feedback: 'Feedback', foundations: 'Foundations',
  patterns: 'Patterns', containers: 'Containers', actions: 'Actions', documents: 'Documents',
};

/**
 * PULSE case study (2026-11-30). The whole system first (the design team's programme), then my part inside it, so a
 * reader can tell the two apart. Counts come from pulse-metrics.json and pulse-audit.json; programme content lives in
 * pulseCaseStudy.ts. No outcome is claimed that was not measured. A pinned chapter bar is the only page navigation.
 */
export default function PulseCaseStudyPage() {
  const { code, ai, figma } = metrics;
  const bc = code.byCategory;
  const cats = Object.entries(bc as Record<string, number>).sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ name: CATEGORY_NAMES[k] ?? k, n: v }));

  return (
    <>
      <Header />
      <ChapterBar chapters={chapters} />
      <main className="pk p3" id="main">
        <PulseHero
          line="The design system many product teams build on, made readable by people and AI"
          summary={<>PULSE is the design system behind a suite of enterprise life-science products: tokens, components, patterns, templates, governance and training, owned by the design team. My part: with a developer, I turned it from a Figma file into {code.components} React components and a Storybook, then wrote the files an AI assistant reads, so it builds screens from the system’s own parts instead of guessing.</>}
          meta={[
            { k: 'My role', v: 'Senior UX Designer, joined 2026' },
            { k: 'Owner', v: 'The design team' },
            { k: 'Built with', v: 'Figma, React, MUI, Storybook' },
            { k: 'My part', v: 'Code library, Storybook, AI layer' },
          ]}
          actions={
            <>
              <a className="p3-btn" href={storybookUrl} target="_blank" rel="noopener noreferrer">Open the Storybook</a>
              <a className="p3-btn p3-btn--ghost" href={galleryUrl} target="_blank" rel="noopener noreferrer">Component gallery</a>
            </>
          }
        />

        <div className="p3-lead"><Panel slot={im.screen!} /></div>

        <Part id="context" title="How do many product teams share one product language?" intro={
          <>
            <p>The products grew quickly for years. More than ten product teams designed and built features on their own, and each solved the same interface problems in its own way. The result was experiences that did not match, work done twice, and extra effort on every new feature.</p>
            <p>A component library alone would not fix that. The real problem was agreeing one set of design decisions, carrying them into code and keeping them current, without slowing down the teams relying on them.</p>
          </>
        }>
          <Grid4 items={pressures} />
        </Part>

        <section className="p3-part p3-part--ink p3-part--flush" id="library" aria-labelledby="library-h">
          <div className="p3-in p3-in--wide">
            <h2 id="library-h" className="p3-h2">From a Figma file to a library a program can read</h2>
            <p className="p3-intro">Scroll, and the variants settle into the components they became. One square is one component.</p>
          </div>
          <Converge
            from={figma.variants}
            to={code.components}
            cats={cats}
            before={<span>variants in a Figma file, with {n(figma.variables)} variables. Designers could open it. No program could read it.</span>}
            after={<span>React components in {code.categories} categories, each built from its Figma spec, each with a Storybook story.</span>}
          />
        </section>

        <Part id="mine" title="What the system already had, and what I added" intro={<p>PULSE is a team effort and was running before I joined in 2026. This page shows the whole system so the work makes sense. Where something is mine, it says so.</p>}>
          <div className="p3-mine">
            <div><h3>Already there</h3><p>The Figma library with {figma.componentPages} component pages and {n(figma.variables)} variables, foundations and tokens, documentation pages, templates and patterns, governance and training.</p></div>
            <div><h3>What I built</h3><p>With a developer: {code.components} React components from per-variant specs, {code.stories} Storybook stories, an app shell and {shellPanels.length - 1} panels, {ai.intents} intents, written rules and checks that fail the build.</p></div>
            <div><h3>What I did not measure</h3><p>Time saved, adoption across teams, and how an assistant performs with and without the layer. There are no numbers for those on this page.</p></div>
          </div>
        </Part>

        <Part id="phases" tone="ink" wide title="Eight phases, from an audit to AI assistants" intro={<p>Some ran one after another and some ran side by side. The last two never stop. Pick a phase to drive to it; where I worked on it, it says what I did.</p>}>
          <Road stops={phases} label="Phases of the programme" />
        </Part>

        <Part id="audit" title="Audit it first, then try to break it" intro={<p>Before the system, an audit across the products looked at how components were really used, not how they were meant to be. Then a reverse brainstorm asked the opposite question: how could this system break, or be quietly ignored?</p>}>
          <div className="p3-cols3">
            {auditMethod.map(c => <div key={c.title}><h3>{c.title}</h3><ul>{c.items.map(t => <li key={t}>{t}</li>)}</ul></div>)}
          </div>
          <h3 className="p3-h3">Six ways it could fail</h3>
          <FailureBoard modes={failureModes} />
          <p className="p3-p">Every one was plausible. Together they set the brief: flexible as well as consistent, clearer documentation, and governance light enough that people follow it.</p>
          <h3 className="p3-h3">When I built the code, the sources disagreed</h3>
          <p className="p3-p">I put the Figma file, the published tokens and the live product side by side. For each disagreement I had to decide which one to believe.</p>
          <StrikeRows struckLabel="The source said" keptLabel="What was true" rows={findings.map(f => ({ title: f.title, struck: f.source, kept: f.reality, noteLabel: 'What I did:', note: f.response }))} />
          <h3 className="p3-h3">Which source wins</h3>
          <ol className="p3-order">
            <li>The Figma file, and the specs read from it for each variant</li>
            <li>The published tokens, which can be out of date</li>
            <li>Screenshots of the live product, when a value looks wrong</li>
            <li>The product owner’s review comments</li>
          </ol>
        </Part>

        <Part id="name" tone="tile" title="A name people would say out loud" intro={<p>A system many teams are asked to adopt needs a name, not a project code. It also had to carry the ambition: a foundation designers and engineers could both stand behind.</p>}>
          <NameBeats beats={nameBeats} note="Lifeline is the one that shaped the work: PULSE is what teams reach for when they are stuck, so guidance and sensible defaults ship with the system, not after it." />
        </Part>

        <Part id="atomic" title="Atomic levels, so everyone knows where a part belongs" intro={<p>The value is less in the taxonomy than in the shared answer to “where does this go”, from the invisible layer of tokens up to finished screens. Press play to build a page from nothing.</p>}>
          <AtomicBuilder counts={{ atoms: bc.foundations + bc.actions, molecules: bc.form + bc.feedback, organisms: bc['data-display'] + bc.navigation + bc.containers + bc.documents, templates: bc.patterns }} />
          <h3 className="p3-h3">Tokens: the invisible layer</h3>
          <p className="p3-p">Colour, spacing, type and motion as variables, so design and engineering use the same words. In code, where a variable exists the component uses it; where a value has none, I change the variables and leave the component alone.</p>
          <TokenExplorer />
          <Counts items={[
            { v: code.icons, l: 'icons from Figma vectors' },
            { v: code.symbols, l: 'domain symbols: equipment, instruments, flags' },
            { v: code.fontWeightRoles, l: 'named font-weight roles' },
            { v: figma.componentSets, l: 'Figma component sets' },
          ]} />
        </Part>

        <Part id="docs" tone="tile" title="Documented twice: in Figma for designers, in Storybook for engineers" intro={<p>Every component has its own page in Figma, so a designer sees how it is built before dropping it into a screen. If a rule was not obvious from that page, it counted as a gap in the component. Storybook does the same job for engineers and QA, with every state in isolation.</p>}>
          <div className="p3-two">
            <div><h3 className="p3-h3">A Figma page per component</h3><div className="p3-pairs">{docAnatomy.map(d => <div key={d.title}><h3>{d.title}</h3><p>{d.body}</p></div>)}</div></div>
            <div><h3 className="p3-h3">A Storybook story per component</h3><div className="p3-pairs">{storybookAnatomy.map(d => <div key={d.title}><h3>{d.title}</h3><p>{d.body}</p></div>)}</div></div>
          </div>
          <p className="p3-p">The {code.stories} stories are mine: generated from the components, so the catalogue follows the code. A designer checks each state against the Figma variant, and a developer copies the props.</p>
          <StorybookTry storybookUrl={storybookUrl} galleryUrl={galleryUrl} />
          <Panel slot={im.buttonStory} />
          <Panel slot={im.datagrid} />
        </Part>

        <Part id="templates" title="Layouts for the workflows that repeat" intro={<p>Templates hold the structure of common enterprise work so a feature starts from something proven. Five families cover the working surface of the products. Alongside them, documented patterns settle the interaction questions that kept coming back, so a design debate has somewhere to end.</p>}>
          <Layered rows={templateFamilies.map((t, i) => ({ step: String(i + 1).padStart(2, '0'), kicker: 'Family', title: t.title, body: t.body }))} />
          <h3 className="p3-h3">In code: an app shell and {shellPanels.length - 1} panels</h3>
          <p className="p3-p">My part. The Figma template page was empty, so I took the regions every page repeats from the product’s own page structure. The code and the deviations log mark them as not from Figma, and a lint rule stops them importing the UI library underneath.</p>
          <Grid4 items={shellPanels.map(p => ({ title: p.name, body: p.job }))} />
        </Part>

        <Part id="build" tone="tile" title="Three ways to build it, and the one taken" intro={<p>Speed, scale and consistency all had to hold at once, which ruled out two of the obvious approaches.</p>}>
          <BuildOptions options={buildOptions} />
          <h3 className="p3-h3">Six smaller calls I made in the code, and what I turned down</h3>
          <StrikeRows struckLabel="Turned down" keptLabel="Chose" rows={decisions.map(d => ({ title: d.why, struck: d.instead, kept: d.decision, noteLabel: 'The cost:', note: d.cost }))} />
        </Part>

        <Part id="layers" tone="ink" title="Six layers, each built from the one below" intro={<p>Put together, it is one stack. A decision taken low down is inherited by everything above it, so no product team has to make it again. Pick a layer.</p>}>
          <LayerStack layers={stack} />
        </Part>

        <Part id="agents" title="Designed for AI assistants, not just people" intro={<p>As AI assistants became part of everyday work, the system had to make sense to them too. The shift was from documenting PULSE for people to making its structure readable by a program. This layer is mine.</p>}>
          <AssistantCompare intents={ai.intents} templates={shellPanels.length} />
          <h3 className="p3-h3">The five layers an assistant reads first</h3>
          <PersonAgent items={aiLayers} />
          <h3 className="p3-h3">Which component for which job</h3>
          <p className="p3-p">{ai.intents} intents, written by hand, name {ai.intentComponentsNamed} components between them. They matter most where two parts look alike and mean different things, such as a status and a tag. Choose what is on the screen.</p>
          <IntentChooser />
          <h3 className="p3-h3">How an assistant uses them</h3>
          <FlowDiagram />
          <h3 className="p3-h3">Five page recipes</h3>
          <Layered rows={[
            { step: '01', kicker: 'Recipe', title: 'List page', body: 'The shell and context bar, a list header with tools and a primary action, tabs with status filters, then a region for the data grid.' },
            { step: '02', kicker: 'Recipe', title: 'Wizard or create flow', body: 'A stepper header, sections of fields in the body and Back and Next in the footer.' },
            { step: '03', kicker: 'Recipe', title: 'Detail with a side panel', body: 'A list page with a flyout to view and edit, a modal to confirm and a snackbar to report success.' },
            { step: '04', kicker: 'Recipe', title: 'Form section', body: 'A grid of fields inside a section. Choices are grouped; hints and validation sit on the field.' },
            { step: '05', kicker: 'Recipe', title: 'Dashboard', body: 'KPI cards, charts with legends, trend lines in table cells and an empty state for a widget with no data.' },
          ]} />
          <h3 className="p3-h3">What one intent looks like</h3>
          <pre className="pk-code" tabIndex={0} role="region" aria-label="Example intent"><code>{intentExample}</code></pre>
        </Part>

        <Part id="rules" tone="ink" title="Rules written down, and checks that fail the build" intro={<p>Rules carried in people’s heads get skipped. I wrote them in files an assistant reads before it does anything, and put a check behind each important one.</p>}>
          <PulseTable label="The markdown files and what each one is for" head={['File', 'What it is for']} rows={[
            ['CLAUDE.md', 'The fixed rules. Take values from Figma and never invent one, use only system components in pages, fix a fault in the component and log every difference.'],
            ['The build-from-design procedure', 'The steps for turning a screenshot, a request or a Figma frame into a screen: split it into regions, match each cue to an intent, read the contract, then compose.'],
            ['The AI index and page recipes', 'An index of all the components, and the five page recipes region by region.'],
            ['The component conventions', 'How to build a component, how Figma states map to code and what each demo has to show.'],
            ['The deviations log', `Each place the code differs from Figma, with the Figma value, the reason and who asked for it (${ai.deviationsLogged} entries).`],
          ]} />
          <h3 className="p3-h3">The checks behind the rules</h3>
          <Layered rows={guards.map((g, i) => ({ step: String(i + 1).padStart(2, '0'), kicker: 'Check', title: g.title, body: g.body }))} />
          <h3 className="p3-h3">How a change travels</h3>
          <ChangeLoop steps={[
            { title: 'A screen looks wrong', body: 'Someone compares a built page with Figma or the live product and sees a difference.' },
            { title: 'Fix the component', body: 'I trace it to the component and change it in the library, which fixes every screen that uses it.' },
            { title: 'Log it', body: 'If the code now differs from Figma, the deviations log gets the Figma value and the reason.' },
            { title: 'Write the rule', body: 'A mistake that could happen again gets a written rule or a check.' },
          ]} />
          <h3 className="p3-h3">An automated accessibility scan, before and after</h3>
          <ScanBars
            rows={[
              { label: 'Elements failing colour contrast', before: audit.before.contrastNodes, after: audit.after.contrastNodes },
              { label: 'Component demos with a contrast failure', before: audit.before.contrastDemos, after: audit.after.contrastDemos },
            ]}
            caption={<>axe-core over every component demo, before and after the palette work ({audit.tool}). {audit.afterBreakdown} It is an automated scan only: no screen reader or keyboard test.</>}
          />
          <h3 className="p3-h3">One correction, side by side</h3>
          <p className="p3-p">Unselected tabs as the export read them, and as the live product draws them. Drag the handle.</p>
          <TabCompare />
        </Part>

        <Part id="product" title="Into the product, and onto screens" intro={<p>Pages in the product repo import design-system components and micro templates, and are blocked from the UI library underneath. This public copy holds one full screen built that way; the rest below are public rebuilds with generic names and made-up figures.</p>}>
          <CodePanel />
          <h3 className="p3-h3">Anatomy of one screen</h3>
          <p className="p3-p">A list page, made only of components and micro templates. Choose a region to see which one it uses.</p>
          <ScreenHotspots />
          <h3 className="p3-h3">More screens built the same way</h3>
          <ScreenShowcase screens={[
            { name: 'Capability dashboard', slot: im.screenCapability! },
            { name: 'Parameter monitoring', slot: im.screenParameters! },
            { name: 'Quality trends', slot: im.screenTrends! },
            { name: 'Annual review', slot: im.screenReview! },
            { name: 'Projects, cards', slot: im.screenCards! },
            { name: 'Projects, list', slot: im.screenList! },
          ]} />
        </Part>

        <Part id="adoption" tone="ink" title="Training, because a documented system is not an adopted one" intro={<p>Hands-on sessions across design, engineering, product and leadership: three audiences, three different things to fix. And because a system without an owner drifts, the design team owns its lifecycle: what ships, the quality bar, and adoption.</p>}>
          <Audiences items={audiences} />
          <h3 className="p3-h3">What owning it means</h3>
          <div className="p3-pairs">{ownership.map(o => <div key={o.title}><h3>{o.title}</h3><p>{o.body}</p></div>)}</div>
        </Part>

        <Part id="results" title="What held, what hurt, what I would change" intro={<p>An enterprise design system is an organisational change project that looks like a component library. Most of the lessons are about people. The counts below are of things you can open; time saved and adoption were not measured, so there is no number for either.</p>}>
          <Counts items={[
            { v: code.components, l: 'components' },
            { v: code.stories, l: 'Storybook stories' },
            { v: ai.intents, l: 'intents for assistants' },
            { v: ai.deviationsLogged, l: 'logged differences from Figma' },
          ]} />
          <Reflection cols={[
            { title: 'What held', items: ['Tokens first, components after', 'Governance and a way to contribute, defined before they were needed', 'Documentation treated as part of the system, not an add-on', 'Reading values from the file instead of redrawing it', 'Fixing the component and leaving the page alone', 'Letting a failed build do the reminding'] },
            { title: 'What hurt', items: ['Writing down decisions that had grown informally for years', 'Holding consistency without removing each product’s flexibility', 'Adoption among teams with settled ways of working', 'The Figma export missed anything beyond fills and text styles', 'Keeping the written rules and the code in step'] },
            { title: 'What I would change', items: ['Define adoption measures from day one', 'Build the learning material before the rollout, not during it', ...nextSteps.slice(0, 3)] },
          ]} />
          <h3 className="p3-h3">The limits, plainly</h3>
          <Bullets items={limits} />
        </Part>
      </main>
      <NextProject />
      <Footer />
    </>
  );
}
