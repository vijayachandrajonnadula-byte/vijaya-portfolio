import { useEffect, useState, type ReactNode } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import NextProject from '../components/case-study/NextProject';
import {
  Bullets, CaseHero, CaseShell, Cards3, Grid4, Layered, Panel, Sec, Stats, Timeline, type Section,
} from '../components/pulse/PulseKit';
import {
  AssistantCompare, AtomicBuilder, CodePanel, FlowDiagram, IntentChooser, LayersDiagram, ScreenHotspots, ScreenShowcase,
  StorybookTry, TabCompare, TokenExplorer,
} from '../components/pulse/PulseInteractive';
import PulseTable from '../components/pulse/PulseTable';
import { AuditBlock, Tldr } from '../components/pulse/PulseBlocks';
import '../styles/audit-pulse.css';
import metrics from '../data/pulse-metrics.json';
import audit from '../data/pulse-audit.json';
import { pulseImages as im } from '../data/pulseImages';
import {
  aiLayers, findings, galleryUrl, guards, intentExample, limits, nextSteps, shellPanels, storybookUrl,
} from '../data/pulseCaseStudy';

/** The sections, in order. The ids drive the side navigation. */
const sections: Section[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'The problem' },
  { id: 'audit', label: 'What I found' },
  { id: 'approach', label: 'Approach' },
  { id: 'components', label: 'Components' },
  { id: 'storybook', label: 'Storybook' },
  { id: 'templates', label: 'Micro templates' },
  { id: 'decisions', label: 'Decision layer' },
  { id: 'rules', label: 'Rules and governance' },
  { id: 'product', label: 'In the product' },
  { id: 'results', label: 'Results and reflection' },
];

const n = (v: number) => v.toLocaleString('en-US');

const Table = PulseTable;

export default function PulseCaseStudyPage() {
  const { code, ai, figma } = metrics;
  const bc = code.byCategory as Record<string, number>;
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
          kicker="Case study · Design system"
          minutes={minutes}
          title="PULSE: one design system for many product screens, readable by people and by AI"
          summary="PULSE is the design system for the screens of enterprise life-science software, with shared components, tokens and rules. It existed only in Figma. With a developer, I built it into React components and Storybook and added files an AI assistant can read, so that it assembles screens from the system’s own parts."
          evidence={<><b>One measured result:</b> in an automated axe-core scan of every component demo, colour-contrast failures fell from {audit.before.contrastNodes} to {audit.after.contrastNodes} elements ({audit.before.contrastDemos} demos to {audit.after.contrastDemos}). <a className="pk-link" href="#rules">See the scan</a>.</>}
          meta={[
            { k: 'Role', v: 'Senior UX Designer' },
            { k: 'Year', v: '2026 to now' },
            { k: 'Platform', v: 'Figma, React, MUI, Storybook' },
            { k: 'Focus', v: 'Design system, AI-readable layer' },
          ]}
          actions={
            <>
              <a className="btn-c" href={storybookUrl} target="_blank" rel="noopener noreferrer">Open the Storybook</a>
              <a className="btn-c btn-c--ghost" href={galleryUrl} target="_blank" rel="noopener noreferrer">Component gallery</a>
              <p className="pk-hero__start">New to it? Start at <a href={`${storybookUrl}?path=/story/actions-button--playground`} target="_blank" rel="noopener noreferrer">Button, the playground story</a>, then open <a href={`${storybookUrl}?path=/story/data-display-datagrid--all-variants`} target="_blank" rel="noopener noreferrer">DataGrid</a>, the biggest component.</p>
            </>
          }
        />

        <CaseShell
          sections={sections}
          side={[
            { k: 'Role', v: 'Senior UX Designer, joined 2026' },
            { k: 'Built with', v: 'A developer, on the React components and the AI layer' },
            { k: 'Status', v: 'Built and hosted. One full product screen is built from it in this public copy' },
          ]}
        >
          <Tldr rows={[
            { k: 'Problem', body: 'PULSE lived in Figma with nothing a program could read, so AI assistants guessed which component to use.', to: 'problem', toLabel: 'The problem' },
            { k: 'The layers', body: 'React components built from the file, then micro templates, intents, written rules and build checks.', to: 'approach', toLabel: 'Approach' },
            { k: 'Proof', body: `In an axe-core scan, contrast failures went from ${audit.before.contrastNodes} to ${audit.after.contrastNodes} elements. ${audit.after.contrastDemos} demos are still flagged, mostly for disabled samples.`, to: 'rules', toLabel: 'The scan' },
            { k: 'Limits', body: 'One full screen is built from it here. I have no controlled AI comparison, no screen reader test and no measure of time saved.', to: 'results', toLabel: 'All limits' },
            { k: 'Look first', body: 'Open the Button playground in Storybook, then DataGrid.', to: 'storybook', toLabel: 'Storybook' },
          ]} />

          {/* 01 */}
          <Sec
            id="overview" n={1} label="Overview" title="A design system that people and AI assistants can both build with"
            intro={
              <>
                <p>
                  PULSE already had a Figma library, and product teams were building on it. None of it was in a form a program could read. There was no list of
                  components, no record of which one fits which job and no written rules, so an AI assistant given a screenshot had to guess.
                </p>
                <p>
                  When I joined as Senior UX Designer, I left the design as it was and built what was missing around it, so that the system could be read.
                </p>
              </>
            }
          >
            <Cards3 cards={[
              { icon: 'search', title: 'The problem', items: ['The library could be opened in Figma but no program could read it', 'Nothing said which component fits which job', 'Assistants guessed, and a believable wrong guess is costly in regulated software'] },
              { icon: 'layers', title: 'What I did', items: ['Built React components from the Figma spec', 'Added micro templates for page regions that repeat', 'Wrote rules in markdown, a decision layer and governance'] },
              { icon: 'check', title: 'Where it stands', items: ['One full product screen is built from it in this public copy', 'I have not measured time saved or adoption', 'Every difference from Figma is written down'] },
            ]} />
            <Stats items={[
              { v: code.components, l: 'components' },
              { v: code.stories, l: 'Storybook stories' },
              { v: ai.intents, l: 'intents mapping a job to a component' },
              { v: ai.deviationsLogged, l: 'logged differences from Figma' },
            ]} />
            <p className="pk-foot">Built from {n(figma.variants)} Figma variants.</p>
          </Sec>

          {/* 02 */}
          <Sec
            id="problem" n={2} label="The problem" title="Assistants were guessing which component to use"
            intro={
              <p>
                Give an assistant a screenshot and a library with no written notes, and it picks whatever looks close. It uses a chip where a
                status belongs, guesses the spacing and imports the UI library straight into the page. Any one of these can pass a quick look, but together
                they pull the screen away from the design. The switch below compares that with an assistant that has files to read.
              </p>
            }
          >
            <AssistantCompare intents={ai.intents} templates={shellPanels.length} />
            <Grid4 items={[
              { title: 'Readable', body: 'A program can read the list of components with their props and defaults, outside Figma.' },
              { title: 'Correct', body: 'The code follows the Figma file for each state, and any difference is written down.' },
              { title: 'Governed', body: 'The rules have an owner, and a change follows written steps that nobody has to remember.' },
              { title: 'Used', body: 'The system only helps once screens are built from it. In this public copy only one full screen is built so far.' },
            ]} />
          </Sec>

          {/* 03 */}
          <Sec id="audit" n={3} label="What I found" title="I compared the sources before building anything" intro={<p>I put the Figma file, the published tokens and the live product side by side. They disagreed in places, as a system in use for years tends to. For each disagreement I had to decide which source to follow.</p>}>
            <Cards3 cards={[
              { icon: 'search', title: 'How I checked', items: ['Compared extracted values with the live product', 'Looked into every mismatch to find its cause', 'Wrote down which source wins when two disagree'] },
              { icon: 'layers', title: 'What turned up', items: ['Default and hover values that looked swapped', 'Published tokens that were older than the file', 'Font overrides missing from the export'] },
              { icon: 'unlock', title: 'What it changed', items: ['I follow the Figma file over older tokens', 'I check a value that looks backwards against the product', 'Each fix was written down as a rule'] },
            ]} />
            <Table label="Findings from comparing the source with the live product" head={['Finding', 'The source says', 'What was true', 'What I did']} rows={findings.map(f => [f.title, f.source, f.reality, f.response])} />
          </Sec>

          {/* 04 */}
          <Sec id="approach" n={4} label="Approach" title="Six steps from a Figma file to a system an assistant can read" intro={<p>Some steps followed one another and some overlapped. The last two are still going. What they produced is the set of layers below, which an assistant reads before it builds.</p>}>
            <Timeline steps={[
              { title: 'Read and verify', body: `I started from the Figma file, which has ${figma.componentPages} component pages and ${n(figma.variables)} variables. The file was a good source, but I found nothing else written down that a program could use.` },
              { title: 'Turn the file into specs', body: 'I extracted the size, spacing, colour and text style of every variant into data files. No value is typed from memory, and the build runs offline.' },
              { title: 'Build the components', body: `With a developer, I built ${code.components} React components from those specs. Each has a demo of its variants and states and its own Storybook story.` },
              { title: 'Write the micro templates', body: `An app shell and ${shellPanels.length - 1} panels for the regions that every enterprise page repeats, so a page starts from known pieces.` },
              { title: 'Write the rules and the decision layer', body: `I wrote the rules in markdown, then ${ai.intents} intents that match a job on the screen to a component, and five page recipes.`, tag: 'Ongoing' },
              { title: 'Add governance and bring it into the product', body: 'Checks that fail the build, a log of differences from Figma and a rule that product pages import only from the library.', tag: 'Ongoing' },
            ]} />
            <h3 className="pk-h3">The five layers an assistant reads</h3>
            <p className="pk-p">Choose a layer to see what is in it.</p>
            <LayersDiagram layers={aiLayers} />
          </Sec>

          {/* 05 */}
          <Sec id="components" n={5} label="Components" title={`${code.components} components, built to match the file`} intro={<p>Each component takes its sizes, states and name from the Figma file. They are React components on MUI 9, filed in {code.categories} categories. I also group them into four atomic design levels, from the smallest parts up to whole page regions. That grouping is only for this page. The code keeps the categories.</p>}>
            <AtomicBuilder counts={{ atoms: bc.foundations + bc.actions, molecules: bc.form + bc.feedback, organisms: bc['data-display'] + bc.navigation + bc.containers + bc.documents, templates: bc.patterns }} />
            <h3 className="pk-h3">Values come from variables</h3>
            <p className="pk-p">Figma already held type, spacing and colour as variables, so I kept them and made them available in code. Where a variable exists, the component uses it and nothing is typed by hand. Where a value has no variable, I change the variables and leave the component alone.</p>
            <TokenExplorer />
            <Stats items={[
              { v: n(code.icons), l: 'icons from Figma vectors' },
              { v: n(code.symbols), l: 'domain symbols: equipment, instruments, flags' },
              { v: code.fontWeightRoles, l: 'named font-weight roles' },
              { v: figma.componentSets, l: 'Figma component sets' },
            ]} />
          </Sec>

          {/* 06 */}
          <Sec id="storybook" n={6} label="Storybook" title="Each component’s states in Storybook" intro={<p>People need to browse a library before they will use it. The demos are in {code.stories} Storybook stories, generated from the components so that the catalogue follows the code. A designer can check default, hover, focus, disabled and error against the Figma variant, and a developer can copy the props.</p>}>
            <Bullets items={[
              <><a className="pk-link" href={storybookUrl} target="_blank" rel="noopener noreferrer">Open the Storybook</a> to use the components themselves.</>,
              <>The lighter <a className="pk-link" href={galleryUrl} target="_blank" rel="noopener noreferrer">component gallery</a> is lighter and shows one demo at a time.</>,
            ]} />
            <StorybookTry storybookUrl={storybookUrl} galleryUrl={galleryUrl} />
            <Panel slot={im.buttonStory} />
            <Panel slot={im.datagrid} />
          </Sec>

          {/* 07 */}
          <Sec id="templates" n={7} label="Micro templates" title="Micro templates for the regions every page repeats" intro={<p>With components only, an assistant still has to make up the page around them. The template page in Figma was empty, so I took the repeating regions from the product app’s own page structure. They became an app shell and {shellPanels.length - 1} panels.</p>}>
            <Grid4 items={shellPanels.map(p => ({ title: p.name, body: p.job }))} />
            <Bullets items={[
              <>Only the page body scrolls. The header and footer panels stay in place.</>,
              <>A lint rule stops templates importing from the underlying UI library.</>,
              <>Figma has no templates to back them, so the code and the deviations log mark them <strong>not from Figma</strong>.</>,
            ]} />
          </Sec>

          {/* 08 */}
          <Sec id="decisions" n={8} label="Decision layer" title="Which component to use for each job on the screen" intro={<p>A component list leaves out which one to use for a job. I wrote {ai.intents} intents by hand, which name {ai.intentComponentsNamed} components between them, and five page recipes. They matter most for parts that look alike and mean different things, such as a status and a tag. Choose what is on the screen to see the answer.</p>}>
            <IntentChooser />
            <h3 className="pk-h3">How an assistant uses it</h3>
            <FlowDiagram />
            <h3 className="pk-h3">Five page recipes</h3>
            <Layered rows={[
              { step: '01', kicker: 'Recipe', title: 'List page', body: 'The shell and context bar, a list header with tools and a primary action, tabs with status filters and then a region for the data grid.' },
              { step: '02', kicker: 'Recipe', title: 'Wizard or create flow', body: 'A stepper header, sections of fields in the body and Back and Next in the footer.' },
              { step: '03', kicker: 'Recipe', title: 'Detail with a side panel', body: 'A list page with a flyout to view and edit, a modal to confirm and a snackbar to report success.' },
              { step: '04', kicker: 'Recipe', title: 'Form section', body: 'A grid of fields inside a section. Choices are grouped, and hints and validation sit on the field.' },
              { step: '05', kicker: 'Recipe', title: 'Dashboard', body: 'KPI cards, charts with legends, trend lines in table cells and an empty state for a widget with no data.' },
            ]} />
            <h3 className="pk-h3">What one intent looks like</h3>
            <pre className="pk-code" tabIndex={0} role="region" aria-label="Example intent"><code>{intentExample}</code></pre>
          </Sec>

          {/* 09 */}
          <Sec id="rules" n={9} label="Rules and governance" title="Rules written down, and checks that fail the build" intro={<p>Rules that people carry in their heads, or that sit unread in a document, get skipped. I wrote them in files that an assistant reads before it does anything and added a check for each important one. The change process below is how the files stay correct as the system changes.</p>}>
            <Table label="The markdown files and what each one is for" head={['File', 'What it is for']} rows={[
              ['CLAUDE.md', 'The fixed rules. Take values from Figma and never invent one, use only system components in pages, fix a fault in the component and log every difference.'],
              ['The build-from-design procedure', 'The steps for turning a screenshot, a request or a Figma frame into a screen. Split it into regions, match each cue to an intent, read the contract, then compose.'],
              ['The AI index and page recipes', 'An index of all the components, and the five page recipes region by region.'],
              ['The component conventions and usage guide', 'How to build a component, how Figma states map to code and what each demo has to show.'],
              ['The deviations log', `Each place where the code differs from Figma, with the Figma value, the reason and who asked for it (${ai.deviationsLogged} entries).`],
            ]} />
            <h3 className="pk-h3">The checks behind the rules</h3>
            <Layered rows={guards.map((g, i) => ({ step: String(i + 1).padStart(2, '0'), kicker: 'Check', title: g.title, body: g.body }))} />
            <h3 className="pk-h3">How a change travels</h3>
            <Timeline steps={[
              { title: 'A screen looks wrong', body: 'Someone compares a built page with Figma or the live product and sees a difference.' },
              { title: 'Fix the component, not the page', body: 'I trace it to the component and change it in the library, which fixes every screen that uses it.' },
              { title: 'Log it', body: 'If the code now differs from Figma, the deviations log gets the Figma value and the reason.' },
              { title: 'Write the rule', body: 'A mistake that could happen again gets a written rule or a check.' },
            ]} />
            <h3 className="pk-h3">Accessibility: an automated scan, before and after</h3>
            <p className="pk-p">I ran axe-core over every component demo before the palette work and again after it. These are the two sets of counts.</p>
            <AuditBlock />
            <p className="pk-p">One correction from the review is the tab colours. Drag the handle to compare unselected tabs as the export read them with how the live product draws them.</p>
            <TabCompare />
            <h3 className="pk-h3">What wins when sources disagree</h3>
            <Bullets items={[
              <>First the Figma file, then the specs read from it for each variant.</>,
              <>Next the published tokens, which can be out of date.</>,
              <>After those, screenshots of the live product when a value looks wrong.</>,
              <>Last, the product owner’s review comments.</>,
            ]} />
          </Sec>

          {/* 10 */}
          <Sec id="product" n={10} label="In the product" title="Into the product repo and onto screens" intro={<p>Pages in the product repo import design-system components and micro templates, and are blocked from the UI library underneath. This public copy holds one full screen built that way. It does not show how the library holds up across a whole product, and I have not measured adoption.</p>}>
            <Layered rows={[
              { step: '01', kicker: 'Rule', title: 'Pages use the system, and only the system', body: 'A page may import design-system components and micro templates. An import from the underlying UI library is rejected.' },
              { step: '02', kicker: 'Rule', title: 'A missing part becomes a component first', body: 'When a page needs something the library lacks, I build it as a component with a demo before the page uses it.' },
              { step: '03', kicker: 'Result', title: 'One full screen built this way; adoption not measured', body: 'Lint enforces the rule. I cannot show from here how widely the team builds with the library.' },
            ]} />
            <CodePanel />
            <h3 className="pk-h3">Anatomy of one screen built from the system</h3>
            <p className="pk-p">A list page is made entirely of components and micro templates. Choose a region in the list, or hover or tap it in the diagram, to see which one it uses.</p>
            <ScreenHotspots />
            <h3 className="pk-h3">More screens built the same way</h3>
            <p className="pk-p">These are public copies of screens, rebuilt from the system with generic names and made-up figures. They show the range of the system and say nothing about adoption.</p>
            <ScreenShowcase screens={[
              { name: 'Capability dashboard', slot: im.screenCapability! },
              { name: 'Parameter monitoring', slot: im.screenParameters! },
              { name: 'Quality trends', slot: im.screenTrends! },
              { name: 'Annual review', slot: im.screenReview! },
              { name: 'Projects, cards', slot: im.screenCards! },
              { name: 'Projects, list', slot: im.screenList! },
            ]} />
            <Panel slot={im.screen} />
          </Sec>

          {/* 11 */}
          <Sec id="results" n={11} label="Results and reflection" title="What exists today and what I would do next" intro={<p>The counts below are of things you can open. One full product screen is built from the system in this public copy. I have not measured time saved against the old process or how widely the system is adopted, so I give no number for either.</p>}>
            <Stats items={[
              { v: code.components, l: 'components' },
              { v: code.stories, l: 'Storybook stories' },
              { v: ai.deviationsLogged, l: 'logged differences from Figma' },
              { v: ai.intents, l: 'intents for assistants' },
            ]} />
            <Cards3 cards={[
              { icon: 'check', title: 'What worked', items: ['Reading values from the file instead of redrawing it', 'Fixing the component and leaving the page alone', 'Letting a failed build do the reminding', 'Logging every difference next to the Figma value'] },
              { icon: 'cross', title: 'What was hard', items: ['The export missed anything beyond fills and text styles', 'Some values that look backwards turn out to be right', 'Keeping the written rules and the code in step', limits[0] ?? 'Measuring the effect'] },
              { icon: 'arrow', title: 'What I would do next', items: nextSteps.slice(0, 4) },
            ]} />
          </Sec>
        </CaseShell>
      </main>
      <NextProject />
      <Footer />
    </>
  );
}
