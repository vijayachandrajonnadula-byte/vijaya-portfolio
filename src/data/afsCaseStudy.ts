export interface AfsDecision {
  num: string;
  title: string;
  /** What is visible on the screens. */
  saw: string;
  /** My reading of why it is that way, hedged because there is no discovery artifact. */
  reading: string;
  /** One alternative, only where the screens make it inferable. */
  alternative?: string;
  /** What I would instrument or test. No invented numbers. */
  instrument: string;
  /** 'designed' only when the owner confirms it; the default is 'observed'. */
  basis: 'designed' | 'observed';
  /** Screen numbers this decision refers to. */
  screens: string;
  /** Optional screen crop shown with the decision (full image opens on zoom). */
  crop?: { src: string; pos: string; alt: string };
}

export interface AfsScreen {
  num: string;
  title: string;
  /** Bold first clause: the decision the screen shows. */
  lead: string;
  body: string;
  alt: string;
  keyElements: string[];
  src: string;
}

export interface AfsComponentPattern {
  name: string;
  description: string;
  usage: string;
}

export interface AfsHandoffCard {
  title: string;
  body: string;
}

export interface AfsNote {
  text: string;
  criteria: string;
}

export const afsCaseStudy = {
  id: 'afs-enterprise-workflow',
  title: 'Account Fit Score (AFS)',
  subtitle:
    "Setting up AI account scoring in ZoomInfo's Admin Portal: choose a data source, define conditions, wait for the model, then act on the scores.",
  tags: ['Enterprise UX', 'Workflow Design', 'Admin Portal', 'B2B SaaS', 'Configuration UI', 'Figma'],

  myPart:
    'I was a UX/UI Design Contributor on the Account Fit Score team. This write-up covers the configuration workflow, the condition builder and data source management.',
  outcome:
    'Final screens Ready for Dev in 2025. Account Fit Score is live in ZoomInfo, and through 2025 it reached HubSpot, Microsoft Dynamics and the Salesforce Prioritize dashboard on the same setup pattern.',
  statusLabel: 'Live in ZoomInfo, 2025',

  snapshot: [
    { label: 'Role', value: 'UX/UI Design Contributor, Account Fit Score team' },
    { label: 'Company', value: 'ZoomInfo, enterprise B2B intelligence platform' },
    { label: 'Platform', value: 'Enterprise web application, Admin Portal' },
    { label: 'Source', value: 'Final Figma UI screens, 2025, Ready for Dev status' },
    { label: 'Focus', value: 'Configuration workflow, condition builder, data source management' },
    { label: 'This page', value: 'My audit of the final screens: flow, decisions, notes for build' },
  ],

  readingNote: {
    title: 'How to read this page',
    items: [
      'This is company work. I have left out business logic, scoring internals and team details on purpose.',
      'I rebuilt it from the final Figma screens. I have no research or discovery artifact to go with them, so every reason I give is my reading of the screens. None of it is a recorded fact.',
      'The 2025 releases and the customer results come from ZoomInfo’s public release notes and product pages, listed under Sources at the end.',
      'A decision tagged "Observed from the final screens" describes what the screens show and does not say who designed it. The tag "Designed by Vijay" is kept for decisions I have confirmed as my own.',
      'The screens are shown as exported. The workspace name (Cyberlock), the placeholder user name (Bob) and the third-party company names in the account lists are sample data. They are not client records.',
    ],
  },

  overview:
    'Account Fit Score (AFS) sits in the Admin Portal under Go-to-Market, Set Up. On the screens, a team picks a data source, defines conditions, saves and waits for scoring to finish. A list then shows each configuration with its status. Once active, it opens to a score distribution and the top factors behind the scores.',

  problem: {
    main: 'The feature asks RevOps and sales operations users to set up a scoring model. They know their business, but they are not machine-learning specialists. Scoring is slow (the screens say it might take up to 24 hours) and the user cannot watch it happen.',
    detail:
      'As I read the screens, someone going through this keeps needing to know where they are, what they have set up and what happens next. Most of the decisions below answer one of those.',
    highlight:
      'The hardest stretch is the wait. Did it save? Did my data arrive? When will I hear back, and what do I do with the result?',
  },

  userFlowDescription:
    'I read this path off the twelve screens, in order. The Figma canvas also has a CSV path, but I do not have its screens in my reference set, so I only sketch it in the appendix.',

  userFlowSteps: [
    'AFS landing',
    'Configure AFS',
    'Pick source: Salesforce or file',
    'Define conditions + preview',
    'Save Configuration',
    'Name it',
    'Processing (up to 24 hours)',
    'Email: AFS ready',
    'Results and Retrain',
  ],

  decisions: [
    {
      num: '01',
      title: 'Say how long scoring takes, then confirm the data arrived',
      saw: 'After Save, the list shows a Processing badge and a toast: "AFS configuration successfully saved. Score generation is in progress and might take up to 24 hours." Opening the row repeats the 24 hours, promises an email, and shows how many accounts were imported, with a sample of them.',
      reading:
        'I think the toast is there to answer "did it save?" and the imported count to answer "did my data arrive?". With both settled and an email promised, the user can leave the page.',
      alternative: 'A progress bar. My inference is that it would fit badly if the duration can vary up to a whole day.',
      instrument:
        'What I would instrument: how many people come back from the email and how many keep checking the list, and whether support questions about "did it save?" drop.',
      basis: 'observed',
      screens: '08, 09, 10',
      crop: {
        src: '/images/projects/afs/screens/afs-09-processing-detail.png',
        pos: '30% 40%',
        alt: 'Expanded Processing row stating that scores might take up to 24 hours and that 296 accounts were imported, followed by a sample of eight accounts.',
      },
    },
    {
      num: '02',
      title: 'Recommend Salesforce, keep a file upload one click away',
      saw: 'The source modal puts "Import from Salesforce" first, with a Recommended tag and a shaded card. Below it, "Upload a file" asks for a CSV of website URLs for at least 100 best-fit customers.',
      reading:
        'Salesforce is clearly the default, which pushes teams that have a CRM to reuse the data already in it. Teams without one can still carry on with a file.',
      alternative: 'Offering the CRM only, which would block workspaces that have no integration.',
      instrument:
        'What I would instrument: how choices split between the two sources, and where people drop off on the file path. Finding 100 customers for the file is a real hurdle.',
      basis: 'observed',
      screens: '03',
      crop: {
        src: '/images/projects/afs/screens/afs-03-import.png',
        pos: '50% 50%',
        alt: 'Modal titled Import your past deals to configure Account Fit Score, with Import from Salesforce marked Recommended above Upload a file.',
      },
    },
    {
      num: '03',
      title: 'Show matching accounts beside the conditions',
      saw: 'A panel on the right reads "356 Accounts Found" above a scrollable list of example accounts. On the naming step the count is 296 with two conditions, so it appears to recalculate as conditions change.',
      reading:
        'It looks like a way to calibrate before committing. Someone can tighten or loosen a condition, see what it does to the matches, and only then start a long training run.',
      alternative: 'Showing the count alone. It would be cheaper to build, but you could not tell what kind of accounts match.',
      instrument:
        'What I would instrument: how many times conditions are edited before the first save, and whether people read the preview list or ignore it. Risk: someone could take the sample accounts for the final scored list.',
      basis: 'observed',
      screens: '04, 05, 06, 07',
      crop: {
        src: '/images/projects/afs/screens/afs-05-preview.png',
        pos: '100% 30%',
        alt: 'Right-hand panel headed 356 Accounts Found with a list of example accounts and their industry, size and location.',
      },
    },
    {
      num: '04',
      title: 'Place AFS inside a Go-to-Market hierarchy',
      saw: 'The left navigation lists AFS under Go-to-Market, Set Up, alongside Target Accounts, Intent and Buying Committees. A General group (Analytics, Integrations and others) sits below.',
      reading: 'Scoring appears as one step in setting up go-to-market work, next to the other things a team configures there.',
      instrument: 'What I would instrument: how often users reach AFS from this navigation, compared with the Overview or Quickstart.',
      basis: 'observed',
      screens: '01',
    },
    {
      num: '05',
      title: 'Edit a condition in place',
      saw: 'The condition row turns into Field, Operator and Values dropdowns (Values takes up to five), with confirm and cancel icons at the end of the row. The rest of the form and the preview stay on screen.',
      reading: 'Because the edit happens in the row, the other conditions stay visible. That should make gaps and overlaps easier to spot.',
      alternative: 'A modal editor, which would hide the other conditions.',
      instrument: 'What I would instrument: abandoned edits (cancel after a change) and validation errors from conflicting conditions.',
      basis: 'observed',
      screens: '06',
    },
    {
      num: '06',
      title: 'Start from a default condition with a dismissible explanation',
      saw: 'A new configuration already holds one condition, {Account Type} is {Customer}, under an info banner: "This is a default condition. You can edit or add more conditions as required."',
      reading: 'The user has somewhere to start and can see what a valid condition looks like before writing one.',
      instrument: 'What I would instrument: how many users save with the default unchanged.',
      basis: 'observed',
      screens: '04',
    },
    {
      num: '07',
      title: 'Keep the auto-update choice on the configure screen',
      saw: 'An "Auto-update AFS model" toggle with an info icon sits on the same line as Add Condition, which has a 1/10 conditions counter.',
      reading: 'A team that wants a stable model and a team that wants fresh scores can each choose here, without going to a settings page. The counter shows the limit before anyone hits it.',
      instrument: 'What I would instrument: the toggle state at first save and how often it is changed later. Risk: an info icon alone may not make clear what auto-update does.',
      basis: 'observed',
      screens: '04',
    },
    {
      num: '08',
      title: 'Show location with a breadcrumb',
      saw: 'The header reads "Account Fit Score (AFS) / Configure", matching how deep the page sits in the sidebar.',
      reading: 'It is a cheap way to say where you are on a screen several levels down.',
      instrument: 'What I would instrument: nothing specific. I would check that it exposes the current page to assistive technology (see notes for build).',
      basis: 'observed',
      screens: '04',
    },
  ] as AfsDecision[],

  iaDescription:
    'I rebuilt this from the left navigation on the configure screen and from frame names in the Figma canvas. None of it comes from a documented sitemap.',

  iaTree: [
    { label: 'Admin Portal', indent: 0 },
    { label: 'Overview', indent: 1 },
    { label: 'Go-to-Market', indent: 1 },
    { label: 'Set Up: Target Accounts, Intent, Account Fit Score (AFS), Buying Committees, WebSights, FormComplete, Go-to-Market Plays', indent: 2 },
    { label: 'General: Analytics, User Management, Configurations, Privacy, Integrations, Enrich', indent: 2 },
  ],

  afsIaTree: [
    { label: 'Configure (CRM source)', indent: 0, active: true },
    { label: 'Account Object or Opportunity Object conditions', indent: 1 },
    { label: 'Condition builder (add, edit, remove)', indent: 2 },
    { label: 'Auto-update toggle', indent: 2 },
    { label: 'Configure (file source)', indent: 0 },
    { label: 'Default AFS', indent: 0 },
    { label: 'Edit view', indent: 0 },
    { label: 'Change data source', indent: 0 },
    { label: 'Retrain model', indent: 0 },
    { label: 'Renaming', indent: 0 },
    { label: 'States: Salesforce not integrated, error cases, score distribution edge case', indent: 0 },
  ],

  users: [
    {
      type: 'Primary',
      label: 'RevOps and sales operations teams',
      description:
        'I inferred this group from the product area and the copy, without research. They set up the scoring model and understand the business criteria, but may well have no machine-learning background.',
      tasks: [
        'Choose a data source (Salesforce or file)',
        'Choose the CRM object (Account or Opportunity)',
        'Review, edit and add conditions',
        'Switch auto-update on or off',
        'Save, name and wait for scoring',
        'Review results and retrain',
      ],
    },
    {
      type: 'Secondary',
      label: 'System administrators and IT owners',
      description:
        'I inferred this group from the "Salesforce not integrated" and "Change Data Source" frames in the canvas. They look after integrations and data sources.',
      tasks: ['Connect Salesforce', 'Resolve the not-integrated state', 'Change the data source'],
    },
  ],

  designSystemDescription:
    'These pieces repeat across the screens, and I have redrawn them here as small tiles. The colours are approximate: I estimated them from screenshots and did not extract them from Figma.',

  designSystemColors: [
    { hex: '#1B7AFF', name: 'Primary blue (approx.)' },
    { hex: '#FFFFFF', name: 'White' },
    { hex: '#F7F9FC', name: 'Light surface (approx.)' },
    { hex: '#E2E8F0', name: 'Border (approx.)' },
    { hex: '#0F172A', name: 'Near-black text (approx.)' },
    { hex: '#64748B', name: 'Muted text (approx.)' },
  ],

  screens: [
    {
      num: '01',
      title: 'Landing, not configured yet',
      lead: 'Explain the feature before asking for setup.',
      body: 'With nothing configured, the page gives three benefit lines and one action, "Configure AFS", repeated at the top right and in the centre. Account Fit Score is highlighted in the left navigation under Go-to-Market, Set Up.',
      alt: 'Account Fit Score page with no configuration yet: an illustration, three benefit bullets and a Configure AFS button, with Account Fit Score highlighted in the left navigation.',
      keyElements: [
        'Left navigation with Account Fit Score (AFS) highlighted under Set Up',
        'Three benefit bullets: predict fit, use firmographics, align sales and marketing',
        '"Configure AFS" button, top right and centre',
      ],
      src: '/images/projects/afs/screens/afs-01-landing.png',
    },
    {
      num: '02',
      title: 'Landing with the Quickstart guide',
      lead: 'Offer onboarding in a side panel.',
      body: 'A Quickstart panel opens on the right. It greets a placeholder name, shows progress (37% completed, 3 of 7 steps), explains AFS with a short video and lists an FAQ. The Configure AFS button in the page stays visible.',
      alt: 'Landing page with an Admin Quickstart Guide panel open on the right, showing 37 percent progress, an AFS explainer video and three FAQ questions.',
      keyElements: [
        'Progress: 37% completed, 3 of 7 steps',
        'Account Fit Score section with explainer text, "Learn more" link and video',
        'FAQ list, including "What is Default AFS?"',
        'Close icon at the top right of the panel',
      ],
      src: '/images/projects/afs/screens/afs-02-quickstart.png',
    },
    {
      num: '03',
      title: 'Choose a data source',
      lead: 'Recommend one source, keep the other visible.',
      body: 'A modal titled "Import your past deals to configure Account Fit Score" offers Import from Salesforce (tagged Recommended) and Upload a file (a CSV of website URLs for at least 100 best-fit customers). The close icon is the only visible way out.',
      alt: 'Modal with two options: Import from Salesforce, marked Recommended, and Upload a file for a CSV of at least 100 best-fit customers, over a dimmed landing page.',
      keyElements: [
        'Import from Salesforce card with a Recommended tag',
        'Upload a file card with its 100-customer minimum',
        'Close icon at the top right',
      ],
      src: '/images/projects/afs/screens/afs-03-import.png',
    },
    {
      num: '04',
      title: 'Configure with the default condition',
      lead: 'Keep the whole configuration on one screen.',
      body: 'From the top: breadcrumb, CRM object choice (Account or Opportunity), a dismissible info banner, one condition row, Add Condition with a 1/10 counter, and the Auto-update toggle. Cancel and Save Configuration are at the top right. The right panel shows what look like loading placeholders.',
      alt: 'Configure Account Fit Score screen with the Account Object option selected, an info banner, one condition reading Account Type is Customer, an Add Condition button and an auto-update toggle.',
      keyElements: [
        'Breadcrumb: Account Fit Score (AFS) / Configure',
        'Account Object (selected) and Opportunity Object',
        'Info banner about the default condition',
        '{Account Type} is {Customer} with a "..." menu',
        'Add Condition, 1/10 conditions added',
        'Auto-update AFS model toggle and info icon',
        'Cancel and Save Configuration',
      ],
      src: '/images/projects/afs/screens/afs-04-configure.png',
    },
    {
      num: '05',
      title: 'Configure with the account preview',
      lead: 'Show matching accounts next to the conditions.',
      body: 'The right panel has filled in. It reads "356 Accounts Found" and previews example accounts with industry, size and location. The names are sample data.',
      alt: 'Configure screen with a right-hand panel headed 356 Accounts Found listing example accounts with industry, employee count and location.',
      keyElements: [
        '"356 Accounts Found" with a short explanation',
        'Scrollable list of example accounts',
        'Same condition builder on the left',
      ],
      src: '/images/projects/afs/screens/afs-05-preview.png',
    },
    {
      num: '06',
      title: 'Condition in edit mode',
      lead: 'Edit a condition in place.',
      body: 'The row expands into Field, Operator and Values dropdowns, each marked required. Values takes up to five. A check confirms the edit and an X cancels it. The preview and the other controls stay where they were.',
      alt: 'Condition row in edit mode with Field set to Account Type, Operator set to is (any one of) and a Customer value chip, plus confirm and cancel icons.',
      keyElements: [
        'Field: Account Type, Operator: is (any one of)',
        'Values: Customer, with "(Add up to 5 values)"',
        'Required fields marked with an asterisk',
        'Confirm (check) and cancel (X) icons',
      ],
      src: '/images/projects/afs/screens/afs-06-condition-edit.png',
    },
    {
      num: '07',
      title: 'Name the configuration',
      lead: 'Ask for a name only at save time.',
      body: 'Save Configuration opens a small modal, "Name your Account Fit Score", with "New AFS 1" already in the field. Behind it there are now two conditions, and the preview shows 296 accounts.',
      alt: 'Small modal titled Name your Account Fit Score with a text field containing New AFS 1, over the configure screen showing two conditions.',
      keyElements: [
        'Field pre-filled with "New AFS 1"',
        'Cancel and Save Configuration',
        'Two conditions behind the modal, 2/10 added',
      ],
      src: '/images/projects/afs/screens/afs-07-name.png',
    },
    {
      num: '08',
      title: 'List with a Processing status and toast',
      lead: 'Set the time expectation at the moment of saving.',
      body: 'The list has one row with a Processing badge and CRM (Salesforce) as its data source. The toast reads "AFS configuration successfully saved. Score generation is in progress and might take up to 24 hours." The header counts 1/5 AFS Configured.',
      alt: 'List of Account Fit Score configurations with one row marked Processing and a dark toast at bottom left saying scores might take up to 24 hours.',
      keyElements: [
        'Columns: AFS Name, Status, Data Source, Last Modified, Actions',
        'Processing badge',
        'Toast with a close icon',
        '1/5 AFS Configured counter',
      ],
      src: '/images/projects/afs/screens/afs-08-processing.png',
    },
    {
      num: '09',
      title: 'Processing row, expanded',
      lead: 'Confirm that the data arrived while scoring is still running.',
      body: 'Opening the row shows that scores are being processed, might take up to 24 hours, and that an email will follow. It states that 296 accounts were imported for training and lists eight of them (sample data).',
      alt: 'Expanded Processing row stating that 296 accounts were imported for training the AFS model, followed by a grid of eight sample accounts.',
      keyElements: [
        '"Your AFS scores are being processed"',
        'Email promise: "We will send you an email once the processing is completed"',
        '296 accounts imported, sample of eight',
      ],
      src: '/images/projects/afs/screens/afs-09-processing-detail.png',
    },
    {
      num: '10',
      title: 'Email: your AFS is ready',
      lead: 'Bring the user back by email.',
      body: 'The subject is "ZoomInfo Update: Your AFS is ready to use". The email names the configuration, lists the top features behind the scores, has a "View Account Fit Score" button and shows example great-fit accounts. The greeting uses a placeholder name.',
      alt: 'Email titled ZoomInfo Update: Your AFS is ready to use, saying New AFS 1 has finished processing, listing top contributing features and a View Account Fit Score button.',
      keyElements: [
        'Subject line and greeting',
        'Top contributing features as a bullet list',
        'Red "View Account Fit Score" button',
        'Examples of great-fit accounts',
      ],
      src: '/images/projects/afs/screens/afs-10-email.png',
    },
    {
      num: '11',
      title: 'Results: score distribution and top factors',
      lead: 'Give the model output somewhere to go next.',
      body: 'The Active row opens to a score distribution (Low, Moderate and Great fit by score range), the top factors behind the scores with "more" lists that expand, examples of great-fit accounts and a Retrain Model button.',
      alt: 'Active configuration expanded to show a three-band score distribution bar, a top factors panel with an open technographics list, and example great-fit accounts.',
      keyElements: [
        'Score distribution bar in three fit bands',
        'Top factors contributing to scores, with "more" lists',
        'Examples of great-fit accounts and an "Open in Sales OS" link',
        'Retrain Model button and a "Scores updated on" timestamp',
      ],
      src: '/images/projects/afs/screens/afs-11-results.png',
    },
    {
      num: '12',
      title: 'Row actions menu',
      lead: 'Keep management actions on the row.',
      body: 'The "..." menu on the Active row offers Edit, Rename and Change Data Source.',
      alt: 'List row marked Active with its Actions menu open, showing Edit, Rename and Change Data Source.',
      keyElements: ['Active badge', '"..." menu with Edit, Rename, Change Data Source'],
      src: '/images/projects/afs/screens/afs-12-actions.png',
    },
  ] as AfsScreen[],

  componentPatterns: [
    {
      name: 'Condition builder row',
      description: 'A row reading {Field} is {Value} with a "..." menu. In edit mode it becomes Field, Operator and Values dropdowns.',
      usage: 'Defining scoring conditions. Text chips keep each part separate.',
    },
    {
      name: 'Info banner',
      description: 'A blue-tinted panel inside the form, with text and a dismiss icon.',
      usage: 'Explaining the default condition without stopping the user.',
    },
    {
      name: 'Constrained add row',
      description: '"Add Condition" with a counter, "1/10 conditions added".',
      usage: 'Showing the limit before the user reaches it.',
    },
    {
      name: 'Toggle with info icon',
      description: 'A switch, a text label and an info icon.',
      usage: 'The auto-update setting, whose consequence needs explaining.',
    },
    {
      name: 'Status badge',
      description: 'A small tinted pill with a text label: Processing, Active.',
      usage: 'Showing the state of each model in the list.',
    },
    {
      name: 'Toast',
      description: 'A dark message at the bottom left with a close icon.',
      usage: 'Confirming the save and repeating the 24-hour expectation.',
    },
  ] as AfsComponentPattern[],

  notesForBuild: [
    { text: 'Status badges pair colour with a text label (Processing, Active). Check the pale badge fills against the background.', criteria: 'WCAG 1.4.1, 1.4.3' },
    { text: 'The save toast carries the 24-hour message. Expose it as a status message so assistive technology reads it out without moving focus.', criteria: 'WCAG 4.1.3' },
    { text: 'Icon-only controls (info icon, dismiss X, "..." menu, row expander) need accessible names and must work from the keyboard.', criteria: 'WCAG 4.1.2, 2.1.1' },
    { text: 'The tooltip beside the auto-update toggle should open on keyboard focus and be dismissible.', criteria: 'WCAG 1.4.13' },
    { text: 'In the inline condition editor, return focus to the edited row after confirm or cancel.', criteria: 'WCAG 2.4.3' },
    { text: 'The source and naming modals should move focus in, keep it there and restore it on close.', criteria: 'WCAG 2.4.3, 2.1.2' },
    { text: 'The "..." and row icons look small on the screens. Check that they meet the minimum target size.', criteria: 'WCAG 2.5.8' },
    { text: 'Errors for invalid or conflicting conditions should be written in text. Colour alone is not enough.', criteria: 'WCAG 3.3.1, 1.4.1' },
    { text: 'The breadcrumb should be a navigation landmark and mark the current page.', criteria: 'WCAG 1.3.1, 2.4.8' },
  ] as AfsNote[],

  handoff: [
    {
      title: 'Documentation status',
      body: 'The Figma cover frame shows a Ready for Dev badge with a documentation list. I have not reproduced the linked documents here.',
    },
    {
      title: 'Component states',
      body: 'The screens mostly show default states. A build needs hover, focus, disabled and error states for condition rows, toggles, banners and radio options.',
    },
    {
      title: 'Empty, loading and error states',
      body: 'The canvas has groups for "Salesforce not integrated", unusual error cases and a score distribution edge case. I do not have those frames in my reference set, so I do not describe them.',
    },
    {
      title: 'Two data source paths',
      body: 'The Salesforce and file paths probably need separate acceptance criteria. They share the surrounding page, but their inputs, validation and data handling differ.',
    },
    {
      title: 'Widths',
      body: 'The canvas has a block of frames that appear to be labelled with four desktop widths (1920, 1440, 1280 and 960 px). I have not reviewed them.',
    },
    {
      title: 'Async feedback',
      body: 'Save starts a long process. The frontend and the notification services would need to keep the toast, the Processing row and the email in step.',
    },
  ] as AfsHandoffCard[],

  limitations: [
    'I rebuilt this from final UI screens. I did not have discovery artifacts, research findings or early wireframes, so the reasons are my reading. They are not recorded decisions.',
    'I have abstracted the business-specific conditions, scoring weights and training logic on purpose.',
    'I claim no usability testing and no product metrics. The "what I would instrument" lines are proposals.',
    'The file-upload path, Retrain and other states appear only as sketches in the appendix, labelled as reconstructions, because their screens are not in my reference set.',
    'Colours and type are approximate, estimated from screenshots. I did not extract design tokens from Figma.',
    'I have not marked which individual decisions I designed. "Observed from the final screens" is the only attribution a decision carries until I confirm it.',
  ],

  /* ---------- added 2026-11-30 from ZoomInfo's public release notes and predictive modelling page ---------- */

  /** How the model works (public sources), and where the twelve screens expose each step. */
  aiSteps: [
    { title: 'Start from deals already won', body: 'The model learns from closed-won opportunities in the team’s CRM, or from a file listing its best-fit customers.', mine: 'Screen 03 recommends Salesforce and keeps a file upload one click away. The file asks for the websites of at least 100 best-fit customers.' },
    { title: 'Narrow it with conditions', body: 'The team decides which records count, with conditions on the Account or the Opportunity object.', mine: 'Screens 04 to 06: a default condition, {Account Type} is {Customer}, up to 10 conditions, each edited in place, with matching accounts previewed beside them.' },
    { title: 'Match to company data', body: 'Each record is matched to ZoomInfo’s company data: industry, revenue, location, technographics and more. ZoomInfo does not publish the full list of attributes.', mine: 'Screen 09 says how many accounts were imported (296 in the sample data) while scoring is still running.' },
    { title: 'Learn the pattern, score every account', body: 'The model learns which attributes the best customers share, then scores every available account from 0 to 100 as a Low, Moderate or Great fit.', mine: 'Screen 08 marks the configuration Processing and says scoring might take up to 24 hours. Screen 10 is the email that arrives when it is done.' },
    { title: 'Explain the score', body: 'Each score comes with the attributes that contributed most, so a team can see why an account ranks high.', mine: 'Screens 10 and 11: the top contributing factors, the distribution across three fit bands and examples of great-fit accounts.' },
    { title: 'Retrain as the business changes', body: 'The model can be reconfigured and retrained when the conditions, the data or the market change.', mine: 'Screen 11 has Retrain Model, screen 04 the Auto-update toggle, and the row menu on screen 12 can change the data source.' },
  ],

  /** The AI process, in five stages. The page is organised by these: every screen and decision sits under one. */
  stages: [
    { id: 'teach', name: 'Teach', model: 'Learns from deals the team has already won.', person: 'Chooses where those deals come from: Salesforce or a file.', screens: ['01', '02', '03'], decisions: ['02', '04'] },
    { id: 'define', name: 'Define', model: 'Uses only the records that match the team’s conditions.', person: 'Sets the conditions and sees which accounts match before committing.', screens: ['04', '05', '06', '07'], decisions: ['06', '05', '03', '08'] },
    { id: 'train', name: 'Train', model: 'Matches the records to company data, learns the pattern and scores every account. It can take up to a day.', person: 'Needs to know it saved, that the data arrived, and when to come back.', screens: ['08', '09', '10'], decisions: ['01'] },
    { id: 'explain', name: 'Explain', model: 'Scores accounts 0 to 100 as Low, Moderate or Great fit, with the attributes behind the scores.', person: 'Needs to trust the result: why these accounts, and how many of each.', screens: ['11'], decisions: [] },
    { id: 'improve', name: 'Improve', model: 'Can be retrained when the conditions, the data or the market change.', person: 'Edits, renames, changes the source or retrains, and decides whether it updates itself.', screens: ['12'], decisions: ['07'] },
  ],

  /** What each stage’s screens are for, in one line (shown under the stage heading). */
  stageLines: {
    teach: 'The model is only as good as the deals it learns from, so the first job is getting the right data in, with the least effort.',
    define: 'People who know their customers, but not machine learning, tell the model which deals count, and see the effect before training starts.',
    train: 'Training is slow and invisible. The screens turn a long wait into three clear answers: it saved, your data arrived, we will email you.',
    explain: 'A score nobody understands gets ignored. The results show the spread of fit and the factors that drove it.',
    improve: 'Markets move and conditions change. Everything needed to keep the model current sits on the row and the results.',
  } as Record<string, string>,

  /** Public release history for 2025. Dates and wording from ZoomInfo’s release notes. `link` ties a release to these screens. */
  releases: [
    { date: '22 Jan 2025', title: 'An easier file upload', body: 'The upload now finds the domain column whatever it is called (url, domain, website) and ignores the rest. The minimum file size dropped from 100 accounts to 50.', link: 'Stage 1, Teach, flagged the 100-customer file as a real hurdle for teams without a CRM.' },
    { date: '19 Feb 2025', title: 'Scores from Microsoft Dynamics', body: 'Teams on Microsoft Dynamics can generate their score from it, and those scores refresh automatically every 90 days.', link: 'The same choice the Auto-update toggle on screen 04 gives a team: keep the model current without redoing the setup.' },
    { date: '18 Mar 2025', title: 'HubSpot, and scores inside Salesforce', body: 'HubSpot data can now drive the score, set up with a default condition (Lifecycle Stage = Customer) and up to 10 filters per object type. Salesforce users see the score, fit category and score name in the Prioritize dashboard.', link: 'The default condition and the 10-condition limit are the pattern from screen 04, carried to a second CRM.' },
    { date: '17 Jun 2025', title: 'Match statistics for uploads', body: 'Admins can see how many uploaded records matched ZoomInfo’s data, download the original file and find the domains that did not match, under Admin Portal, AFS, then the model.', link: 'The question screen 09 answers with its imported-accounts count: did my data arrive?' },
  ],

  /** Results ZoomInfo publishes on its predictive modelling page, where Account Fit Score is the featured model. */
  reported: [
    { value: '43%', label: 'more likely to turn into qualified pipeline', detail: 'Opportunities at higher-scoring accounts, reported by Spekit’s RevOps Manager.' },
    { value: '58%', label: 'faster through qualification, on average', detail: 'The same Spekit opportunities at higher-scoring accounts.' },
    { value: '86%', label: 'of wins from accounts scored A or B', detail: 'Reported by Xactly’s CMO, alongside 77% of marketing-qualified leads and 78% of opportunities.' },
  ],
  reportedNote:
    'These are customer results ZoomInfo publishes about its predictive scoring. The page does not say which scoring model each customer used, and none of them is a measurement of the screens on this page.',

  /** What I would watch on the setup flow itself. */
  measures: [
    { title: 'Setup completion', body: 'How many teams that open Configure AFS reach Save Configuration, split by Salesforce and file.' },
    { title: 'Return from the email', body: 'How many people come back through the “AFS is ready” email, and how many keep checking the list instead.' },
    { title: 'Calibration before save', body: 'How often conditions change before the first save, and whether the account preview is read.' },
    { title: 'Retraining', body: 'How often a model is retrained, and how many teams switch Auto-update on.' },
    { title: 'Use of the score', body: 'How often the fit filter is used to build lists and audiences once scores are active.' },
    { title: 'Support load', body: 'Questions about “did it save?” and “did my data arrive?”, before and after the processing and match-rate details.' },
  ],

  sources: [
    { label: 'ZoomInfo Marketing release notes, 2025', href: 'https://tech-docs-library.zoominfo.com/public-zoominfo-marketing-2025-release-notes.pdf' },
    { label: 'ZoomInfo, Predictive modelling and Account Fit Score', href: 'https://www.zoominfo.com/offers/predictive-modeling' },
  ],

  reflection:
    'Working backwards from final screens is closer to a design audit than to discovery. For each choice I can say what is visible and what I think it is for. Where the screens allow it, I can name an alternative, and I can propose what to measure. In my reading, the best part of this flow is its handling of the wait, from the time estimate at save through to a results view that points to a next step. I know least about the users, because the file holds no evidence about them.',

  wireframeNote:
    'Reconstruction: not a shipped screen. I inferred the layout from frame names in the Figma canvas, and all copy is illustrative.',
};
