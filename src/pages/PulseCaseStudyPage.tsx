import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import NextProject from '../components/case-study/NextProject';
import ChapterBar from '../components/case-study/ChapterBar';
import { Grid4, Layered, Panel } from '../components/pulse/PulseKit';
import {
  AssistantCompare, AtomicBuilder, CodePanel, FlowDiagram, IntentChooser, ScreenHotspots, ScreenShowcase,
  StorybookTry, TabCompare, TokenExplorer,
} from '../components/pulse/PulseInteractive';
import PulseTable from '../components/pulse/PulseTable';
import { ChangeLoop, Converge, Counts, Part, PulseHero, Reflection, Road, ScanBars, StrikeRows } from '../components/pulse/PulseStory';
import { Audiences, BuildOptions, FailureBoard, LayerStack, NameBeats, PersonAgent, WrapperPeel } from '../components/pulse/PulseStory2';
import '../styles/audit-pulse.css';
import '../styles/pulse-v3.css';
import '../styles/pulse-v3b.css';
import metrics from '../data/pulse-metrics.json';
import audit from '../data/pulse-audit.json';
import { pulseImages as im } from '../data/pulseImages';
import {
  aiLayers, audiences, auditMethod, buildOptions, decisions, docAnatomy, failureModes, findings, galleryUrl, guards, intentExample,
  nameBeats, ownership, phases, pressures, shellPanels, stack, storybookAnatomy, storybookUrl, templateFamilies,
} from '../data/pulseCaseStudy';

/** Chapter list for the rail, grouped by the five acts of the story. */
const chapters = [
  { id: 'context', label: 'They had a system' },
  { id: 'phases', label: 'How it was built' },
  { id: 'audit', label: 'Audit' },
  { id: 'name', label: 'The name' },
  { id: 'drift', label: 'Figma and code drifted' },
  { id: 'rebuild', label: 'Rebuilt on MUI' },
  { id: 'library', label: 'File to library' },
  { id: 'process', label: 'Wrapper to React' },
  { id: 'calls', label: 'Calls I made' },
  { id: 'atomic', label: 'Atomic levels' },
  { id: 'docs', label: 'Documentation' },
  { id: 'templates', label: 'Templates' },
  { id: 'layers', label: 'Six layers' },
  { id: 'agents', label: 'For AI assistants' },
  { id: 'rules', label: 'Rules and checks' },
  { id: 'product', label: 'In the product' },
  { id: 'adoption', label: 'Training and ownership' },
  { id: 'results', label: 'Lessons and next' },
];

const n = (v: number) => v.toLocaleString('en-US');
const CATEGORY_NAMES: Record<string, string> = {
  form: 'Form', 'data-display': 'Data display', navigation: 'Navigation', feedback: 'Feedback', foundations: 'Foundations',
  patterns: 'Patterns', containers: 'Containers', actions: 'Actions', documents: 'Documents',
};

/**
 * PULSE case study (2026-11-30), told as a story in five acts:
 *  1. They already had a design system, and a Storybook.   2. The two never matched.
 *  3. I joined and rebuilt it on MUI: a Figma wrapper first, then React.   4. Made readable by AI assistants.
 *  5. Proof, people and lessons.
 * The team's work and mine are told apart on the page. Counts come from pulse-metrics.json and pulse-audit.json; the
 * programme content lives in pulseCaseStudy.ts. No outcome is claimed that was not measured.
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
          line="A design system that already existed, rebuilt on MUI so Figma, code and AI finally agree"
          summary={<>The team already had PULSE: a Figma library and a Storybook, used across many products. The two never quite matched, and every attempt to connect them broke somewhere. When I joined in 2026, I rebuilt it on MUI: first in Figma, as a PULSE wrapper on top of MUI’s components, then in React with a developer, then with the files an AI assistant reads.</>}
          meta={[
            { k: 'My role', v: 'Senior UX Designer, joined 2026' },
            { k: 'Owner', v: 'The design team' },
            { k: 'Built with', v: 'Figma, MUI, React, Storybook' },
            { k: 'My part', v: 'The MUI rebuild, code library, AI layer' },
          ]}
          actions={
            <>
              <a className="p3-btn" href={storybookUrl} target="_blank" rel="noopener noreferrer">Open the Storybook</a>
              <a className="p3-btn p3-btn--ghost" href={galleryUrl} target="_blank" rel="noopener noreferrer">Component gallery</a>
            </>
          }
        />

        <div className="p3-lead"><Panel slot={im.screen!} /></div>

        {/* ===== Act 1: they already had one ===== */}
        <Part id="context" act={1} title="They already had a design system, and a Storybook" intro={
          <>
            <p>The products had grown quickly for years. More than ten product teams designed and built features on their own, and each solved the same interface problems its own way: experiences that did not match, work done twice, extra effort on every feature.</p>
            <p>PULSE was the design team’s answer. A Figma library with {figma.componentPages} component pages and {n(figma.variables)} variables, a Storybook of coded components, templates, patterns, governance and training. It had to hold four things at once.</p>
          </>
        }>
          <Grid4 items={pressures} />
        </Part>

        <Part id="phases" tone="ink" wide title="How the team built it, in eight phases" intro={<p>Some phases ran one after another and some side by side; the last two never stop. Pick a phase. Where I came in later, it says what I did.</p>}>
          <Road stops={phases} label="Phases of the programme" />
        </Part>

        <Part id="audit" title="Audit it first, then try to break it" intro={<p>Before the system, an audit across the products looked at how components were really used, not how they were meant to be. Then a reverse brainstorm asked the opposite question: how could this system break, or be quietly ignored?</p>}>
          <div className="p3-cols3">
            {auditMethod.map(c => <div key={c.title}><h3>{c.title}</h3><ul>{c.items.map(t => <li key={t}>{t}</li>)}</ul></div>)}
          </div>
          <h3 className="p3-h3">Six ways it could fail</h3>
          <FailureBoard modes={failureModes} />
          <p className="p3-p">Every one was plausible, and one of them came true in a way nobody listed: the design and the code drifted apart.</p>
        </Part>

        <Part id="name" tone="tile" title="A name people would say out loud" intro={<p>A system many teams are asked to adopt needs a name, not a project code, and it had to carry the ambition: a foundation designers and engineers could both stand behind.</p>}>
          <NameBeats beats={nameBeats} note="Lifeline is the one that shaped the work: PULSE is what teams reach for when they are stuck, so guidance and sensible defaults ship with the system, not after it." />
        </Part>

        {/* ===== Act 2: the two never matched ===== */}
        <Part id="drift" act={2} tone="ink" title="Figma said one thing. The code said another." intro={
          <>
            <p>The Figma library and the Storybook were built side by side and kept in step by hand. They drifted. The team tried to connect them, and every attempt hit the same kinds of problem: values that disagreed, tokens older than the file, fonts that changed between a master component and its instances, an export that dropped half the styling.</p>
            <p>A screen could pass review in Figma and look different in the product. These are the disagreements I found when I put the sources side by side.</p>
          </>
        }>
          <StrikeRows struckLabel="The source said" keptLabel="What was true" rows={findings.map(f => ({ title: f.title, struck: f.source, kept: f.reality, noteLabel: 'What I did:', note: f.response }))} />
          <h3 className="p3-h3">The order I trust them in now</h3>
          <ol className="p3-order">
            <li>The Figma file, and the specs read from it for each variant</li>
            <li>The published tokens, which can be out of date</li>
            <li>Screenshots of the live product, when a value looks wrong</li>
            <li>The product owner’s review comments</li>
          </ol>
        </Part>

        {/* ===== Act 3: I joined, and rebuilt it on MUI ===== */}
        <Part id="rebuild" act={3} title="That is when I joined. I stopped patching the link and rebuilt it on MUI." intro={
          <>
            <p>Connecting two things that were built apart kept failing, so I rebuilt both from one base. The code was going to run on MUI, so the Figma library should start from MUI too.</p>
            <p>In Figma, every PULSE component became a wrapper on top of MUI’s own component: MUI keeps the structure and the states, the wrapper sets PULSE’s tokens, names and look. Then the same pairing went into React. Because both sides start from the same parts, a difference between them is now a bug you can find, not a matter of opinion.</p>
          </>
        }>
          <WrapperPeel />
          <h3 className="p3-h3">Three ways to build it, and the one taken</h3>
          <BuildOptions options={buildOptions} />
          <div className="p3-mine">
            <div><h3>Already there</h3><p>The PULSE design language, its foundations and tokens, the documentation, templates and patterns, governance and training.</p></div>
            <div><h3>What I built</h3><p>The MUI-based Figma library with PULSE wrappers; with a developer, {code.components} React components, {code.stories} Storybook stories, an app shell and {shellPanels.length - 1} panels, {ai.intents} intents, written rules and checks that fail the build.</p></div>
            <div><h3>What I did not measure</h3><p>Time saved, adoption across teams, and how an assistant performs with and without the layer. There is no number for those on this page.</p></div>
          </div>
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
            before={<span>variants in the Figma file, with {n(figma.variables)} variables. Designers could open it. No program could read it.</span>}
            after={<span>React components on MUI, in {code.categories} categories, each built from its Figma spec, each with a Storybook story.</span>}
          />
        </section>

        <Part id="process" title="From the wrapper to React, step by step" intro={<p>Some steps followed one another and some overlapped. The last two are still going.</p>}>
          <Layered rows={[
            { step: '01', kicker: 'Step', title: 'Read and verify', body: `I started from the Figma file: ${figma.componentPages} component pages and ${n(figma.variables)} variables, and checked it against the live product.` },
            { step: '02', kicker: 'Step', title: 'Turn the file into specs', body: 'I extracted the size, spacing, colour and text style of every variant into data files. No value is typed from memory, and the build runs offline.' },
            { step: '03', kicker: 'Step', title: 'Build the components on MUI', body: `With a developer, ${code.components} React components, each a PULSE wrapper around its MUI component, each with a demo of its variants and states and its own Storybook story.` },
            { step: '04', kicker: 'Step', title: 'Write the micro templates', body: `An app shell and ${shellPanels.length - 1} panels for the regions every enterprise page repeats, so a page starts from known pieces.` },
            { step: '05', kicker: 'Ongoing', title: 'Write the rules and decisions', body: `Rules in markdown, then ${ai.intents} intents that match a job on the screen to a component, and five page recipes.` },
            { step: '06', kicker: 'Ongoing', title: 'Govern it and bring it into the product', body: 'Checks that fail the build, a log of every difference from Figma, and a rule that product pages import only from the library.' },
          ]} />
        </Part>

        <Part id="calls" tone="tile" title="Six calls I made in the code, and what I turned down" intro={<p>Each call had an easier option next to it. This is what I chose, what I did not, and what it costs.</p>}>
          <StrikeRows struckLabel="Turned down" keptLabel="Chose" rows={decisions.map(d => ({ title: d.why, struck: d.instead, kept: d.decision, noteLabel: 'The cost:', note: d.cost }))} />
        </Part>

        <Part id="atomic" title="Atomic levels, so everyone knows where a part belongs" intro={<p>The value is less in the taxonomy than in the shared answer to “where does this go”, from tokens up to finished screens. Press play to build a page from nothing.</p>}>
          <AtomicBuilder counts={{ atoms: bc.foundations + bc.actions, molecules: bc.form + bc.feedback, organisms: bc['data-display'] + bc.navigation + bc.containers + bc.documents, templates: bc.patterns }} />
          <h3 className="p3-h3">Tokens: the invisible layer</h3>
          <p className="p3-p">Colour, spacing, type and motion as variables, so design and engineering use the same words. Where a variable exists, a component uses it; where a value has none, I change the variables and leave the component alone.</p>
          <TokenExplorer />
          <Counts items={[
            { v: code.icons, l: 'icons from Figma vectors' },
            { v: code.symbols, l: 'domain symbols: equipment, instruments, flags' },
            { v: code.fontWeightRoles, l: 'named font-weight roles' },
            { v: figma.componentSets, l: 'Figma component sets' },
          ]} />
        </Part>

        <Part id="docs" tone="tile" title="Documented twice: in Figma for designers, in Storybook for engineers" intro={<p>Every component has its own page in Figma, so a designer sees how it is built before dropping it into a screen; if a rule was not obvious from that page, it counted as a gap in the component. Storybook does the same job for engineers and QA. The Storybook you can open here is the rebuilt one: its {code.stories} stories are generated from the components, so it cannot drift from the code again.</p>}>
          <div className="p3-two">
            <div><h3 className="p3-h3">A Figma page per component</h3><div className="p3-pairs">{docAnatomy.map(d => <div key={d.title}><h3>{d.title}</h3><p>{d.body}</p></div>)}</div></div>
            <div><h3 className="p3-h3">A Storybook story per component</h3><div className="p3-pairs">{storybookAnatomy.map(d => <div key={d.title}><h3>{d.title}</h3><p>{d.body}</p></div>)}</div></div>
          </div>
          <StorybookTry storybookUrl={storybookUrl} galleryUrl={galleryUrl} />
          <Panel slot={im.buttonStory} />
          <Panel slot={im.datagrid} />
        </Part>

        <Part id="templates" title="Layouts for the workflows that repeat" intro={<p>Templates hold the structure of common enterprise work, so a feature starts from something proven. Five families cover the working surface of the products, and documented patterns settle the interaction questions that kept coming back.</p>}>
          <Layered rows={templateFamilies.map((t, i) => ({ step: String(i + 1).padStart(2, '0'), kicker: 'Family', title: t.title, body: t.body }))} />
          <h3 className="p3-h3">In code: an app shell and {shellPanels.length - 1} panels</h3>
          <p className="p3-p">My part. The Figma template page was empty, so I took the regions every page repeats from the product’s own page structure. The code and the deviations log mark them as not from Figma, and a lint rule stops them importing MUI directly.</p>
          <Grid4 items={shellPanels.map(p => ({ title: p.name, body: p.job }))} />
        </Part>

        <Part id="layers" tone="ink" title="Six layers, each built from the one below" intro={<p>Put together, it is one stack. A decision taken low down is inherited by everything above it, so no product team has to make it again. Pick a layer.</p>}>
          <LayerStack layers={stack} />
        </Part>

        {/* ===== Act 4: readable by AI ===== */}
        <Part id="agents" act={4} title="Then I made it readable by AI assistants" intro={<p>With Figma and code finally in step, there was one more reader to serve. An AI assistant given a screenshot and a library with no written notes picks whatever looks close. I wrote the files it reads first, so it builds from the system’s own parts.</p>}>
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

        {/* ===== Act 5: proof, people, lessons ===== */}
        <Part id="rules" act={5} tone="ink" title="So it cannot drift again: rules, checks and a scan" intro={<p>The drift happened because keeping things in step depended on people remembering. I wrote the rules in files an assistant reads before it does anything, and put a check behind each important one.</p>}>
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

        <Part id="product" title="Into the product, and onto screens" intro={<p>Pages in the product repo import design-system components and micro templates, and are blocked from MUI underneath. This public copy holds one full screen built that way; the rest below are public rebuilds with generic names and made-up figures.</p>}>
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

        <Part id="adoption" tone="ink" title="Training, because a documented system is not an adopted one" intro={<p>Hands-on sessions across design, engineering, product and leadership: three audiences, three different things to fix. And because a system without an owner drifts, as this one did, the design team owns its lifecycle: what ships, the quality bar and adoption.</p>}>
          <Audiences items={audiences} />
          <h3 className="p3-h3">What owning it means</h3>
          <div className="p3-pairs">{ownership.map(o => <div key={o.title}><h3>{o.title}</h3><p>{o.body}</p></div>)}</div>
        </Part>

        <Part id="results" title="What held, what hurt, what comes next" intro={<p>An enterprise design system is an organisational change project that looks like a component library, and most of the lessons are about people. Every count below is something you can open and try.</p>}>
          <Counts items={[
            { v: code.components, l: 'components' },
            { v: code.stories, l: 'Storybook stories' },
            { v: ai.intents, l: 'intents for assistants' },
            { v: ai.deviationsLogged, l: 'logged differences from Figma' },
          ]} />
          <Reflection cols={[
            { title: 'What held', items: ['Starting Figma and code from the same MUI parts', 'Tokens first, components after', 'Reading values from the file instead of redrawing it', 'Fixing the component and leaving the page alone', 'Letting a failed build do the reminding'] },
            { title: 'What hurt', items: ['Two libraries built apart, kept in step by hand', 'Writing down decisions that had grown informally for years', 'Holding consistency without removing each product’s flexibility', 'The Figma export missed anything beyond fills and text styles'] },
            { title: 'What comes next', items: [
              'Bring more product screens onto the library, one region at a time',
              'Check every component against Figma automatically with visual regression',
              'Measure how much faster screens get built with the AI layer in place',
              'Grow the intents and page recipes as new patterns settle',
            ] },
          ]} />
        </Part>
      </main>
      <NextProject />
      <Footer />
    </>
  );
}
