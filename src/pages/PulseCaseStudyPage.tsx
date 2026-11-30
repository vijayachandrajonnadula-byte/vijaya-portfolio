import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import NextProject from '../components/case-study/NextProject';
import SectionSheet from '../components/case-study/SectionSheet';
import { Bullets, Grid4, Layered, Panel } from '../components/pulse/PulseKit';
import {
  AssistantCompare, AtomicBuilder, CodePanel, FlowDiagram, IntentChooser, LayersDiagram, ScreenHotspots, ScreenShowcase,
  StorybookTry, TabCompare, TokenExplorer,
} from '../components/pulse/PulseInteractive';
import PulseTable from '../components/pulse/PulseTable';
import { ChangeLoop, Converge, Counts, Part, PulseHero, Reflection, Road, ScanBars, StrikeRows } from '../components/pulse/PulseStory';
import '../styles/audit-pulse.css';
import '../styles/pulse-v3.css';
import metrics from '../data/pulse-metrics.json';
import audit from '../data/pulse-audit.json';
import { pulseImages as im } from '../data/pulseImages';
import {
  aiLayers, decisions, findings, galleryUrl, guards, intentExample, limits, nextSteps, shellPanels, storybookUrl,
} from '../data/pulseCaseStudy';

const sections = [
  { id: 'overview', label: 'From file to library' },
  { id: 'problem', label: 'The problem' },
  { id: 'route', label: 'The route' },
  { id: 'audit', label: 'What I found' },
  { id: 'decisions', label: 'Calls I made' },
  { id: 'components', label: 'Components' },
  { id: 'storybook', label: 'Storybook' },
  { id: 'intents', label: 'Templates and intents' },
  { id: 'rules', label: 'Rules and the scan' },
  { id: 'product', label: 'In the product' },
  { id: 'results', label: 'Results and reflection' },
];

const n = (v: number) => v.toLocaleString('en-US');
const CATEGORY_NAMES: Record<string, string> = {
  form: 'Form', 'data-display': 'Data display', navigation: 'Navigation', feedback: 'Feedback', foundations: 'Foundations',
  patterns: 'Patterns', containers: 'Containers', actions: 'Actions', documents: 'Documents',
};

/**
 * PULSE case study, third layout (2026-11-30). Full-width chapters on alternating paper and asphalt, the story told in
 * the order a reader asks it: what it became, why, the route, what turned up, the calls, the parts, the proof, the limits.
 * Every figure comes from pulse-metrics.json, pulse-audit.json or pulseCaseStudy.ts. This is the pattern the other case
 * studies can follow later.
 */
export default function PulseCaseStudyPage() {
  const { code, ai, figma } = metrics;
  const cats = Object.entries(code.byCategory as Record<string, number>).sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ name: CATEGORY_NAMES[k] ?? k, n: v }));

  return (
    <>
      <Header />
      <main className="pk p3" id="main">
        <PulseHero
          line="A design system that people and AI can read"
          summary={<>PULSE is the design system behind the screens of enterprise life-science software. It lived only in Figma. With a developer, I built it into {code.components} React components and a Storybook, then wrote the files an AI assistant reads, so it builds screens from the system’s own parts instead of guessing.</>}
          meta={[
            { k: 'My role', v: 'Senior UX Designer' },
            { k: 'Year', v: '2026 to now' },
            { k: 'Built with', v: 'Figma, React, MUI, Storybook' },
            { k: 'Team', v: 'Me and a developer' },
          ]}
          actions={
            <>
              <a className="p3-btn" href={storybookUrl} target="_blank" rel="noopener noreferrer">Open the Storybook</a>
              <a className="p3-btn p3-btn--ghost" href={galleryUrl} target="_blank" rel="noopener noreferrer">Component gallery</a>
            </>
          }
        />

        <div className="p3-lead"><Panel slot={im.screen!} /></div>

        <section className="p3-part p3-part--ink p3-part--flush" id="overview" aria-labelledby="overview-h">
          <div className="p3-in p3-in--wide">
            <h2 id="overview-h" className="p3-h2">From a Figma file to a library a program can read</h2>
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

        <Part id="problem" title="Give an assistant a screenshot. What does it build?" intro={
          <p>
            Without written notes, it picks whatever looks close: a chip where a status belongs, guessed spacing, the UI library imported straight
            into the page. Each one passes a quick look. Together they pull the screen away from the design. Switch between the two set-ups below.
          </p>
        }>
          <AssistantCompare intents={ai.intents} templates={shellPanels.length} />
          <h3 className="p3-h3">What the system had to become</h3>
          <Grid4 items={[
            { title: 'Readable', body: 'A program can read the list of components with their props and defaults, outside Figma.' },
            { title: 'Correct', body: 'The code follows the Figma file for each state, and any difference is written down.' },
            { title: 'Governed', body: 'The rules have an owner, and a change follows written steps that nobody has to remember.' },
            { title: 'Used', body: 'The system only helps once screens are built from it. In this public copy, one full screen is built so far.' },
          ]} />
        </Part>

        <Part id="route" tone="ink" title="Six steps, from a file to a system" intro={<p>Some ran one after another and some overlapped. The last two are still going. Pick a step to drive to it.</p>}>
          <Road stops={[
            { title: 'Read and verify', body: `I started from the Figma file: ${figma.componentPages} component pages and ${n(figma.variables)} variables. It was a good source, but nothing else was written down that a program could use.` },
            { title: 'Turn the file into specs', body: 'I extracted the size, spacing, colour and text style of every variant into data files. No value is typed from memory, and the build runs offline.' },
            { title: 'Build the components', body: `With a developer, I built ${code.components} React components from those specs. Each has a demo of its variants and states, and its own Storybook story.` },
            { title: 'Write the micro templates', body: `An app shell and ${shellPanels.length - 1} panels for the regions every enterprise page repeats, so a page starts from known pieces.` },
            { title: 'Write the rules and decisions', body: `Rules in markdown, then ${ai.intents} intents that match a job on the screen to a component, and five page recipes.`, tag: 'Ongoing' },
            { title: 'Govern it and bring it in', body: 'Checks that fail the build, a log of every difference from Figma, and a rule that product pages import only from the library.', tag: 'Ongoing' },
          ]} />
        </Part>

        <Part id="audit" title="The sources disagreed, so I checked them before building" intro={
          <p>I put the Figma file, the published tokens and the live product side by side. A system in use for years drifts, and for each disagreement I had to decide which one to believe.</p>
        }>
          <StrikeRows struckLabel="The source said" keptLabel="What was true" rows={findings.map(f => ({ title: f.title, struck: f.source, kept: f.reality, noteLabel: 'What I did:', note: f.response }))} />
          <h3 className="p3-h3">Which source wins</h3>
          <ol className="p3-order">
            <li>The Figma file, and the specs read from it for each variant</li>
            <li>The published tokens, which can be out of date</li>
            <li>Screenshots of the live product, when a value looks wrong</li>
            <li>The product owner’s review comments</li>
          </ol>
        </Part>

        <Part id="decisions" tone="tile" title="Six calls, and what I turned down" intro={<p>Each call had an easier option next to it. This is what I chose, what I did not, and what it costs.</p>}>
          <StrikeRows struckLabel="Turned down" keptLabel="Chose" rows={decisions.map(d => ({ title: d.why, struck: d.instead, kept: d.decision, noteLabel: 'The cost:', note: d.cost }))} />
        </Part>

        <Part id="components" title={`${code.components} components, built to match the file`} intro={
          <p>Each takes its sizes, states and name from Figma. They are React components on MUI, filed in {code.categories} categories. Below, I group them into atomic levels to show how they stack. Press play to build a page from nothing.</p>
        }>
          <AtomicBuilder counts={{ atoms: code.byCategory.foundations + code.byCategory.actions, molecules: code.byCategory.form + code.byCategory.feedback, organisms: code.byCategory['data-display'] + code.byCategory.navigation + code.byCategory.containers + code.byCategory.documents, templates: code.byCategory.patterns }} />
          <h3 className="p3-h3">Values come from variables</h3>
          <p className="p3-p">Figma already held type, spacing and colour as variables. I kept them and made them available in code. Where a value has no variable, I change the variables and leave the component alone.</p>
          <TokenExplorer />
          <Counts items={[
            { v: code.icons, l: 'icons from Figma vectors' },
            { v: code.symbols, l: 'domain symbols: equipment, instruments, flags' },
            { v: code.fontWeightRoles, l: 'named font-weight roles' },
            { v: figma.componentSets, l: 'Figma component sets' },
          ]} />
        </Part>

        <Part id="storybook" tone="tile" title="Every state, in one place" intro={
          <p>People browse a library before they trust it. The demos live in {code.stories} Storybook stories, generated from the components so the catalogue follows the code. A designer checks default, hover, focus, disabled and error against Figma. A developer copies the props.</p>
        }>
          <StorybookTry storybookUrl={storybookUrl} galleryUrl={galleryUrl} />
          <Panel slot={im.buttonStory} />
          <Panel slot={im.datagrid} />
        </Part>

        <Part id="intents" title="Templates for the regions, intents for the choices" intro={
          <p>Components alone still leave an assistant to invent the page around them, and to choose between parts that look alike. The Figma template page was empty, so I took the repeating regions from the product’s own page structure, then wrote {ai.intents} intents by hand that name {ai.intentComponentsNamed} components between them.</p>
        }>
          <h3 className="p3-h3">An app shell and {shellPanels.length - 1} panels</h3>
          <Grid4 items={shellPanels.map(p => ({ title: p.name, body: p.job }))} />
          <p className="p3-p">Figma has no templates to back them, so the code and the deviations log mark them as not from Figma. A lint rule stops templates importing the UI library underneath.</p>
          <h3 className="p3-h3">Which component for which job</h3>
          <p className="p3-p">The intents matter most where two parts look alike and mean different things, such as a status and a tag. Choose what is on the screen.</p>
          <IntentChooser />
          <h3 className="p3-h3">How an assistant uses them</h3>
          <FlowDiagram />
          <h3 className="p3-h3">The five layers it reads first</h3>
          <LayersDiagram layers={aiLayers} />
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

        <Part id="rules" tone="ink" title="Rules written down, and checks that fail the build" intro={
          <p>Rules carried in people’s heads get skipped. I wrote them in files an assistant reads before it does anything, and put a check behind each important one.</p>
        }>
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

        <Part id="product" title="Into the product, and onto screens" intro={
          <p>Pages in the product repo import design-system components and micro templates, and are blocked from the UI library underneath. This public copy holds one full screen built that way. It does not show how the library holds up across a whole product, and I have not measured adoption.</p>
        }>
          <CodePanel />
          <h3 className="p3-h3">Anatomy of one screen</h3>
          <p className="p3-p">A list page, made only of components and micro templates. Choose a region to see which one it uses.</p>
          <ScreenHotspots />
          <h3 className="p3-h3">More screens built the same way</h3>
          <p className="p3-p">Public copies rebuilt from the system, with generic names and made-up figures. They show its range, not its adoption.</p>
          <ScreenShowcase screens={[
            { name: 'Capability dashboard', slot: im.screenCapability! },
            { name: 'Parameter monitoring', slot: im.screenParameters! },
            { name: 'Quality trends', slot: im.screenTrends! },
            { name: 'Annual review', slot: im.screenReview! },
            { name: 'Projects, cards', slot: im.screenCards! },
            { name: 'Projects, list', slot: im.screenList! },
          ]} />
        </Part>

        <Part id="results" tone="ink" title="What held, what hurt, what I would change" intro={
          <p>The counts are of things you can open. I have not measured time saved or adoption, so there is no number for either.</p>
        }>
          <Counts items={[
            { v: code.components, l: 'components' },
            { v: code.stories, l: 'Storybook stories' },
            { v: ai.intents, l: 'intents for assistants' },
            { v: ai.deviationsLogged, l: 'logged differences from Figma' },
          ]} />
          <Reflection cols={[
            { title: 'What held', items: ['Reading values from the file instead of redrawing it', 'Fixing the component and leaving the page alone', 'Letting a failed build do the reminding', 'Logging every difference next to the Figma value'] },
            { title: 'What hurt', items: ['The export missed anything beyond fills and text styles', 'Some values that look backwards turn out to be right', 'Keeping the written rules and the code in step', 'Proving the effect: there is no measurement yet'] },
            { title: 'What I would do next', items: nextSteps.slice(0, 4) },
          ]} />
          <h3 className="p3-h3">The limits, plainly</h3>
          <Bullets items={limits} />
        </Part>
      </main>
      <SectionSheet sections={sections} variant="full" />
      <NextProject />
      <Footer />
    </>
  );
}
