/**
 * Account Fit Score case study copy (2026-11-30), written for recruiters: clear, confident, no hedging and no
 * questions. Facts only: the screens, the Figma file, and ZoomInfo's public release notes and product page.
 * Images, alt text and the information-architecture trees still come from afsCaseStudy.ts.
 */

export const afsStory = {
  hero: {
    line: 'Teaching an AI model what a great customer looks like',
    summary:
      'Account Fit Score learns from the deals a sales team has already won, then scores every other account by how closely it fits. As a UX/UI designer on the Account Fit Score team at ZoomInfo, I designed the setup flow that makes this possible for people who know their customers, not machine learning: getting the data in, shaping the model, the training run and the results that explain it.',
    meta: [
      { k: 'My role', v: 'UX/UI Designer, ZoomInfo' },
      { k: 'Year', v: '2025' },
      { k: 'Product', v: 'ZoomInfo Admin Portal' },
      { k: 'Scope', v: 'Setup, conditions, training, results' },
    ],
  },

  glance: [
    { k: 'The problem', v: 'Thousands of accounts, and no shared, data-driven way to decide which ones to work first.' },
    { k: 'The solution', v: 'A guided five-stage setup that turns a team’s won deals into a 0 to 100 fit score for every account.' },
    { k: 'My part', v: 'The setup flow: data source, condition builder, processing and ready states, results and model management.' },
    { k: 'Where it is now', v: 'Live in ZoomInfo, and extended in 2025 to HubSpot, Microsoft Dynamics and the Salesforce Prioritize dashboard.' },
  ],

  problem: {
    title: 'Thousands of accounts, and no shared way to rank them',
    body: [
      'Sales and marketing teams work through thousands of accounts. Without a shared, data-driven way to rank them, prioritising comes down to individual judgement and manual CRM queries, and every team does it differently.',
      'Account Fit Score answers this with a predictive model that learns from the deals a team has already won. The design challenge was twofold: make setting up a machine-learning model feel natural for RevOps and sales operations teams, who are experts in their business rather than in machine learning, and make a training run of up to 24 hours feel calm and under control.',
    ],
  },

  users: [
    {
      label: 'RevOps and sales operations teams',
      role: 'Set up and own the scoring model.',
      body: 'They know exactly what a great customer looks like. They need that knowledge to become a working model, without learning machine learning first.',
      tasks: ['Choose the data source: Salesforce or a file', 'Choose the CRM object: Account or Opportunity', 'Define, edit and add conditions', 'Decide whether the model updates itself', 'Save, name and track the training run', 'Review the results and retrain'],
    },
    {
      label: 'System administrators',
      role: 'Connect and maintain the data.',
      body: 'They look after the CRM integration and the data sources the model learns from.',
      tasks: ['Connect Salesforce', 'Change the data source', 'Keep the integration healthy'],
    },
  ],

  process: [
    { title: 'Map the journey end to end', body: 'From the first visit to acting on the scores, including the training run of up to 24 hours and the email that ends it.' },
    { title: 'Design around what people already know', body: 'Conditions use the team’s own CRM fields and values, so defining the model feels like describing a good customer.' },
    { title: 'Design every state', body: 'Empty, Quickstart, configuring, processing, ready and active, plus the error cases such as Salesforce not being connected yet.' },
    { title: 'Build from the product’s patterns', body: 'Condition rows, info banners, status badges, toasts and row menus from the Admin Portal’s own component language.' },
    { title: 'Hand off ready to build', body: 'Final screens marked Ready for Dev, with layouts for four desktop widths: 1920, 1440, 1280 and 960 px.' },
  ],

  processIntro:
    'Five steps took the feature from an idea to dev-ready screens. The AI process shaped every one of them: each screen had to serve the model and the person at the same time.',

  aiIntro:
    'The model learns what a team’s best customers have in common. The people setting it up know their customers, not machine learning, so every stage of the design has two sides: what the model needs, and what the person needs to feel in control. The rest of the page takes one stage at a time. Pick one to jump to it.',

  stageTitles: {
    teach: 'Teach: get the right deals in',
    define: 'Define: say which deals count',
    train: 'Train: make the wait feel calm',
    explain: 'Explain: show why an account fits',
    improve: 'Improve: keep the model current',
  } as Record<string, string>,

  stageLines: {
    teach: 'A model is only as good as the deals it learns from, so the first job is getting the right data in with the least effort.',
    define: 'Teams describe their best customers in their own CRM terms, and see the effect before training starts.',
    train: 'Training runs in the background. The design turns the wait into three clear messages: it saved, your data arrived, and we will email you when it is ready.',
    explain: 'A score earns trust when people can see why. The results show the spread of fit across all accounts and the factors that drove it.',
    improve: 'Markets move and teams change. Everything needed to keep the model current sits on the row and in the results.',
  } as Record<string, string>,

  stagePeople: {
    teach: 'Chooses where the won deals come from: Salesforce or a file.',
    define: 'Sets the conditions and sees which accounts match before committing.',
    train: 'Knows it saved, sees the data arrived, and knows when to come back.',
    explain: 'Sees how many accounts fit, how well, and why.',
    improve: 'Edits, renames, changes the source or retrains, and decides whether the model updates itself.',
  } as Record<string, string>,

  screens: {
    '01': { title: 'Landing', body: 'Three benefit lines explain what Account Fit Score does, with one clear action: Configure AFS. It sits under Go-to-Market, Set Up, in the left navigation.' },
    '02': { title: 'Quickstart guide', body: 'A side panel with progress, a short explainer video and an FAQ helps first-time admins, while Configure AFS stays one click away.' },
    '03': { title: 'Choose the data source', body: 'Import from Salesforce leads as the recommended option. Upload a file sits right below it for teams without a CRM connection.' },
    '04': { title: 'Configure', body: 'The whole setup on one screen: CRM object, a ready-made default condition with a short explanation, Add Condition with its 1/10 counter, and the Auto-update toggle. Save Configuration stays at the top right.' },
    '05': { title: 'Live account preview', body: 'Matching accounts appear beside the conditions, with industry, size and location, so the team can calibrate before training.' },
    '06': { title: 'Edit a condition in place', body: 'A row opens into Field, Operator and Values, with confirm and cancel on the row. Everything else stays in view.' },
    '07': { title: 'Name it at save', body: 'A short modal asks for a name only when saving, pre-filled with New AFS 1.' },
    '08': { title: 'Processing', body: 'The new configuration appears in the list as Processing, and a toast confirms the save and sets the expectation: up to 24 hours.' },
    '09': { title: 'Data received', body: 'Opening the row confirms that 296 accounts were imported for training, shows a sample of them and promises an email when scoring is done.' },
    '10': { title: 'Ready email', body: 'The email names the configuration, lists the top factors behind the scores and links straight back with View Account Fit Score.' },
    '11': { title: 'Results', body: 'A score distribution across Low, Moderate and Great fit, the top factors behind the scores, example great-fit accounts and a Retrain Model button.' },
    '12': { title: 'Manage the model', body: 'Edit, Rename and Change Data Source sit in the row menu of each configuration.' },
  } as Record<string, { title: string; body: string }>,

  decisions: {
    '01': { title: 'Set the time expectation, then confirm the data arrived', what: 'After saving, the list shows a Processing badge and a toast saying scoring might take up to 24 hours. Opening the row repeats the timing, promises an email and shows how many accounts were imported.', why: 'The toast confirms the save and the imported count confirms the data, so people can leave the page with confidence and come back when the email arrives.', instead: 'A progress bar, which would promise a precision that a day-long training run cannot keep.', measure: 'Returns through the ready email, repeat visits during processing, and support contacts about saving and imports.' },
    '02': { title: 'Recommend Salesforce, keep a file upload one click away', what: 'The source modal leads with Import from Salesforce, tagged Recommended. Upload a file sits directly below it.', why: 'Teams with a CRM reuse the data they already keep, and every other team can start the same day.', instead: 'A CRM-only setup that would leave teams without an integration waiting.', measure: 'Share of setups by source, and completion on the file path.' },
    '03': { title: 'Show matching accounts beside the conditions', what: 'A panel on the right counts the matching accounts and lists examples with industry, size and location, updating as conditions change.', why: 'Teams calibrate before training: tighten or loosen a condition, see the effect at once, then commit.', instead: 'A bare count that hides what kind of accounts match.', measure: 'Condition edits before the first save, and engagement with the preview.' },
    '04': { title: 'Place AFS inside the Go-to-Market setup', what: 'The left navigation lists AFS under Go-to-Market, Set Up, beside Target Accounts, Intent and Buying Committees.', why: 'Scoring reads as one step of setting up go-to-market work, right where teams configure the rest.', measure: 'Entry points into AFS: navigation, Overview and Quickstart.' },
    '05': { title: 'Edit each condition in place', what: 'A condition row opens into Field, Operator and Values (up to five values), with confirm and cancel on the row. The form and the preview stay in view.', why: 'Every other condition stays visible while one is edited, so gaps and overlaps are easy to spot.', instead: 'A modal editor that would hide the other conditions.', measure: 'Edits completed against edits cancelled, and validation messages per setup.' },
    '06': { title: 'Start from a ready-made condition', what: 'A new configuration opens with {Account Type} is {Customer}, under a short banner explaining that it can be edited or extended.', why: 'People start from a working example instead of a blank form, and learn how a condition is built by seeing one.', instead: 'An empty builder.', measure: 'Setups saved with the default, edited or extended.' },
    '07': { title: 'Let teams choose how the model stays current', what: 'An Auto-update toggle sits on the configure screen, next to Add Condition and its 1/10 counter.', why: 'Teams that want stable scores and teams that want fresh ones each choose in place, and the counter shows the limit up front.', instead: 'A separate settings page.', measure: 'Auto-update adoption at first save and over time.' },
    '08': { title: 'Show where you are at every depth', what: 'The header reads Account Fit Score (AFS) / Configure, matching the depth in the navigation.', why: 'A clear location on a screen several levels deep keeps people oriented through a long setup.', measure: 'Back-and-forth navigation during setup.' },
  } as Record<string, { title: string; what: string; why: string; instead?: string; measure: string }>,

  today: {
    title: 'Account Fit Score in 2025',
    intro: 'ZoomInfo’s public release notes show the same setup pattern carrying Account Fit Score to two more CRMs and into Salesforce, with each release building on the flow on this page.',
    releases: [
      { date: '22 Jan 2025', title: 'An easier file upload', body: 'The upload finds the domain column whatever it is called (url, domain, website), and the minimum file size moved from 100 accounts to 50.', link: 'Builds on the file path designed into stage 1, Teach, and opens it to smaller teams.' },
      { date: '19 Feb 2025', title: 'Scores from Microsoft Dynamics', body: 'Teams on Microsoft Dynamics generate their score from it, with automatic refresh every 90 days.', link: 'The same idea as the Auto-update toggle on screen 04: the model stays current without redoing the setup.' },
      { date: '18 Mar 2025', title: 'HubSpot, and scores inside Salesforce', body: 'HubSpot data drives the score, with a default condition (Lifecycle Stage = Customer) and up to 10 filters per object type. Salesforce users see the score, fit category and score name in the Prioritize dashboard.', link: 'The default condition and the 10-condition builder from screen 04, carried to a second CRM.' },
      { date: '17 Jun 2025', title: 'Match statistics for uploads', body: 'Admins see how many uploaded records matched ZoomInfo’s data, download the original file and find any domains to fix.', link: 'Extends the imported-accounts confirmation on screen 09.' },
    ],
  },

  results: {
    title: 'What customers report from scoring',
    intro: 'ZoomInfo publishes these results from customers using its predictive account scoring.',
    reported: [
      { value: '43%', label: 'more likely to turn into qualified pipeline', detail: 'Opportunities at higher-scoring accounts, reported by Spekit’s RevOps Manager.' },
      { value: '58%', label: 'faster through qualification', detail: 'The same Spekit opportunities at higher-scoring accounts, on average.' },
      { value: '86%', label: 'of wins from top-scored accounts', detail: 'Reported by Xactly’s CMO, alongside 77% of marketing-qualified leads and 78% of opportunities.' },
    ],
    metricsTitle: 'How success is measured on the setup flow',
    metrics: [
      { title: 'Setup completion', body: 'Teams that start Configure AFS and reach Save Configuration, by data source.' },
      { title: 'Time to first score', body: 'From opening the setup to the ready email.' },
      { title: 'Return through the email', body: 'People who come back through “AFS is ready” to act on the scores.' },
      { title: 'Calibration', body: 'Condition edits and preview use before the first save.' },
      { title: 'Score in use', body: 'The fit filter used in lists and audiences once scores are active.' },
      { title: 'Model freshness', body: 'Retrains and Auto-update adoption over time.' },
    ],
  },

  structureIntro:
    'Account Fit Score sits in the Admin Portal under Go-to-Market, Set Up, next to the other tools a team configures for go-to-market work. Inside, every configuration follows one structure, from source to results.',

  handoff: [
    { title: 'Ready for Dev', body: 'The final file carries a Ready for Dev status and its supporting documentation.' },
    { title: 'Two data paths', body: 'Salesforce and file setups share the page and differ in inputs, validation and data handling, each with its own acceptance criteria.' },
    { title: 'Four desktop widths', body: 'Layouts at 1920, 1440, 1280 and 960 px.' },
    { title: 'States to build', body: 'Hover, focus, disabled and error states for condition rows, toggles, banners and options.' },
    { title: 'One story across channels', body: 'The toast, the Processing row and the ready email stay in step across the product and the notification service.' },
    { title: 'Edge cases', body: 'Salesforce not connected, error cases and an unusual score distribution each have their own frames.' },
  ],

  takeaways: [
    { title: 'Designing for AI is designing for trust', body: 'Show what the model learns from, what it found and why. The preview, the imported count and the top factors do exactly that.' },
    { title: 'A long wait is a design surface', body: 'A clear time estimate, proof that the data arrived and a well-timed email let people move on with confidence.' },
    { title: 'Clear patterns travel', body: 'The default condition and the 10-condition builder later carried Account Fit Score to HubSpot on the same pattern.' },
  ],

  privacy: 'Client details are removed, and the screens use sample data, including the workspace and account names.',

  sources: [
    { label: 'ZoomInfo Marketing release notes, 2025', href: 'https://tech-docs-library.zoominfo.com/public-zoominfo-marketing-2025-release-notes.pdf' },
    { label: 'ZoomInfo, Predictive modelling and Account Fit Score', href: 'https://www.zoominfo.com/offers/predictive-modeling' },
  ],
};
