import type { DemonstratesItem, ResearchInsight } from './caseStudies';

export interface IAColumn {
  label: string;
  items: string[];
}

export interface RenewlyScreen {
  src: string;
  caption: string;
  title: string;
  purpose: string;
  uxNote: string;
}

export interface RenewlyMobileScreen {
  src: string;
  caption: string;
  title: string;
  purpose: string;
  responsiveDecision: string;
}

export const renewlyCaseStudy = {
  id: 'renewly',
  title: 'Renewly SaaS Renewal Management',
  subtitle:
    'A case study about managing SaaS renewals. Finance teams check their subscriptions, see which renewals are risky, approve or reject them and look for savings. I built it as a working, responsive React prototype.',
  tags: [
    'UX/UI Design',
    'SaaS Dashboard',
    'Responsive Product Design',
    'Design System',
    'Product Flow',
    'AI-assisted Workflow',
    'React Prototype',
  ],
  prototypeUrl: 'https://renewly-ux.vercel.app/',
  githubUrl: 'https://github.com/vijayachandrajonnadula-byte/renewly-ux',

  snapshot: {
    role: 'UX/UI Designer, product thinker, prototype builder',
    timeline: 'Portfolio sprint',
    platform: 'Responsive web and mobile',
    tools: 'Figma, Claude Design, React, TypeScript, GitHub, Vercel',
    focus: 'Tracking SaaS renewals, approving them and reviewing savings, on desktop and mobile',
  },

  demonstrates: [
    {
      title: 'Product thinking',
      body: 'I organised Renewly around the jobs involved in a renewal: watching spend, reviewing risk, checking where an approval has got to and deciding what to do next.',
    },
    {
      title: 'UX decision-making',
      body: 'I sorted a lot of renewal information into separate places for overview, detail, status, actions and reporting.',
    },
    {
      title: 'Responsive design',
      body: 'Desktop dashboards and tables become cards on mobile, with a bottom tab bar, a sticky top bar and shorter decision flows.',
    },
    {
      title: 'Design-system thinking',
      body: 'Cards, buttons, status chips, metric cards, navigation states, form controls and mobile action patterns are reused from screen to screen.',
    },
    {
      title: 'AI-assisted workflow',
      body: 'AI tools helped with critique, implementation planning and the structure of this case study. I made the product decisions and had the last word on the UX.',
    },
    {
      title: 'Implementation readiness',
      body: 'I turned the designs into a working React and TypeScript prototype and deployed it on Vercel.',
    },
  ] as DemonstratesItem[],

  overviewParagraphs: [
    'Renewly is a concept for a SaaS renewal tool used by finance and admin teams. In it they review active subscriptions, track renewals that are coming up, pick out high-risk tools, work through approval queues and look at possible savings.',
    'On desktop there is room for dashboard summaries, subscription tables, approval lists, reports and settings. On mobile the same tasks are laid out as stacked cards with fewer metrics, a bottom tab bar and the actions near the top.',
    'The hard part was fitting everything in and keeping it readable. A renewal comes with a date, a cost, an owner, a risk label, an approval state and sometimes a savings estimate. The ones I kept side by side are how urgent it is, where it stands and what to do about it.',
  ],

  problem:
    'A finance user may be watching many tools at once, each with its own renewal date, owner, seat usage, approval state and possible saving. When that information is spread around or crowded together, a deadline can be missed, a decision can stall or a renewal can be approved without anyone knowing enough about it.',

  problemHighlight:
    'When a finance user sees a renewal that matters, its priority, status, owner and next action should already be in front of them.',

  problemQuestions: [
    'What needs attention right now?',
    'Which renewals are high risk?',
    'Who owns the decision?',
    'What approval is pending?',
    'Where can savings be found?',
    'What action should happen next?',
  ],

  goals: [
    {
      title: 'Clarify the main renewal task',
      body: 'Show which subscriptions, renewals and approvals need attention without the user having to go through every screen.',
    },
    {
      title: 'Improve decision visibility',
      body: 'Keep risk, cost, renewal date, owner and next action together, so deciding does not mean looking things up elsewhere.',
    },
    {
      title: 'Create consistent screen hierarchy',
      body: 'Use the same cards, tables, badges, filters and action areas on every page, so each new screen is already familiar.',
    },
    {
      title: 'Support responsive access',
      body: 'Make the product work on desktop and mobile without squeezing desktop tables onto a phone.',
    },
    {
      title: 'Prepare for implementation',
      body: 'Organise screens and components so they can be turned into a React and TypeScript prototype that is easy to maintain.',
    },
  ],

  researchInsights: [
    {
      title: 'Finance users need status visibility before taking action',
      issue:
        'Before choosing an action, a user should know whether a renewal is high risk, waiting for finance, approved or waiting on its owner. A button offered without that status asks them to decide half blind.',
      response:
        'On every screen where a decision is made, status chips and approval labels sit next to the renewal details and the action buttons.',
    },
    {
      title: 'Users need renewal urgency to be visible',
      issue:
        'The renewal date, days remaining and cancellation window decide how long someone has to act. With many renewals to watch, these cannot be left deep inside a detail screen.',
      response:
        'The dashboard, renewal calendar and subscription detail screens show timing through metric cards, grouped lists and date badges.',
    },
    {
      title: 'Savings opportunities need explanation, not just numbers',
      issue:
        'A savings figure on its own gives no way to judge it. The user needs the reason for it and the action being suggested, or the number is likely to be ignored or misread.',
      response:
        'Each savings card names the tool and gives the estimated monthly and annual saving, the reason, confidence level, risk level and recommended action.',
    },
    {
      title: 'Mobile users need action-first summaries',
      issue:
        'A desktop table shrunk to phone width means sideways scrolling or tiny text. Someone checking renewals on a phone wants a summary, the status and the main actions.',
      response:
        'Mobile pages use stacked cards, shorter KPI labels, a bottom tab bar and short action labels such as Approve, Changes and Reject.',
    },
    {
      title: 'Reusable components reduce visual inconsistency',
      issue:
        'The same states, cards, owners, tags, dates and actions turn up on every screen. If they look different each time, users have to read them afresh and may start to doubt the data.',
      response:
        'One set of metric cards, subscription cards, approval cards, status chips, buttons, navigation items and form rows is used on all screens.',
    },
  ] as ResearchInsight[],

  userJourneySteps: [
    'Dashboard',
    'Identify high-risk renewal or pending approval',
    'Open subscription detail or approval queue',
    'Review cost, usage, owner, and risk',
    'Choose action',
    'Track decision in calendar, queue, or reports',
  ],

  userJourneyDescription:
    'A user starts on the dashboard, which shows spend, upcoming renewals, high-risk tools and savings opportunities, and moves from there to a screen for making one decision. The detail and approval screens hold the information needed to act, which keeps it off the dashboard. Reports and settings cover the ongoing management and configuration.',

  iaDescription:
    'I split the product into overview, monitoring, review, decision, reporting and configuration. Each screen has its own responsibility, so a user can tell where they are and what they can do from there, and the layout stays familiar as they move around.',

  iaColumns: [
    {
      label: 'Dashboard',
      items: [
        'Monthly spend summary',
        'Upcoming renewals',
        'High-risk renewals',
        'Estimated annual savings',
        'Needs attention',
        'Approval queue preview',
        'Savings opportunities preview',
      ],
    },
    {
      label: 'Subscriptions',
      items: [
        'All SaaS tools',
        'Tool / vendor details',
        'Owner and department',
        'Cost',
        'Renewal date',
        'Seat utilisation',
        'Risk and approval status',
      ],
    },
    {
      label: 'Renewal Calendar',
      items: [
        'Next 30/60/90 day windows',
        'High-risk upcoming renewals',
        'Renewal spend',
        'Monthly grouping',
        'Renewal cards',
      ],
    },
    {
      label: 'Approval Queue',
      items: [
        'Pending approvals',
        'Owner review',
        'Waiting finance',
        'High-risk approvals',
        'Savings under review',
        'Approve / request changes / reject',
      ],
    },
    {
      label: 'Savings',
      items: [
        'Estimated monthly savings',
        'Estimated annual savings',
        'Confidence level',
        'Risk level',
        'Recommended action',
        'Tool details',
      ],
    },
    {
      label: 'Reports & Settings',
      items: [
        'Finance summary',
        'Spend overview',
        'High-risk renewal list',
        'Renewal alerts',
        'Approval rules',
        'Team roles and notifications',
        'Integrations and billing',
      ],
    },
  ] as IAColumn[],

  wireframesDescription:
    'The wireframes settled what each screen is for, what comes first on it, how it is laid out and how a user gets from one area to another. Visual design was left for later. I drew all eight main screens, so the structure could be reviewed before any design system work began.',

  wireframeImages: [
    { src: '/images/projects/renewly/wireframes/wireframe-dashboard.jpg', label: 'Dashboard: command centre layout' },
    { src: '/images/projects/renewly/wireframes/wireframe-subscriptions.jpg', label: 'Subscriptions: comparison table' },
    { src: '/images/projects/renewly/wireframes/wireframe-renewal-calendar.jpg', label: 'Renewal calendar: time-based planning' },
    { src: '/images/projects/renewly/wireframes/wireframe-approval-queue.jpg', label: 'Approval queue: decision list' },
    { src: '/images/projects/renewly/wireframes/wireframe-savings.jpg', label: 'Savings opportunities: review cards' },
    { src: '/images/projects/renewly/wireframes/wireframe-detail.jpg', label: 'Subscription detail: focused decision view' },
    { src: '/images/projects/renewly/wireframes/wireframe-reports.jpg', label: 'Reports: finance summary' },
    { src: '/images/projects/renewly/wireframes/wireframe-settings.jpg', label: 'Settings: rules and preferences' },
  ],

  uxDecisions: [
    {
      title: 'Dashboard first, details second',
      body: 'The dashboard is the renewal command centre. It puts key metrics, urgent items, a preview of approvals, upcoming renewals and savings opportunities on one page, so a user can choose what to work on without opening subscriptions one by one.',
    },
    {
      title: 'Status and action stay close together',
      body: 'Risk badges, approval states, renewal timing and buttons are grouped with the item they belong to. Having spotted a problem, the user should not have to cross the page to find what to do about it.',
    },
    {
      title: 'Subscriptions use structured comparison',
      body: 'On desktop, subscriptions are a table with columns for tool, owner, cost, renewal date, usage, risk, approval and status. Finance and admin users compare many tools at once, so I chose columns they can run an eye down over larger detail cards.',
    },
    {
      title: 'Approval queue supports decision confidence',
      body: 'Each approval card carries the tool, risk level, request type, owner, renewal cost and reason, with Approve, Changes and Reject on the same card. I did not want buttons with nothing to support the choice.',
    },
    {
      title: 'Savings opportunities are framed as review prompts',
      body: 'Savings cards give the estimated value, reason, confidence, risk and recommended action, and call the figure potential. The amounts are estimates and should not read as money already saved.',
    },
    {
      title: 'Mobile screens use mobile-only structure',
      body: 'On mobile I used stacked cards, shorter KPI labels, a bottom tab bar and a few focused actions. Shrinking the desktop tables was the option I rejected.',
    },
    {
      title: 'Design system supports consistent scale',
      body: 'Metric cards, status chips, buttons, cards, navigation, forms and mobile action areas are shared components. New renewal states and screens can be added from the same parts without the product starting to look mismatched.',
    },
  ],

  designSystemDescription:
    'Web and mobile screens draw on the same foundations. Cards, status indicators, spacing rules, buttons, form controls and navigation patterns repeat across them, so no screen was laid out as a one-off.',

  designSystemImages: [
    { src: '/images/projects/renewly/design-system/00-foundations.jpg', label: 'Foundations and components' },
  ],

  desktopScreenshots: [
    {
      src: '/images/projects/renewly/clean/desktop-dashboard.jpg',
      caption: 'Dashboard: Renewal command centre with spend, risk, approvals, and savings',
      title: 'Dashboard',
      purpose: 'Shows monthly spend, upcoming renewals, high-risk subscriptions, estimated annual savings, a preview of the approval queue and the renewals that are urgent.',
      uxNote: 'Four metric cards sit above grouped lists. Needs attention names each risky tool with its reason and a Review button.',
    },
    {
      src: '/images/projects/renewly/clean/desktop-subscriptions.jpg',
      caption: 'Subscriptions: Structured SaaS tool comparison with renewal and usage data',
      title: 'Subscriptions',
      purpose: 'Lists the SaaS tools in the workspace so users can compare cost, renewal date, owner, seat utilisation, risk, approval state and whether each is active.',
      uxNote: 'A table puts many tools side by side. Filters for category, risk, status, approval and billing cycle narrow the rows without leaving the page.',
    },
    {
      src: '/images/projects/renewly/clean/desktop-detail.jpg',
      caption: 'Subscription Detail: Focused renewal decision view for a single subscription',
      title: 'Subscription Detail',
      purpose: 'Covers one tool: its risk, usage, renewal details, approval workflow, savings estimate and the actions available.',
      uxNote: 'This is where a user goes after spotting a high-risk renewal on the dashboard or in the list. A recommendation at the top explains why to review before approving.',
    },
    {
      src: '/images/projects/renewly/clean/desktop-renewal-calendar.jpg',
      caption: 'Renewal Calendar: Time-based renewal planning view',
      title: 'Renewal Calendar',
      purpose: 'Shows upcoming renewals by time window and month so finance teams can plan around deadlines.',
      uxNote: 'Renewals are listed under each month, with 30, 60 and 90 day filters above. High-risk ones have a red date tile, so they can be picked out before opening anything.',
    },
    {
      src: '/images/projects/renewly/clean/desktop-approval-queue.jpg',
      caption: 'Approval Queue: Decision list for owner and finance review',
      title: 'Approval Queue',
      purpose: 'Collects pending renewal decisions, owner review requests, finance approvals, high-risk approvals and savings under review.',
      uxNote: 'Cards are grouped by whose turn it is. The information and the buttons are on the same card, so a decision can be made without opening a detail view.',
    },
    {
      src: '/images/projects/renewly/clean/desktop-savings.jpg',
      caption: 'Savings Opportunities: Potential savings cards with recommended actions',
      title: 'Savings Opportunities',
      purpose: 'Lists possible savings from reducing seats, cancelling, downgrading or consolidating tools.',
      uxNote: 'Each card gives the estimated value, confidence, risk, reason and recommended action, and its main button is Review with owner. A line at the top says the figures are potential savings.',
    },
    {
      src: '/images/projects/renewly/clean/desktop-reports.jpg',
      caption: 'Reports: Finance summary of renewal activity and spend',
      title: 'Reports',
      purpose: 'Sums up monthly spend, spend on upcoming renewals, approved renewals, pending decisions, high-risk items and estimated savings.',
      uxNote: 'Puts the renewal data into a form finance can use at a regular review, with a written summary, spend by department and buttons to copy or download.',
    },
    {
      src: '/images/projects/renewly/clean/desktop-settings.jpg',
      caption: 'Settings: Workspace rules, alerts, roles, and preferences',
      title: 'Settings',
      purpose: 'Holds company profile, renewal alerts, approval rules, team roles, notifications, integrations and billing preferences.',
      uxNote: 'Each group has its own labelled section, which keeps configuration apart from the daily renewal work.',
    },
  ] as RenewlyScreen[],

  mobileScreenshots: [
    {
      src: '/images/projects/renewly/clean/mobile-dashboard.jpg',
      caption: 'Mobile Dashboard: Action-first renewal overview for smaller screens',
      title: 'Mobile Dashboard',
      purpose: 'Puts the key metrics, a button to review high-risk renewals, the needs-attention list and upcoming renewals on a phone.',
      responsiveDecision: 'The four summary cards become a compact two-by-two grid above stacked lists. The button for the most urgent job comes first on the screen.',
    },
    {
      src: '/images/projects/renewly/clean/mobile-subscriptions.jpg',
      caption: 'Mobile Subscriptions: Card-based SaaS tool scanning with cost and usage',
      title: 'Mobile Subscriptions',
      purpose: 'Lets users look through tools with renewal timing, cost, risk level and seat usage on readable cards.',
      responsiveDecision: 'Each row of the desktop table becomes its own card, with the cost in large type, a seat progress bar and a risk badge.',
    },
    {
      src: '/images/projects/renewly/clean/mobile-approvals.jpg',
      caption: 'Mobile Approvals: Compact decision cards with clear actions',
      title: 'Mobile Approvals',
      purpose: 'Lets users review high-risk approvals on a phone and approve, request changes or reject.',
      responsiveDecision: 'The columns of the desktop cards are stacked into one narrow card. The three buttons are drawn large so they are easy to tap.',
    },
    {
      src: '/images/projects/renewly/clean/mobile-detail.jpg',
      caption: 'Mobile Subscription Detail: Single subscription decision flow on mobile',
      title: 'Mobile Subscription Detail',
      purpose: 'Covers one subscription: decision summary, cost, seat usage, approval workflow status and the available actions.',
      responsiveDecision: 'The desktop layout is stacked into separate sections, ending with a large Approve renewal button and the other actions under it.',
    },
  ] as RenewlyMobileScreen[],

  aiWorkflow: [
    {
      stage: 'Problem framing',
      title: 'Structured the product brief',
      body: 'ChatGPT and Claude helped me organise the product questions, spot UX risks and frame the case study around renewals and the finance decisions in them.',
      note: 'Human task: Define scope, validate the problem statement, decide what to include or cut',
    },
    {
      stage: 'Visual critique',
      title: 'Reviewed hierarchy and readability',
      body: 'I asked AI tools to check hierarchy, contrast, spacing and mobile readability, and whether any screen looked unprofessional or too crammed.',
      note: 'Human task: Review critique results, judge which feedback to act on, and accept or reject suggested changes',
    },
    {
      stage: 'Prototype planning',
      title: 'Supported implementation and deployment',
      body: 'Claude Code, Codex, Roo Code and Cline helped plan the build, refine code, fix responsive problems and prepare the Git and Vercel workflow.',
      note: 'Human task: Scope each implementation session, review all outputs, confirm deployment correctness',
    },
    {
      stage: 'Portfolio structure',
      title: 'Mapped screens into case-study format',
      body: 'AI helped me place the Renewly screenshots into case-study sections that can be reused, and order the account of the product decisions for a recruiter reading it.',
      note: 'Human task: Review structure, confirm accuracy against actual screens, approve final content and order',
    },
    {
      stage: 'Human-led review',
      title: 'Final decisions were human-controlled',
      body: 'I reviewed every final decision by hand against the screens, the live prototype, how it behaved on mobile and the standard I want for my portfolio.',
      note: 'Human task: All product decisions, UX judgement, quality acceptance, and final sign-off',
    },
  ],

  technicalDescription:
    'Renewly is a front-end prototype in React and TypeScript, hosted on Vercel. It has reusable routes and screens for the dashboard, subscriptions, renewal calendar, approval queue, savings opportunities, reports, settings and subscription detail. Mock data drives the flows and interface behaviour. There is no real backend, authentication or production SaaS data. I was not trying to build a production SaaS platform. The aim was a believable interactive version of the design that behaves across screen sizes and shows it can be built.',

  technicalPoints: [
    'React and TypeScript portfolio prototype with Vite build toolchain',
    'Multi-route SPA covering all main product areas including dashboard, subscriptions, approvals, savings, and settings',
    'Reusable components for metric cards, subscription tables, approval cards, savings cards, and navigation',
    'Design-system CSS tokens for colour, spacing, and typography consistent across all screens',
    'Mock SaaS subscription data with typed TypeScript interfaces, no backend dependency',
    'Responsive CSS covering 1440px desktop, 1024px tablet, 768px tablet/mobile, and 390px mobile',
    'GitHub repository with version-controlled project assets and component structure',
    'Vercel deployment, live portfolio prototype accessible via shareable link',
  ],

  testingFlow: 'Dashboard → Subscriptions → Subscription Detail → Approval Queue → Savings Opportunities → Reports → Settings',

  testingChecklist: [
    'Is the main renewal task visible from the dashboard without searching?',
    'Can users identify high-risk renewals quickly from the overview?',
    'Are renewal statuses understandable without additional context?',
    'Is the next action clear at each screen?',
    'Can users compare subscription details in the subscription list?',
    'Can users do the same jobs on mobile as on desktop?',
    'Are approval actions easy to find on both desktop and mobile?',
    'Do users understand why each savings opportunity is suggested?',
    'Are card and button states consistent across all screens?',
    'Is there any horizontal overflow at mobile breakpoints?',
    'Are tap targets usable at 390px?',
    'Does the design system support future screens without introducing new patterns?',
  ],

  responsiveQADescription:
    'I checked these widths myself while building. No test log or device list is kept, so treat the table as a record of intent. The aim on mobile was to keep it from feeling like a squeezed desktop dashboard, with the main renewal information and next actions first and enough space to read them. Someone approving on a phone needs to know as much as someone at a desk.',

  responsiveQA: [
    { breakpoint: '1440px', label: 'Wide desktop', status: 'Self-checked' },
    { breakpoint: '1280px', label: 'Laptop', status: 'Self-checked' },
    { breakpoint: '1024px', label: 'Tablet', status: 'Self-checked' },
    { breakpoint: '768px', label: 'Tablet / mobile', status: 'Self-checked' },
    { breakpoint: '430px', label: 'Mobile L', status: 'Self-checked' },
    { breakpoint: '390px', label: 'Mobile M', status: 'Self-checked' },
    { breakpoint: '360px', label: 'Small mobile', status: 'Self-checked' },
  ],

  accessibilityChecklist: [
    'Built: a clear typography hierarchy, so metric values, headings, section labels, and metadata are visually distinguishable',
    'Built: risk and approval states carry text labels as well as colour, so status is never colour alone',
    'Built: filters, settings controls, and form fields use visible labels rather than placeholder-only patterns',
    'Built: active navigation, selected tabs, and approval statuses are visually distinguished',
    'Designed, not measured: mobile buttons, tabs, and bottom navigation were drawn large, but tap-target sizes have not been measured',
    'Designed, not measured: colours were chosen for readability on light backgrounds, but contrast ratios have not been calculated',
    'Planned, not built: custom focus styles and full keyboard navigation (listed under next steps)',
  ],
  accessibilityNote:
    'This is what the prototype does and does not do for accessibility. No automated scan, keyboard test, or screen-reader test is recorded for the Renewly prototype.',

  limitations: [
    'Portfolio prototype, not a production SaaS product',
    'Mock data only, no real SaaS backend or live subscription feed',
    'No authentication or real finance user accounts',
    'No real SaaS tool integrations or live renewal data',
    'No production-grade approval routing or notification system',
    'No real usability testing with finance or admin users yet',
    'Limited implemented error, loading, and empty states',
    'Approval and savings workflows are demonstrative, not production-connected',
  ],

  nextSteps: [
    'Add realistic SaaS data scenarios with varied renewal states and edge cases',
    'Add empty, error, loading, and success states for all main screens',
    'Expand subscription detail interactions and owner review flow',
    'Add notification and reminder states for approaching renewal deadlines',
    'Test with finance and admin users in a structured usability session',
    'Validate mobile approval flow with real device testing at multiple sizes',
    'Improve accessibility and add keyboard navigation support',
    'Document component behaviour and design system usage rules',
    'Extend the design system to cover more renewal and approval states',
    'Connect to a real SaaS data backend in a future version',
  ],

  iterations: [
    {
      num: 'Round 01',
      title: 'Dashboard density',
      issue: 'The first dashboard showed so many metrics at once that it read like a spreadsheet.',
      fix: 'I grouped them into four summary cards (spend, upcoming, high-risk, savings), with the finer detail reached by hovering or scrolling.',
      why: 'A finance user opening the product wants to know what needs attention today before seeing every figure.',
    },
    {
      num: 'Round 02',
      title: 'Mobile navigation',
      issue: 'On mobile the desktop sidebar folded into a hidden drawer, and the navigation more or less disappeared.',
      fix: 'I replaced it with a bottom tab bar that is always on screen, with five tabs: Home, Subs, Renewals, Approvals and More.',
      why: 'Someone approving renewals on a phone should reach the main screens in one tap. Opening a drawer first gets in the way just when they are trying to act.',
    },
    {
      num: 'Round 03',
      title: 'Status chip readability',
      issue: 'The early status chips showed risk by colour alone, which was inaccessible and unclear at small sizes.',
      fix: 'Every status chip now has a text label as well as a colour, for example High risk, Medium risk, Low risk and Waiting finance.',
      why: 'Colour on its own fails accessibility requirements, and chips glanced at down a table are easy to confuse.',
    },
    {
      num: 'Round 04',
      title: 'Approval queue context',
      issue: 'Approval cards had the renewal name and the buttons, but too little to decide on.',
      fix: 'I put cost, renewal date, seat usage, risk level and owner on each card, ahead of the action buttons.',
      why: 'Without that, approving turns into rubber-stamping. The approver should not have to go and look things up first.',
    },
    {
      num: 'Round 05',
      title: 'Mobile table to cards',
      issue: 'The subscription list was still a desktop table on mobile. Columns overflowed and the text could not be read.',
      fix: 'I replaced the table with stacked cards that list name, status, renewal date, cost and risk down the card.',
      why: 'A table built for 1400px breaks unpredictably at 390px. With cards I control what wraps and what comes first.',
    },
    {
      num: 'Round 06',
      title: 'Screen hierarchy clarity',
      issue: 'Overview and detail content were mixed on the same screens, so it was unclear when to use the dashboard and when the subscription detail.',
      fix: 'I gave each screen one job again: the dashboard for what to deal with first, subscriptions for comparing and detail for acting.',
      why: 'When two screens half do the same job, people check both to find one fact.',
    },
  ],

  techStack: [
    { label: 'Frontend', value: 'React 18, TypeScript 5, Vite 5' },
    { label: 'Routing', value: 'React Router v6, multi-route SPA' },
    { label: 'Styling', value: 'Custom CSS with design system tokens' },
    { label: 'Data', value: 'Mock SaaS subscription data, no backend' },
    { label: 'Version control', value: 'GitHub, feature branches per phase' },
    { label: 'Deployment', value: 'Vercel, live portfolio prototype' },
  ],

  finalValidation: [
    'The dashboard shows spend, risk, approvals, and savings on desktop and on mobile',
    'High-risk subscriptions can be spotted on the dashboard without opening a detail page',
    'The subscription detail page puts cost, usage, owner, risk, and the decision actions on one screen',
    'Approval actions are labelled on both the desktop and the mobile screens',
    'Savings cards give a reason and a confidence level with each figure',
    'The mobile screens use cards instead of tables',
    'Status chips carry a text label alongside colour',
    'The mobile screens show a bottom navigation bar',
  ],
  finalValidationNote:
    'Each item can be confirmed by looking at the screens above or the live prototype. Console errors, horizontal overflow, and tap-target sizes are not listed because no record of those checks is kept in this repository.',

  reflection:
    'Renewly taught me to settle the structure of a product before polishing it. A renewal brings spend, dates, owners, seat use, risk, approval status and savings, and until I had decided which of those mattered most on each screen, nothing I did visually made the screens look clean. What worked best was giving overview, comparison, detail, decision and reporting their own screens. The dashboard is for choosing what to work on, and the deeper screens are for deciding about it. Mobile needed its own layout plan, since resizing the desktop components did not answer what a person on a phone needs first. Next I would test the flow with real finance users and add the states that are still thin: empty, loading, error, confirmation and owner review.',
};
