/**
 * Content for the Electronic execution case study. Every claim here is something the running app does or a count taken from
 * its code. The app is a design-system build of a prototype, not a shipped product, and the page says so.
 */
import type { Slot } from './pulseImages';

/** The running app, hosted with the PULSE component gallery. */
export const appUrl = '/pulse-gallery/index.html#/ElectronicExecution';
export const galleryUrl = '/pulse-gallery/index.html';

const dir = '/images/projects/execution';

export const eeImages: Record<string, Slot> = {
  execution: {
    src: `${dir}/execution.jpg`,
    alt: 'The execution screen: left navigation, breadcrumb and status bar with icon-only evidence buttons, a document toolbar with compact table and row steppers, the protocol as a document card, and the Evidence and Activity pane on the right',
    caption: 'Decision: the protocol stays a document. The execution panel collapses to a strip, the evidence pane sits beside the document and can be dragged wider, and table and row stepping take one small part of the toolbar. Click to enlarge.',
    hint: 'Execution screen, 1440 × 900',
  },
  sign: {
    src: `${dir}/e-sign.jpg`,
    alt: 'The e-signature dialog over the execution screen: signer, reason, user id, password, comments and the accept statement',
    caption: 'Decision: recording a step means signing it. The dialog shows who is signing and the date and time, and asks for a reason and an explicit accept. Click to enlarge.',
    hint: 'E-signature dialog, 1440 × 900',
  },
  discrepancy: {
    src: `${dir}/discrepancy.jpg`,
    alt: 'A prompt asking whether to raise a discrepancy after a step was recorded as failed, over the AI agent panel',
    caption: 'Decision: every Fail is followed up. The prompt asks the executor to raise a discrepancy, and going without one needs a justification. Click to enlarge.',
    hint: 'Discrepancy prompt, 1440 × 900',
  },
  ai: {
    src: `${dir}/ai-agent.jpg`,
    alt: 'The AI agent panel after a run: a note saying the results are drafts the executor must review and record, one card per step with Pass and an AI-filled draft chip, a Record this step button on each, and Run and Record all in the footer',
    caption: 'Decision: the assistant proposes and the person records. A note says the results are drafts, each card is marked as a draft and each has its own Record button. Click to enlarge.',
    hint: 'AI agent panel, 1440 × 900',
  },
  status: {
    src: `${dir}/status.jpg`,
    alt: 'The execution status panel part-way through a run: 40 percent recorded, ten of 25 steps completed, one failed, evidence and AI-proposed counts, one open discrepancy and progress for each table',
    caption: 'Decision: the executor can see what a reviewer will see. Execution status breaks the run down by verdict and by table. Click to enlarge.',
    hint: 'Execution status, 1440 × 900',
  },
  metrics: {
    src: `${dir}/metrics.jpg`,
    alt: 'The metrics panel, Overall Metrics tab: four small bar charts for document level, discrepancy level, completed tables and tables still in progress, each with its legend and counts',
    caption: 'Decision: draw progress as well as counting it. Document and discrepancy levels appear as bars with the counts beside them, and a toggle switches to donut charts. Click to enlarge.',
    hint: 'Metrics, 1440 × 900',
  },
  audit: {
    src: `${dir}/audit.jpg`,
    alt: 'The details panel with the task and equipment fields and an icon rail for switching to the audit trail',
    caption: 'Decision: keep the audit trail close to the work. The Details panel opens on the task and equipment fields, and the icon rail switches to the trail. Click to enlarge.',
    hint: 'Details panel, 1440 × 900',
  },
  split: {
    src: `${dir}/split.jpg`,
    alt: 'The split execution panel, where tables or rows are given to different executors, with the rule that a table taken whole cannot be reused',
    caption: 'Decision: every step has a named owner. Tables or rows are given to different executors, and overlapping choices are refused. Click to enlarge.',
    hint: 'Split execution, 1440 × 900',
  },
};

export const executionSteps = [
  { title: 'Open the protocol', body: 'The protocol opens as a document with an information block and then tables of numbered steps. Each step has instructions, an expected result and a reference.' },
  { title: 'Work a step', body: 'The executor carries out the step, writes the actual result, sets Pass, Fail or N/A and attaches the evidence it asks for.' },
  { title: 'Record and sign', body: 'Recording needs an e-signature made of a reason, the signer’s credentials and an explicit accept. The step is then locked, and the signature holds who signed, when and why.' },
  { title: 'Verify the table', body: 'When every step in a table is recorded, a different person verifies it. A later edit to a recorded step clears the verification.' },
  { title: 'Raise exceptions', body: 'Choosing Fail prompts a discrepancy. It then moves through its own states until someone closes it, terminates it or marks it obsolete.' },
  { title: 'Review the run', body: 'Before review and approval, status and metrics show where the run stands and the audit trail shows how it got there.' },
];

export const stepStates = [
  { state: 'Pending', body: 'Nothing entered yet.' },
  { state: 'Draft', body: 'A result is saved and not yet recorded, so it can still be changed freely.' },
  { state: 'AI-filled', body: 'The assistant has proposed a result, which stays a draft until the executor records it.' },
  { state: 'Recorded', body: 'E-signed and locked. A change needs an edit with a reason and creates a new version.' },
  { state: 'Verified', body: 'A second person has verified the table. Any later edit cancels that.' },
];

export const decisions = [
  { title: 'The document stays the document', body: 'People carrying out a protocol think in its pages and tables. I kept the document on screen and added a panel for the step in hand. The other option was to turn the protocol into a form, and I did not take it.' },
  { title: 'Check the step before the signature', body: 'Record does not go through without a result, a verdict and the required evidence. The panel lists what is missing next to the step, and the e-signature stays closed until it is there.' },
  { title: 'Everything about the signature in one dialog', body: 'The signer’s name and the time are at the top, with the reason, credentials and accept below. The signer can read the whole statement before agreeing to it.' },
  { title: 'Edits are allowed and leave a trace', body: 'Locking a recorded step for good would leave honest mistakes in place. Instead an edit asks for a reason, makes a new version, keeps the old one in history and cancels the verification.' },
  { title: 'The assistant never signs', body: 'AI output shows as a draft. A person has to record it, and the signature notes that it was AI-assisted.' },
  { title: 'Status and history stay close', body: 'I put status, metrics and the audit trail one tap from the document, so the executor does not have to leave the run to see what a reviewer will be shown.' },
];

/** Rules the state logic enforces. Each one is also exercised by the app's own self-check. */
export const rules: { rule: string; why: string }[] = [
  { rule: 'A step cannot be recorded without an actual result, a verdict and the evidence it calls for', why: 'A recorded step states what happened, so those facts have to exist first.' },
  { rule: 'A Fail prompts a discrepancy', why: 'A reviewer needs to find failures, and one left sitting in a table is easy to miss.' },
  { rule: 'Editing a recorded step needs a reason, and voids that table’s verification', why: 'The verifier only checked the earlier version.' },
  { rule: 'The person who verifies a table cannot be the one who recorded it', why: 'People checking their own records is not an independent check.' },
  { rule: 'A table taken as a whole cannot be reused in a split, and a row cannot sit in two splits', why: 'Otherwise two people could be given the same step.' },
  { rule: 'A later table can be locked until an earlier table is verified', why: 'In some protocols later work depends on an earlier result.' },
  { rule: 'Spectators are read-only', why: 'Someone watching a live run must not be able to change it.' },
  { rule: 'Unsaved changes are guarded when you move to another step', why: 'The executor chooses whether the work is dropped or saved, so neither happens by accident.' },
];

export const componentMap: { need: string; component: string }[] = [
  { need: 'The app frame: left navigation, top bar, breadcrumbs', component: 'LeftNav, Header and Breadcrumbs, each given an app appearance, inside the AppShell template' },
  { need: 'The status bar, toolbar and pill tabs', component: 'Small chrome components (a segmented toggle, chrome buttons and pill tabs) that I built from PULSE tokens' },
  { need: 'The protocol as a document', component: 'New components for the document card and the execution tables' },
  { need: 'Writing the actual result', component: 'A compact rich-text editor, plus Checkbox, Radio and Select for control steps' },
  { need: 'Pass / Fail / N/A and the view toggles', component: 'ToggleButtonGroup' },
  { need: 'Signing and verifying', component: 'ElectronicSignature in a compact mode, with TextField, Select and Checkbox' },
  { need: 'Small confirmations: Fail prompt, unsaved changes, edit reason', component: 'CompactDialog' },
  { need: 'Side panels: Actions, status, metrics, details, split, user picker, history', component: 'Flyout (with a compact header size) and SlidePanel; the floating AI agent uses the inline FlyoutPanel' },
  { need: 'Resizing the Evidence and Activity pane and the Details panel', component: 'ResizeHandle, a splitter I added that also works from the keyboard' },
  { need: 'Browsing documents from View: Attachments and Vault', component: 'Popover, ToggleButtonGroup and TreeView' },
  { need: 'Evidence gallery and viewer', component: 'FullScreenSurface' },
  { need: 'State and verdict badges', component: 'Chip and Status' },
  { need: 'Progress and counts', component: 'ProgressBar, KPICard and the Charts donut and bar' },
  { need: 'Warnings, errors and the AI draft banner', component: 'Notification, including the snackbar for toasts' },
  { need: 'People on the run', component: 'Avatar and Tooltip' },
  { need: 'Menus, table and row stepping, and zoom', component: 'DropdownMenu, Tooltip and small stepper groups built from the chrome components' },
];

/** The one "Not validated" block. Shown before the results. */
export const notValidated: { lead: string; body: string }[] = [
  { lead: 'Not validated.', body: 'This is a design and a working prototype of the interface and its rules. It is not a compliant product or a validated system.' },
  { lead: 'Not tested with real users.', body: 'Nobody who executes protocols has tested it, and I have not measured time saved.' },
  { lead: 'Tables are not keyboard-selectable.', body: 'Rows cannot yet be selected from the keyboard, and I have not run a screen-reader pass.' },
  { lead: 'The AI output is scripted.', body: 'It uses sample data. No file is read, no tab is shared and no model runs, and the panel says so.' },
  { lead: 'The password is only checked for being present.', body: 'The prototype has no sign-in, no server and no stored record.' },
  { lead: 'Exception modes are not rebuilt.', body: 'Protocol Error and Re-Execute are only labels. I have also not rebuilt the spreadsheet-style document view or live-session timing.' },
];

/** Smaller limits that are not about validation. */
export const otherLimits = [
  'Evidence capture is mocked. You can crop, mask, highlight and watermark a generated sample picture, and nothing is read from your screen.',
  'I built it for a workstation. It works at phone width but is cramped, and I have not tuned it for that.',
];

/** The starting point and the work, using only what the repo records. */
export const startingPoint = 'A single-file HTML prototype of the experience already existed, including an AI agent that fills in steps.';
export const whatIDid = [
  'Went through the whole prototype and listed every function before drawing anything.',
  'Rebuilt it in React and TypeScript from PULSE components and put the rules into the state logic.',
  'Added CompactDialog, FullScreenSurface, SlidePanel and ResizeHandle, which PULSE did not have, and logged each difference.',
  'Matched the screen region by region to the real product design, then removed the branding.',
  'Tightened it afterwards for a dense screen. Tables and rows each got one bordered stepper in place of fourteen small buttons, evidence buttons became icons with tooltips, the flyout header got smaller and every side panel moved to the design system’s own Flyout.',
];
export const notPorted = 'I did not rebuild the Protocol Error and Re-Execute modes, the spreadsheet-style document view or live-session timing.';

/** A four-step tour of the working app. Each step is something the app does. */
export const tryThis = [
  'Open the Execution Panel beside the document, write an actual result, choose Pass and press Record. Anything missing, such as evidence, is listed in the panel. Once the step is complete, the e-signature opens.',
  'Repeat on another step and choose Fail. The app asks whether to raise a discrepancy.',
  'Click the Execution Status chip in the status bar and check how the counts and progress have changed.',
  'Drag the left edge of the Evidence and Activity pane to make it wider, then open View to browse the Attachments and Vault documents.',
];
export const tryNote = 'Shortly after the app loads, a toast says that a viewer is now viewing the execution. I added this on purpose to show the read-only spectator role, using a sample spectator.';

export const nextSteps = [
  'Test recording and signing with people who execute protocols, and time it against paper and against the earlier prototype.',
  'Build the two exception modes in full, including the correction reason and the re-run history.',
  'Replace the mocked evidence capture with real capture, then check the screenshot tools against the evidence rules.',
  'Run a keyboard and screen-reader pass on the tables, where rows still cannot be selected from the keyboard.',
];
