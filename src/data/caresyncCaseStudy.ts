import type { DemonstratesItem, ResearchInsight } from './caseStudies';

export interface CareSyncScreen {
  src: string;
  title: string;
  purpose: string;
  uxNote: string;
}

export interface CareSyncMobileScreen {
  src: string;
  title: string;
  uxNote: string;
}

export const caresyncCaseStudy = {
  id: 'caresync',
  title: 'CareSync Clinical Command Centre',
  subtitle:
    'A clinical command centre for outpatient clinicians, organised around the shift. It opens on what needs attention before the next patient walks in, where a typical dashboard would open on appointment volumes. I designed it and built it as a working React prototype.',
  tags: [
    'UX/UI Design',
    'Healthcare',
    'Enterprise SaaS',
    'Product Strategy',
    'Design System',
    'Accessibility',
    'React Prototype',
    'AI-assisted Workflow',
  ],
  prototypeUrl: 'https://care-sync-two-mu.vercel.app/shift-briefing',
  githubUrl: 'https://github.com/vijayachandrajonnadula-byte/care-sync',

  snapshot: {
    role: 'UX/UI & Visual Designer, product thinker, prototype builder',
    timeline: 'Assignment sprint',
    platform: 'Enterprise SaaS web app, desktop-first',
    tools: 'Claude, Claude Code, React, TypeScript, CSS Modules, Procreate, GitHub, Vercel',
    focus: 'Clinical triage, shift handover, a records worklist and operational insight in one clinician workspace',
  },

  demonstrates: [
    {
      title: 'Reframing the brief',
      body: 'The brief asked for a modern healthcare provider dashboard. I spent the first part of the project asking whether a dashboard was the right answer at all, and then organised the product around how a shift runs instead of around categories of data.',
    },
    {
      title: 'UX decisions',
      body: 'I used a Now / Next / Later model as the backbone of the product. Work rows show how severe something is, when it is due and who owns it together, so a clinician does not have to visit four screens to understand one item.',
    },
    {
      title: 'A design system',
      body: 'There is one token layer, a status model with four dimensions and 25+ custom components. A new screen picks these up, so I do not have to decide the visual rules again each time.',
    },
    {
      title: 'Rules for safety colour',
      body: 'I reserved red for patient safety risk and kept it off overdue tasks and operational warnings. The reason is alert fatigue: a colour that fires all day stops being read.',
    },
    {
      title: 'Accessibility built into components',
      body: 'Focus trapping in drawers, role="alert" on the patient safety strip, a screen-reader summary on every chart and reduced-motion handling are part of the components themselves. I did not leave them for an audit at the end.',
    },
    {
      title: 'A working build',
      body: 'The prototype is written in React with my own components and CSS Modules, without a UI kit. Changes went through reviewed pull requests, and it is deployed so the whole clinician workflow can be clicked through.',
    },
  ] as DemonstratesItem[],

  overview:
    'CareSync is built for an outpatient clinician working a shift, and it keeps asking one question: what needs to happen before the next patient walks in? The prototype has eight connected screens in the sidebar (Shift Briefing, Patients, Appointments, Medical Records, Messages, Tasks, Operational Insights and Settings) and a patient profile with its own link. Each screen is for one kind of clinical or operational attention, and the sidebar lists them in the order a shift tends to go, from the start of the shift through patients, appointments, records, messages, tasks and analysis to admin. Underneath all of it is a Now / Next / Later model. Now holds what needs clinical action before the next consultation. Next holds the coming ninety minutes, with each visit\'s preparation status. Later holds follow-through that can be put off without risk.',

  problem:
    'Software for healthcare providers tends to lead with KPIs, appointment volumes and totals. A doctor starting a shift wants to know what to do next. Lab results, handover tasks, upcoming appointments and abnormal flags all arrive at once, with nothing to say which comes first. I treated those opening minutes as the riskiest part of the shift, because the doctor is switching between patients most, knows least and has just received a handover. An analytics dashboard at that moment gets in the way. There is a second problem with inherited work. A task picked up from the previous shift means rebuilding its context from notes somebody else wrote, which is slow and easy to get wrong.',

  problemHighlight:
    'What does a doctor need to know in the first ten minutes of a shift, and what can wait? Once I put the problem that way, the structure of the product became much clearer.',

  goals: [
    {
      title: 'Structure the product around the shift',
      body: 'Order information by how urgent it is, who is responsible and what comes first in the day, even where that cuts across how the records are stored.',
    },
    {
      title: 'Make the next action obvious',
      body: 'Put severity, timing, source and owner on the row itself, so a clinician can act on an item without leaving the screen to piece the context together.',
    },
    {
      title: 'Protect red for patient safety',
      body: 'Keep clinical safety signals apart from operational urgency. If an allergy alert and an overdue task are both red, clinicians learn to ignore red.',
    },
    {
      title: 'Build one system for all the screens',
      body: 'Use a single set of tokens and one set of status components, so the screens behave the same way and a new one starts with those rules already in place.',
    },
  ],

  researchInsights: [
    {
      title: 'Clinicians triage before they browse',
      issue:
        'Provider dashboards often open on volume: patients seen, utilisation, revenue. Those are management questions. When they come first, the clinical answer is pushed below the fold just when the doctor needs it.',
      response:
        'Shift Briefing starts with what needs attention, in Now / Next / Later order. Operational Insights is a separate sidebar item that a clinician opens on purpose.',
    },
    {
      title: 'Time, ownership and urgency belong together',
      issue:
        'A lab result on its own does not say when it arrived, who flagged it or what is expected next. Finding those out means opening several screens for a single item.',
      response:
        'Rows show source, time, owner and due time. I split status into four dimensions (severity, workflow, timing and ownership) because one badge could not say all four.',
    },
    {
      title: 'Abnormal results without context are not enough',
      issue:
        'A glucose reading of 142 mg/dL means something different if the previous value was 118 rather than 98. Without the earlier value a doctor cannot act on it or even read it safely.',
      response:
        'The clinical warning card shows the new value with the previous one, the lab it came from, the time it was updated and the recent medication change.',
    },
    {
      title: 'Inherited handovers cost effort nobody sees',
      issue:
        'Taking over tasks from the previous shift means working out the background from someone else\'s notes. It is slow, and it is where care can lose its thread between two shifts.',
      response:
        'Tasks are grouped by when they are needed (Now, Due this shift, Handed over, Waiting on others), and a handover task has to be acknowledged before it is acted on.',
    },
    {
      title: 'Scan the list, then go deep on one person',
      issue:
        'Clinicians work down a list, pick out who needs attention and then study that person. If one screen tries to do both, the list gets too busy to scan and the record stays shallow.',
      response:
        'Tables are for scanning. Clicking a row opens a drawer for a closer look and keeps the place in the list. The full patient profile is a second step that the clinician chooses.',
    },
    {
      title: 'Safety red must stay rare',
      issue:
        'A colour used for both an allergy and a late task gets tuned out, and then it fails on the day the allergy matters.',
      response:
        'I gave red to patient safety risk only. Amber means review required or operationally urgent, and green means stable or completed.',
    },
  ] as ResearchInsight[],

  earlyStructureIntro:
    'Before choosing anything visual, I structured the product with three questions: what does a clinician need to know, in what order, and which screen holds each answer. I first sketched the shift as a story in Procreate (arrival, triage, consultation, review, handover), because I wanted to see the sequence and who had to coordinate with whom before I drew layouts. The clearest thing to come out of the sketch was that Now / Next / Later described how the whole of clinical work unfolds, so it could not be treated as one feature.',

  userJourneyDescription:
    'The flow is a loop. A clinician comes back to the briefing many times a day and leaves it for a different screen each time, so every stage has to work as somewhere to finish and as somewhere to move on from. A patient booking an appointment mostly goes in one direction, and this does not. The patient comes along when the clinician moves: the appointment detail links to the patient, a message links to the patient, and the patient profile links to messaging.',

  userJourneySteps: [
    'Shift Briefing',
    'Priority patient',
    'Patient profile',
    'Lab review',
    'Message care team',
    'Assign task',
    'Appointment',
    'Mark complete',
  ],

  iaDescription:
    'The app has a shell that stays put and a content area that changes with the route. The shell holds global search, shift context, notifications and the sidebar. Seven destinations sit under a single CLINICAL heading in the order of a shift, from the start of the shift through patients, appointments, records, messages and tasks to analysis. Settings is the eighth, set apart below a divider so that admin never competes with clinical work. Only Messages and Tasks carry live counts, since those two are time-sensitive. The patient profile has its own linkable route with the patient as a parameter, and it is reached from the roster instead of getting a ninth sidebar item. The roster stays the place to scan and the profile the place to read in depth.',

  wireframesDescription:
    'I drew low-fidelity frames for all eight sidebar screens with structure only: which area answers which question, and the order a clinician meets them. Three layouts were settled at this stage, before any styling. The briefing has a main work area and a rail beside it, so Now, Next and Later can be seen together. List-heavy screens use a table with a detail drawer over it, so the worklist is still there during a review. Messages uses three panels, so the severity navigation, the conversation and the patient context can be read at once. I chose each one from how the clinical work is done and did not start from a 12-column grid.',

  wireframeImages: [
    { src: '/images/projects/caresync/wireframes/shift-briefing.svg', label: 'A: Shift Briefing: Now / Next / Later' },
    { src: '/images/projects/caresync/wireframes/patients.svg', label: 'B: Patients: table with detail drawer' },
    { src: '/images/projects/caresync/wireframes/appointments.svg', label: 'C: Appointments: queue with flow status' },
    { src: '/images/projects/caresync/wireframes/medical-records.svg', label: 'D: Medical Records: shift-level worklist' },
    { src: '/images/projects/caresync/wireframes/messages.svg', label: 'E: Messages: three-panel layout' },
    { src: '/images/projects/caresync/wireframes/tasks.svg', label: 'F: Tasks: grouped by time horizon' },
    { src: '/images/projects/caresync/wireframes/operational-insights.svg', label: 'G: Operational Insights: charts with thresholds' },
    { src: '/images/projects/caresync/wireframes/settings.svg', label: 'H: Settings: two-column card' },
  ] as { src: string; label: string }[],

  uxDecisions: [
    {
      title: 'The briefing replaces the greeting',
      body: 'The first thing on screen is what needs attention. I dropped the welcome banner with the doctor\'s name and today\'s date, and there is none anywhere in the product. The time, department and name sit in one small line under the title. The Now card and the Next 90 minutes rail are above the fold, and shift follow-through sits below.',
    },
    {
      title: 'Medical Records became a shift-level worklist',
      body: 'This was the biggest information architecture decision in the project. I stopped designing for "show me one patient\'s records" and started designing for "which records, across all my patients, need review this shift?" The screen is now one list across patients, with the results that need review at the top.',
    },
    {
      title: 'Row click opens a drawer, not a page',
      body: 'Much of clinical work is going down lists and triaging. A table lets a clinician compare many patients, and the drawer gives enough detail to decide without loading a new page. The list stays visible behind it, so nobody loses their place halfway through.',
    },
    {
      title: 'Messages sort by severity, not recency',
      body: 'Messages has three panels (severity navigation, thread list and conversation) plus the patient\'s context. The list shows the patient and the severity as well as the subject line. I rejected sorting by time, because routine traffic could then bury a safety-critical message.',
    },
    {
      title: 'Flow status over appointment type',
      body: 'On the Appointments queue, the thing I wanted read first is where each appointment has got to, such as checked in or scheduled. The visit type stays as plain text in its own column. Preparation notes can be read before the patient comes into the room.',
    },
    {
      title: 'Charts never stand alone',
      body: 'Each chart on Operational Insights has a threshold line, a sentence saying what happened and a screen-reader summary. The actual-arrival bars are all the same aubergine. Red is used on the dashed capacity threshold line and never on the bars.',
    },
  ],

  designSystemDescription:
    'I started the design system with a question about the doctor: how should the beginning of a busy shift feel? I wanted them to feel ready to act, without being swamped by data or pushed into data entry. My first direction was too familiar, with blue surfaces, generic KPI cards, rounded widgets and decorative charts. It looked like healthcare software but did not feel like somewhere to work. Blue is common in healthcare because it suggests trust, and that is also why so many healthcare dashboards look alike. Aubergine still reads as serious and trustworthy, gives CareSync its own identity and sits well on warm neutral surfaces, chosen to be easier on the eyes over a long shift. Aubergine is only for the product\'s identity. The critical, warning and success colours carry clinical meaning, and the two jobs do not overlap. The sheets below are captured from the design system page that ships inside the prototype.',

  designSystemImages: [
    { src: '/images/projects/caresync/system/color-system.jpg', label: 'Colour system: aubergine brand scale and semantic roles' },
    { src: '/images/projects/caresync/system/typography.jpg', label: 'Typography: eight-step scale with tabular numerals' },
    { src: '/images/projects/caresync/system/buttons.jpg', label: 'Buttons: primary, secondary, ghost, danger' },
    { src: '/images/projects/caresync/system/badges-status.jpg', label: 'Badges and the four-dimension status system' },
    { src: '/images/projects/caresync/system/patient-identity.jpg', label: 'Patient identity: avatar, chip, and safety strip' },
    { src: '/images/projects/caresync/system/clinical-alerts.jpg', label: 'Clinical alerts: safety-critical treatment' },
    { src: '/images/projects/caresync/system/cards.jpg', label: 'Cards: priority, lab result, and preparation note' },
    { src: '/images/projects/caresync/system/drawers.jpg', label: 'Drawers: focus-trapped detail review' },
    { src: '/images/projects/caresync/system/charts.jpg', label: 'Charts: thresholds with accessible summaries' },
  ],

  desktopScreenshots: [
    {
      src: '/images/projects/caresync/desktop/dashboard.jpg',
      title: 'Shift Briefing',
      purpose: 'Show what needs attention before the next patient walks in, without any navigating first.',
      uxNote:
        'Where a greeting banner might go, the priority patient card shows the changed value, severity, timing and actions in one block. The Next 90 minutes rail on the right lists the coming appointments, and shift follow-through sits under the main column.',
    },
    {
      src: '/images/projects/caresync/desktop/patients.jpg',
      title: 'Patients',
      purpose: 'Let a clinician scan the roster and move into a closer review without losing the list.',
      uxNote:
        'Clicking a row opens a quick-view drawer, and going on to the full profile is a separate step. The active row has a 3px inset aubergine bar on its left edge, the same as in Tasks and Messages.',
    },
    {
      src: '/images/projects/caresync/desktop/patient-profile.jpg',
      title: 'Patient profile',
      purpose: 'Hold the full clinical picture for one patient while keeping the safety facts in view.',
      uxNote:
        'The profile has its own link and is reached from the roster, so it is not in the sidebar. The allergy strip is above the fold and screen readers announce it. Below it, the consultation priority block puts the changed value next to the previous one, the medication change and the source, and the glucose chart under that shows the trend and target range.',
    },
    {
      src: '/images/projects/caresync/desktop/appointments.jpg',
      title: 'Appointments',
      purpose: 'Run the outpatient queue and see whether each consultation is ready.',
      uxNote:
        'A summary strip gives the numbers waiting and delayed and the longest wait. In the table, flow status says how far each appointment has got, and the preparation column says what still has to happen before the patient comes in.',
    },
    {
      src: '/images/projects/caresync/desktop/medical-records.jpg',
      title: 'Medical Records',
      purpose: 'Show which records, across all patients, need review this shift.',
      uxNote:
        'Results that need review are at the top of the worklist. Each row shows the patient, the current value, when it was updated and the review status without an extra click.',
    },
    {
      src: '/images/projects/caresync/desktop/messages.jpg',
      title: 'Messages',
      purpose: 'Work with nurses, labs and admin while the clinical context stays with the thread.',
      uxNote:
        'The thread list is ordered by severity instead of time, so a routine note that arrived later does not push a high-severity one down. The open thread has the lab result attached, and the patient panel keeps the allergy and today\'s results beside it.',
    },
    {
      src: '/images/projects/caresync/desktop/tasks.jpg',
      title: 'Tasks and handovers',
      purpose: 'Make work inherited from the last shift visible, with an owner and a due time.',
      uxNote:
        'Tasks are grouped as Now, Due this shift, Handed over and Waiting on others, and a handover task has to be acknowledged before it is acted on. Now is always the first group, so a long list cannot push it down.',
    },
    {
      src: '/images/projects/caresync/desktop/operational-insights.jpg',
      title: 'Operational Insights',
      purpose: 'Support staffing and queue decisions, with a suggested action next to each figure.',
      uxNote:
        'Each insight card gives a figure, an owner and a recommended action, for example deploying a float nurse. The arrivals chart has a capacity line and a sentence about when pressure peaked. Its bars stay aubergine and grey, with red only on the capacity line.',
    },
    {
      src: '/images/projects/caresync/desktop/settings.jpg',
      title: 'Settings',
      purpose: 'Manage shift, notification, display, security and accessibility preferences.',
      uxNote:
        'Settings is a card in two columns, with the sections listed on the left and an aubergine bar on the active one. I used this instead of one long form, and it follows the card pattern used elsewhere in the product.',
    },
  ] as CareSyncScreen[],

  mobileScreenshots: [
    {
      src: '/images/projects/caresync/mobile/messages.png',
      title: 'Messages',
      uxNote: 'The three desktop panels become one column, with the thread list above the open conversation. Threads keep their severity order, so triage order is the same as on desktop. A bottom tab bar replaces the sidebar.',
    },
    {
      src: '/images/projects/caresync/mobile/tasks.png',
      title: 'Tasks and handovers',
      uxNote: 'The time groups hold at phone width, so Now stays above Due this shift and the later groups and the list does not flatten. The layout is still a table here, and the owner and due time columns are off the right edge in this capture.',
    },
    {
      src: '/images/projects/caresync/mobile/patients.png',
      title: 'Patients',
      uxNote: 'Name, age and condition are the first columns, so the roster can still be scanned one-handed. The other columns sit in a container that scrolls sideways, which avoids truncating them.',
    },
    {
      src: '/images/projects/caresync/mobile/appointments.png',
      title: 'Appointments',
      uxNote: 'The OPD queue summary sits above the table, so the waiting count, delays and longest wait are read before the queue. Flow status is the fourth column and is partly cut off until the table is scrolled sideways.',
    },
    {
      src: '/images/projects/caresync/mobile/medical-records.png',
      title: 'Medical Records',
      uxNote: 'The review chips stay above the worklist, so the number of records needing attention can be read before scrolling. Results needing review are still first in the list.',
    },
  ] as CareSyncMobileScreen[],

  brandScale: [
    { name: 'brand-50', hex: '#F5EFF5', border: true },
    { name: 'brand-100', hex: '#E5D5E4', border: true },
    { name: 'brand-300', hex: '#B79BB3', border: false },
    { name: 'brand-600', hex: '#553052', border: false },
    { name: 'brand-700', hex: '#40233F', border: false },
    { name: 'brand-900', hex: '#251324', border: false },
  ],

  surfaceScale: [
    { name: 'App background', hex: '#F7F6F4', border: true },
    { name: 'Surface', hex: '#FFFFFF', border: true },
    { name: 'Subtle surface', hex: '#FCFBFA', border: true },
    { name: 'Border default', hex: '#E2DEDA', border: true },
    { name: 'Border strong', hex: '#CBC5C1', border: true },
    { name: 'Text primary', hex: '#201C20', border: false },
    { name: 'Text secondary', hex: '#4E484C', border: false },
  ],

  statusChips: [
    { label: 'Allergy: Penicillin', bg: '#FDECEA', text: '#B42318', border: '#F0B9B5' },
    { label: 'Review required', bg: '#FFF3DA', text: '#8A5600', border: '#E9C77A' },
    { label: 'Stable', bg: '#E8F3EC', text: '#26734D', border: '#ACD2BC' },
    { label: 'Routine', bg: '#F9FAFB', text: '#374151', border: '#E2DEDA' },
    { label: 'Under review', bg: '#F5EFF5', text: '#553052', border: '#C8A8C6' },
  ],

  typeScale: [
    { role: 'Page title', token: '--font-size-page-title', meta: '28px / 36px · 600', example: 'Shift Briefing', usage: 'Names the screen' },
    { role: 'Section title', token: '--font-size-section-title', meta: '20px / 28px · 600', example: 'Priority patients · Now', usage: 'Groups work within a screen' },
    { role: 'Subsection', token: '--font-size-subsection', meta: '17px / 24px · 600', example: 'Lab results', usage: 'Grouping inside a card or drawer' },
    { role: 'Card title', token: '--font-size-card-title', meta: '15px / 22px · 600', example: 'Meera Iyer · Glucose review', usage: 'States the main action' },
    { role: 'Body / table row', token: '--font-size-body', meta: '14px / 21px · 400', example: 'Fasting glucose 142 mg/dL since Monday', usage: 'Supporting clinical detail' },
    { role: 'Supporting', token: '--font-size-supporting', meta: '13px / 18px · 400', example: 'Updated 10 min ago by Nurse Priya', usage: 'Secondary details in a row' },
    { role: 'Label', token: '--font-size-label', meta: '12px / 16px · 600', example: 'REVIEW REQUIRED', usage: 'Status state, always uppercase' },
    { role: 'Metadata', token: '--font-size-metadata', meta: '11px / 16px · 400', example: 'CP-10482 · Lab · 08:12 AM', usage: 'Source, ID, timestamp' },
  ],

  designNotes: [
    {
      title: 'Borders instead of heavy shadows',
      body: 'Layout and borders show what sits where, without layers of decorative shadow, so it looks like a clinical workspace and less like a consumer app. Only drawers and modals are properly raised.',
    },
    {
      title: 'Warm neutrals rather than pure white',
      body: 'A large area of pure white makes dense clinical lists glare. I used a warm off-white canvas, #F7F6F4, to make reading across rows easier over a whole shift.',
    },
    {
      title: 'Tabular numerals throughout',
      body: 'All numbers use tabular figures, so lab values, times and patient IDs line up when you read down a column.',
    },
    {
      title: 'Status is never colour alone',
      body: 'A severity indicator is always a coloured dot and a text label together, so it still reads for someone with colour blindness or on a greyscale print-out.',
    },
    {
      title: 'Compact density, generous targets',
      body: 'Text is small and rows are tight because the work is mostly lists. Interactive targets stay at 36–44px, so they are still easy to hit.',
    },
    {
      title: 'One token layer, changed in one place',
      body: 'Colour, type, spacing, radius and elevation are all CSS custom properties in one tokens.css file. A change to the system does not mean editing screens.',
    },
  ],

  aiWorkflow: [
    {
      stage: '01',
      title: 'Prompt: write the brief and the decision',
      body: 'Before any code, I wrote each screen up as a design brief with the decision stated, so the AI tool had a specification to follow instead of an open prompt.',
      note: 'Human task: define the clinical framing and decide what the screen is for.',
    },
    {
      stage: '02',
      title: 'Generate: first implementation pass',
      body: 'AI coding assistance produced the first version of a screen or component from that written decision. I kept each session to one surface so the diff was small enough to review.',
      note: 'Human task: scope each session and keep the change traceable.',
    },
    {
      stage: '03',
      title: 'Audit: review for visual, semantic and clinical issues',
      body: 'I went through every screen section by section, checking that it was clinically believable, used the tokens consistently and met the accessibility rules. Most of the real work happened here.',
      note: 'Human task: judge clinical credibility and catch semantic drift.',
    },
    {
      stage: '04',
      title: 'Refine: targeted passes per screen',
      body: 'I ran several small passes on a screen instead of one broad rewrite. Each change could be traced, and no screen was quietly redesigned between sessions.',
      note: 'Human task: decide what to change and what to leave alone.',
    },
    {
      stage: '05',
      title: 'Freeze: mark the screen complete',
      body: 'Once a screen met the bar I froze it. Without that step, a screen I had already accepted could drift while I was working on something else.',
      note: 'Human task: decide which screens to freeze and which to refine further.',
    },
    {
      stage: '06',
      title: 'Systematise: extract to the design system',
      body: 'Patterns that repeated went back into tokens and shared components. I documented them on a design system page inside the product, so later screens could reuse them without a new decision.',
      note: 'Human task: decide what belongs in the system versus one screen.',
    },
  ],

  technicalDescription:
    'I built the interface with my own React components and CSS Modules, without Material UI, Tailwind or any component kit. A general-purpose library brings its own visual assumptions, and I wanted the components to fit the clinical context. All clinical content is mock data, so the whole workflow can be clicked through without a backend, an API layer or authentication.',

  technicalPoints: [
    'React with TypeScript and CSS Modules, so styles are scoped to each component and do not collide',
    'Design tokens as CSS custom properties in a single tokens.css, so the system changes in one place',
    'My own library of 25+ components, with no UI framework or icon-font dependency',
    'A status system with four dimensions: WorkflowStatus (8 states), TimingStatus (5 states), OwnershipStatus and SeverityIndicator',
    'All status components accept a compact prop, so the same component serves tables, cards and drawers',
    'A patient route that takes a parameter and can be linked to directly, reached from the roster, with a catch-all redirect',
    'Drawers trap focus when open and return it to the row that opened them when closed',
    'PatientSafetyStrip uses role="alert", so allergy information is announced as soon as it renders',
    'Charts are wrapped in an AccessibleChartSummary component that renders a text description for screen readers only',
    'Under prefers-reduced-motion, transitions drop to opacity only and drawers no longer slide',
  ],

  testingFlow:
    'Shift Briefing → Priority patient → Patient profile → Lab review → Message care team → Assign task → Appointment → Mark complete',

  testingChecklist: [
    'Can a clinician find the most urgent patient on the briefing without scrolling?',
    'Does every priority card, queue row and task lead somewhere useful instead of stopping dead?',
    'Does the roster stay easy to scan, with severity readable from the chip text as well as its colour?',
    'Do allergy and risk flags stay visible while moving between the roster, the profile and a drawer?',
    'Does clicking a row open the drawer without losing the scroll position in the list behind it?',
    'Does the drawer keep focus inside while open and return it to the row that opened it?',
    'Does Messages keep the right patient context attached to each conversation?',
    'Does every chart have a threshold, a sentence explaining it and a screen-reader summary?',
    'Do all nine routes resolve, and does a direct link to a patient record work?',
    'Can every icon-only control be reached by keyboard, with a visible focus ring?',
  ],

  iterations: [
    {
      num: '01',
      title: 'From dashboard-first to shift-first',
      issue: 'My first direction opened on a greeting banner with the date and username above the fold, followed by KPI tiles that all carried the same weight.',
      fix: 'I replaced the greeting with a rail of operational priorities and reordered the landing screen into Now / Next / Later.',
      why: 'The first minutes of a shift are when attention matters most, and a greeting uses some of it without telling the doctor anything.',
    },
    {
      num: '02',
      title: 'Visual identity was indistinguishable',
      issue: 'With the blue healthcare palette, the product looked the same as other clinical SaaS tools.',
      fix: 'I moved to a warm aubergine identity on a neutral off-white canvas, and used borders where there had been heavy shadows.',
      why: 'I did not want people to assume it worked like every other dashboard because it looked like one.',
    },
    {
      num: '03',
      title: 'Colour was being used decoratively',
      issue: 'Red was on both warnings and safety states, and badge colours followed no shared rule from one screen to the next.',
      fix: 'I wrote a strict rule for each colour: red for safety, amber for review, green for stable and aubergine for identity.',
      why: 'If red means too many things, clinicians stop responding to red at all.',
    },
    {
      num: '04',
      title: 'One badge could not carry clinical context',
      issue: 'Status looked different from screen to screen, and tasks did not show who owned them or when they were due.',
      fix: 'I split status into four independent parts (severity, workflow, timing and ownership), each with its own component.',
      why: 'How serious it is, where it is in the process, when it is due and who owns it are separate questions, and each needs its own answer on the row.',
    },
    {
      num: '05',
      title: 'Medical Records mirrored the database, not the work',
      issue: 'The screen showed one patient\'s records at a time. During a shift the doctor is asking about all of their patients.',
      fix: 'I rebuilt it as a worklist for the shift that lists the records needing review across all patients.',
      why: 'A doctor works through what is waiting, and the old layout made them open patients one by one to find it.',
    },
    {
      num: '06',
      title: 'Screens had no shared interaction pattern',
      issue: 'Each list screen showed detail in its own way, so the product felt like a set of unrelated pages.',
      fix: 'I made every table work the same way: click a row and a drawer opens.',
      why: 'A clinician learns the move once and can use it on every list.',
    },
    {
      num: '07',
      title: 'Mobile had no navigation model',
      issue: 'The 232px sidebar did not fit a phone screen, which left small screens with no usable navigation.',
      fix: 'I added a bottom tab bar below the desktop breakpoint and shipped it as its own pull request.',
      why: 'A narrower sidebar would still not have fitted, so navigation needed a different form on a phone.',
    },
  ],

  responsiveQADescription:
    'I checked three things at smaller widths: that navigation can still be reached, that the page does not scroll sideways and that the app shell holds when the bottom tab bar takes over from the sidebar. Measured on the deployed build, there is no page-level horizontal overflow at any width from 1440px down to 390px, and the sidebar swaps to the tab bar below the desktop breakpoint. Two things are still unfinished on phones. The table-heavy screens (Patients, Appointments and Medical Records) keep their tables in a container that scrolls sideways instead of turning them into cards, so columns run off the edge until you scroll. Four other screens (Shift Briefing, patient profile, Operational Insights and Settings) clip content inside a container that does not scroll at all. I list both as limitations and do not count them as finished work.',

  responsiveQA: [
    { breakpoint: '1440px', label: 'Wide desktop', status: 'Tested' },
    { breakpoint: '1280px', label: 'Laptop', status: 'Tested' },
    { breakpoint: '1024px', label: 'Tablet landscape', status: 'Tested' },
    { breakpoint: '768px', label: 'Tablet: bottom tab bar', status: 'Tested' },
    { breakpoint: '430px', label: 'Mobile L', status: 'Partial' },
    { breakpoint: '390px', label: 'iPhone 14', status: 'Partial' },
  ],

  accessibilityChecklist: [
    'Everything can be operated by keyboard, and drawers hold focus while open and return it to the opening row on close',
    'No status relies on colour alone: every severity indicator has a visible text label beside its coloured dot',
    'A 3px aubergine focus ring on every interactive element, kept different from the clinical status colours on purpose',
    'Touch targets of 40–44px for primary actions, 36px for supporting actions and 36×36px for icon buttons',
    'A screen-reader-only AccessibleChartSummary on every chart that describes what the chart shows, beyond its title',
    'role="alert" on the patient safety strip, so screen readers get allergy information immediately',
    'Visually hidden table captions and scope="col" headers so screen readers read tables in the right order',
    'With reduced motion turned on, drawer slide animations are removed entirely to avoid vestibular triggers',
  ],

  techStack: [
    { label: 'Frontend', value: 'React, TypeScript, CSS Modules' },
    { label: 'UI', value: 'My own component library and CSS custom-property tokens, no UI framework' },
    { label: 'Status system', value: 'Four dimensions: severity, workflow, timing, ownership' },
    { label: 'Charts', value: 'Recharts, each chart wrapped with a screen-reader-only summary' },
    { label: 'Data', value: 'Module-scope mock clinical datasets, no backend' },
    { label: 'Design', value: 'Claude, Claude Code, Procreate for shift storyboarding' },
    { label: 'Version control', value: 'GitHub, four reviewed pull requests' },
    { label: 'Deployment', value: 'Vercel, live prototype with SPA routing configured' },
  ],

  limitations: [
    'Mock clinical data only, with no EMR integration, scheduling API or persistence layer',
    'No authentication, role-based access control or audit logging, all of which a real provider tool requires',
    'Four screens still clip content inside a non-scrolling container at 430px and below',
    'Table-heavy screens scroll sideways at mobile width instead of turning into cards',
    'The direction drew on one informal conversation with a practising physician. There was no structured usability testing with practising GPs, and no notes or quotes from that conversation are included here',
    'Search, filter and primary actions are present but do not change any state',
    'Charts draw fixed series and are not calculated from the underlying appointment data',
    'No automated test coverage or CI accessibility audit',
  ],

  nextSteps: [
    'Run structured sessions with GPs in outpatient settings to check Now / Next / Later against how their shifts really go',
    'Review every severity label, status chip and alert message with a clinical advisor, since this is the highest-risk content in the product',
    'Fix the remaining mobile clipping, and adjust drawer widths and touch targets for tablet use at the bedside',
    'Add role-based views, so that a nurse, an admin and a specialist each see their own priorities from the same shift data',
    'Connect the roster, records and messages to a real backend with typed API contracts',
    'Add component and interaction tests, and an automated accessibility audit in CI',
  ],

  finalValidation: [
    'The briefing puts clinical priorities ahead of operational figures on first view',
    'Status comes from one set of components and looks the same on every screen',
    'The roster stays easy to scan, and the patient profile holds the full clinical detail',
    'Allergy and risk flags stay visible while moving between roster, profile and drawer',
    'Clicking a row opens the drawer without losing the place in the list behind it',
    'Messages keeps the right patient context attached to each conversation',
    'All routes resolve, and a direct link to a patient record works',
    'No page-level horizontal overflow from 1440px down to 390px',
    'Every icon-only control has an accessible name and a visible focus state',
    'The design system is documented on a page inside the product as well as in this case study',
  ],

  reframe: {
    title: 'What must happen before the next patient?',
    body: 'The brief asked for a modern healthcare dashboard. Dashboards mostly report what has happened, and a clinician starting a shift needs to know what has to happen next. I rebuilt the product around that question and around how a shift runs.',
    cells: [
      { label: 'Now', body: 'What needs clinical action before the next consultation.' },
      { label: 'Next', body: 'The coming ninety minutes, with preparation status attached.' },
      { label: 'Later', body: 'Shift follow-through that can wait without risk.' },
    ],
    safety: 'Red is reserved for patient safety risk and nothing else, so it never turns into background noise.',
  },

  accessibilityNote:
    'These are what I intended in the design and the build of the prototype. No axe scan, screen-reader test or CI accessibility audit is recorded (see limitations).',

  finalValidationNote:
    'This is what the build was meant to satisfy, which I checked by clicking through it. It is a self-review: there are no automated tests and no testing with practising clinicians.',

  reflection:
    'I went in thinking I was designing a healthcare dashboard and came out with something closer to a clinical workflow system. Changing how I understood the problem changed what came after it: the structure, the visual language, the components and the way I talk about the work. I also learned that some components carry meaning as well as style. Putting status into one set of components and keeping red for patient safety were, I think, the two changes that bought the most safety for the least code. Inconsistent status colours make people distrust colour altogether, and misused red teaches clinicians to ignore it. The system also mattered as much as polishing screens. Any one screen looks reasonable by itself, and CareSync only holds together because all of them use the same visual language. The Procreate sketch of the shift was a working tool that I never meant to present, and it made me think about order and coordination in a way that wireframes alone would not have. AI got me through scaffolding, component code and layout exploration quickly. The ordering decisions, the clinical framing and the accessibility pass came from my own reading and testing of the product. The gap I have to be honest about is testing. One informal conversation with a practising physician shaped the direction, but the product has not been validated with practising GPs, and four screens still need responsive work before it could be used at a bedside.',
};
