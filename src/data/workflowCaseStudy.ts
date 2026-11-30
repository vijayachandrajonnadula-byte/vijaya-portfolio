export interface WfDemonstratesItem { title: string; body: string; }
export interface WfToolCategory { category: string; tools: string[]; purpose: string; }
export interface WfActivity { label: string; }
export interface WfPhase {
  num: string;
  id: string;
  title: string;
  description: string;
  activities: string[];
  tools: string[];
  commands?: string[];
  fileTree?: string;
  prChecklist?: string[];
  ciCards?: { status: 'fail' | 'pass'; label: string; issue: string; fix: string; }[];
  breakpoints?: { width: string; label: string; notes: string; }[];
  humanLed: string;
}
export interface WfLesson { title: string; body: string; }

export const workflowCaseStudy = {
  id: 'ai-workflow',
  title: 'AI-Assisted Product Build Workflow',
  subtitle: 'How I built two of my portfolio prototypes, Riverside General and Renewly, from the problem statement to a deployed link, using VS Code, AI coding agents, GitHub pull requests and CI checks.',
  tags: ['Product Workflow', 'AI-assisted Build', 'VS Code', 'GitHub PRs', 'CI/CD', 'React Prototype', 'Documentation', 'Handoff'],

  snapshot: {
    role: 'UX/UI Designer and prototype builder',
    timeline: 'Used on the Riverside General and Renewly builds',
    platform: 'VS Code, GitHub, Vercel',
    tools: 'Claude, Roo Code, Cline, Codex, GitHub, Vercel, React, TypeScript',
    focus: 'Taking each project from problem statement to deployed prototype',
  },

  demonstrates: [
    {
      title: 'A set order of work',
      body: 'Both builds went through the same phases, from writing the problem down to deploying the live site. The phases below show what I decided in each one and why they come in that order.',
    },
    {
      title: 'AI tools with a review step',
      body: 'I used Claude, Roo Code, Cline and Codex to help with implementation. I record what I asked each to do, which decisions I kept for myself and how I reviewed their output before accepting it.',
    },
    {
      title: 'GitHub PR discipline',
      body: 'Each significant change had its own feature branch. Its pull request carried a short description, a small diff and a passing build before I merged it. Both projects used this structure.',
    },
    {
      title: 'CI and build hygiene',
      body: 'A TypeScript check and a Vite build ran before every merge. When one failed, I read the output, fixed the cause on my machine and ran it again before pushing. Phase 8 shows real failures from the builds.',
    },
    {
      title: 'Deployment and live sharing',
      body: 'I deployed both prototypes to Vercel with SPA routing and tested the preview URL before going live. I checked that each link opened for someone else before adding it to the portfolio.',
    },
    {
      title: 'Documents for handoff',
      body: "AGENTS.md records the project conventions, so a person or an agent opening the repo knows how it is organised. The case studies are the record of what was handed over.",
    },
  ] as WfDemonstratesItem[],

  catches: [
    {
      title: 'Direct links returned a 404',
      body: 'On the first preview deploy, opening a case-study URL directly or refreshing it returned a 404. React Router needs a rewrite rule in vercel.json, and I added it before promoting the deploy to production.',
      phase: 'Phase 12, Vercel deployment',
    },
    {
      title: 'One type error listed every affected file',
      body: "TypeScript reported \"Property 'focus' does not exist on type 'Snapshot'\". When I added the optional field to the interface, the compiler pointed to each place that used the type and needed updating, before I opened the browser.",
      phase: 'Phase 8, CI validation',
    },
    {
      title: 'A red build blocked a merge',
      body: "The build failed once on a component file that did not exist yet and once on an unused import (noUnusedLocals). My rule was no merge while the build is red, so I fixed both locally and rebuilt before the pull request went in.",
      phase: 'Phase 8, CI validation',
    },
  ],

  overview: "This page follows the Riverside General and Renewly builds from the first problem brief through research, design exploration, repo setup, coding with AI agents, feature branches, pull request review, CI, deployment and sharing. It leaves out how the tools themselves work. What it records is how I arranged the work so that the design decisions stayed with me and AI helped with the research, layout and coding tasks where it was useful.",

  whyDocument: "The other two case studies show the screens and the design decisions. They say less about how the prototypes got built and checked, so I wrote that down here. I took each one from a problem brief to a live, tested prototype, and this is the record of the steps in between.",

  toolStack: [
    { category: 'Research & framing', tools: ['ChatGPT', 'Claude', 'Perplexity', 'Miro'], purpose: 'To learn about the problem, question my assumptions and map what matters before any design work.' },
    { category: 'Design & exploration', tools: ['Figma', 'Claude Design', 'FigJam'], purpose: 'To try layout directions, component structure and visual style before writing code.' },
    { category: 'AI coding agents', tools: ['Roo Code', 'Cline', 'Codex', 'Claude'], purpose: 'Small implementation tasks such as scaffolding a component, fixing a responsive bug or changing CSS. I reviewed every output before using it.' },
    { category: 'Build & dev', tools: ['VS Code', 'React', 'TypeScript', 'Vite'], purpose: 'Where the code is written and built. TypeScript catches structural mistakes early and Vite reloads quickly while I work.' },
    { category: 'Version control', tools: ['Git', 'GitHub'], purpose: 'A feature branch for each change of any size, merged through a small pull request after the build passes.' },
    { category: 'Deployment', tools: ['Vercel'], purpose: 'Preview URLs for testing before release, with SPA routing set up from the start.' },
  ] as WfToolCategory[],

  phases: [
    {
      num: '01',
      id: 'research',
      title: 'Research & framing',
      description: 'I wrote a problem statement for each project before drawing anything. I used AI research tools to question my assumptions and to find patterns that already exist in that domain. What came out was a short brief that answered what we are solving, who is affected and what success looks like for this prototype. It stopped short of a full spec.',
      activities: [
        'Wrote the main UX problem in one sentence',
        'Used ChatGPT and Perplexity to survey how competitors handle the task and which UX issues are already known',
        'Asked Claude to argue against my assumptions and the way I had framed the problem',
        'Listed what the prototype would try to solve and what it would leave alone',
        'Picked 3 research insights that would affect the main design decisions',
      ],
      tools: ['ChatGPT', 'Claude', 'Perplexity'],
      humanLed: 'Defining the problem, setting the scope, choosing which research insights matter',
    },
    {
      num: '02',
      id: 'design',
      title: 'Design exploration',
      description: 'Before choosing how to build, I used Claude Design and Figma to produce and critique several layout directions. I compared them and picked one. I checked every direction by hand against the UX requirements and the user journey before accepting it.',
      activities: [
        'Produced layout options for the main screens in Claude Design and Figma',
        'Critiqued each one against the user journey and the job each screen had to do, taken from research',
        'Marked where generated layouts were too dense or put the wrong thing first',
        'Chose the direction that served the main task best',
        'Set design tokens for colour, spacing and type before writing code',
      ],
      tools: ['Figma', 'Claude Design', 'FigJam'],
      humanLed: 'Choosing the direction, critiquing it, deciding the hierarchy, defining the tokens',
    },
    {
      num: '03',
      id: 'repo-setup',
      title: 'Repository setup',
      description: 'Each project began as an empty Vite, React and TypeScript scaffold. I decided where routes, data files, components, styles and public assets would live before writing any feature code. I added an AGENTS.md file with the working conventions, so I did not have to explain the project again at the start of every agent session.',
      activities: [
        'Scaffolded the project with npm create vite and the react-ts template',
        'Set the folders: src/pages, src/components, src/data, src/styles, public/images',
        'Added React Router and set up the routes',
        'Put the design tokens in a file of CSS custom properties',
        'Wrote AGENTS.md with the project context, conventions and rules for AI agents',
        'Made the first commit and created the GitHub repository before any feature work',
      ],
      tools: ['VS Code', 'Git', 'GitHub', 'Vite'],
      commands: [
        'npm create vite@latest project-name -- --template react-ts',
        'cd project-name && npm install',
        'npm install react-router-dom',
        'git init',
        'git add . && git commit -m "feat: initial scaffold"',
        'git remote add origin https://github.com/user/project',
        'git push -u origin main',
      ],
      humanLed: 'Architecture, folder layout, route plan, what goes into AGENTS.md',
    },
    {
      num: '04',
      id: 'vscode-agents',
      title: 'VS Code & AI coding agents',
      description: 'I did the build in VS Code. Roo Code, Cline and Codex took on bounded tasks such as generating a component, fixing a responsive problem, adjusting CSS or changing a data structure. I kept each session narrow so I could actually review what came back, and I accepted or rejected each output before starting the next task.',
      activities: [
        'Roo Code for edits across several files and for scaffolding components',
        'Cline for changes to a single file and CSS fixes',
        'Codex for TypeScript type definitions and data structures',
        'Claude as a second opinion on architecture and UX during the build',
        'One task per AI session, with no open-ended requests',
        'Every AI output read before acceptance, and nothing committed automatically',
      ],
      tools: ['VS Code', 'Roo Code', 'Cline', 'Codex', 'Claude'],
      humanLed: 'Scoping each session, reviewing output, accepting or rejecting it, critiquing the UX of generated code',
    },
    {
      num: '05',
      id: 'file-structure',
      title: 'File structure & architecture',
      description: 'In both projects the words sit apart from the layout. TypeScript objects in src/data hold the case study content, page components in src/pages build sections from them, and the shared pieces live in src/components. I could change copy without opening any layout code.',
      activities: [
        'Copy for these case studies sits in src/data and can be edited without touching components',
        'Page components build sections from data and keep no content inline',
        'CaseStudyHero, CaseStudyNav and Timeline are reused across these case studies',
        'Tokens are CSS custom properties, so a colour or spacing value changes in one place',
        'Images in public/images are grouped by project and then by type',
      ],
      tools: ['VS Code', 'TypeScript'],
      fileTree: `src/
├── data/
│   ├── caseStudies.ts          ← Riverside content
│   ├── renewlyCaseStudy.ts     ← Renewly content
│   ├── workflowCaseStudy.ts    ← This showcase content
│   └── projects.ts             ← Homepage project index
├── pages/
│   ├── HomePage.tsx
│   ├── CaseStudyPage.tsx       ← Riverside
│   ├── RenewlyCaseStudyPage.tsx
│   └── WorkflowCaseStudyPage.tsx
├── components/
│   ├── layout/                 ← Header, Footer
│   ├── case-study/             ← CaseStudyHero, CaseStudyNav, Timeline...
│   ├── home/                   ← FeaturedWork, AboutSection...
│   └── ui/                     ← Button, Tag, SectionHeading...
├── styles/
│   └── global.css              ← All styles, design tokens
└── App.tsx                     ← Route config`,
      humanLed: 'Architecture, what goes where, naming, token definitions',
    },
    {
      num: '06',
      id: 'branches',
      title: 'Feature branches & commits',
      description: 'I put each significant change on a feature branch named after the work. Main stayed in a working state and each change could be reviewed on its own. I kept commits small, one logical change each where I could, and aimed for a message that says what changed and why on one line.',
      activities: [
        'Prefixed branch names with the type of work: feat/, fix/, refactor/, content/',
        'Branched from an up to date main before starting something new',
        'Kept each commit to one logical change',
        'Never committed straight to main',
        'Ran the build before opening a pull request',
      ],
      tools: ['Git', 'GitHub'],
      commands: [
        'git checkout main && git pull origin main',
        'git checkout -b feat/case-study-hero',
        '# ... make changes ...',
        'git add src/components/case-study/CaseStudyHero.tsx',
        'git add src/styles/global.css',
        'git commit -m "feat: add hero section with browser chrome preview"',
        'git push origin feat/case-study-hero',
      ],
      humanLed: 'How much goes on a branch, how commits are worded, when a change needs a branch at all',
    },
    {
      num: '07',
      id: 'pr-workflow',
      title: 'PR workflow',
      description: 'Every feature branch went through a pull request with a short note on what changed and why. I ran the checklist below by hand before merging. I kept pull requests small because a large one is harder to read and harder to roll back.',
      activities: [
        'Opened the pull request with a short title naming the change',
        'Added 2-3 lines on what changed, why and what to test',
        'Went through the pre-merge checklist',
        'Read the diff in GitHub before pressing merge',
        'Deleted the branch after the merge',
      ],
      tools: ['Git', 'GitHub'],
      prChecklist: [
        'TypeScript check passes: tsc --noEmit',
        'Vite build passes: vite build or npm run build',
        'No console errors on affected pages',
        'Mobile layout correct at 390px',
        'No horizontal overflow introduced',
        'Content displays correctly and no placeholder text is left',
        'Links and routes work correctly',
        'No unrelated files changed in the diff',
      ],
      humanLed: 'Reviewing the pull request, reading the diff, running the checklist, deciding to merge',
    },
    {
      num: '08',
      id: 'ci',
      title: 'CI validation & build checks',
      description: 'Before every merge I ran the TypeScript type check and a Vite production build, and a failure blocked the merge. Nothing went in while CI was red. The checks caught type errors, missing imports and broken paths before they reached main, and the review pass around them caught responsive problems. The cards below are real failures and how I fixed each one.',
      activities: [
        'Ran tsc --noEmit first to find type errors',
        'Then ran vite build to find import and bundling problems',
        'A pull request merges only when both pass',
        'Read the error message in full. Most failures give a line number and a reason.',
        'Fixed it locally, rebuilt to confirm and pushed the fix as its own commit',
      ],
      tools: ['TypeScript', 'Vite', 'GitHub'],
      commands: [
        'node node_modules/typescript/bin/tsc --noEmit',
        'node node_modules/vite/bin/vite.js build',
        '# Or using npm scripts:',
        'npm run build',
      ],
      ciCards: [
        {
          status: 'fail',
          label: 'TypeScript type error',
          issue: "Property 'focus' does not exist on type 'Snapshot'",
          fix: "Added an optional focus?: string to the Snapshot interface in SnapshotGrid.tsx. TypeScript then flagged each place using the type that needed an update.",
        },
        {
          status: 'fail',
          label: 'Missing component import',
          issue: "Cannot find module '../components/case-study/IterationLog'",
          fix: "The import path was right, but I had not created the file yet. I added IterationLog.tsx with the matching export.",
        },
        {
          status: 'fail',
          label: 'Unused import warning as error',
          issue: "'ScreenshotGallery' is defined but never used (tsconfig: noUnusedLocals)",
          fix: "I had moved the section to a different layout and left its old import behind, so I removed it from the page component.",
        },
        {
          status: 'pass',
          label: 'Clean build after all fixes',
          issue: 'tsc --noEmit: 0 errors, 0 warnings',
          fix: "vite build: dist/assets/index.css 58.46 kB, dist/assets/index.js 286.18 kB. Build passed, ready to merge.",
        },
      ],
      humanLed: 'Reading the error, choosing the fix, deciding whether it blocks the merge or is only a warning',
    },
    {
      num: '09',
      id: 'merge',
      title: 'Merge & conflict resolution',
      description: 'Small pull requests kept conflicts rare. They did happen when two branches both edited global.css or a shared data file. I found the conflicting blocks, worked out what each side was trying to do and wrote a merged version that kept both, without taking one side on trust.',
      activities: [
        'Pull the latest main before rebasing or merging',
        'Read both sides before choosing, and do not accept HEAD or incoming automatically',
        'If both sides added CSS rules, keep both and put them in a sensible order',
        'If both changed the same data field, settle what it should say before editing',
        'Build the merged result from fresh before pushing',
      ],
      tools: ['Git', 'VS Code'],
      commands: [
        'git checkout feat/my-branch',
        'git fetch origin && git rebase origin/main',
        '# VS Code merge editor opens on conflict',
        '# Resolve manually, read both sides',
        'git add src/styles/global.css',
        'git rebase --continue',
        'npm run build  # verify merged result builds cleanly',
      ],
      humanLed: 'Understanding the conflict, deciding what the merged version should do, checking the build afterwards',
    },
    {
      num: '10',
      id: 'local-preview',
      title: 'Local dev & live preview',
      description: 'I kept the local dev server running while I worked, and Vite HMR showed each change without a full page reload. I checked layouts in browser DevTools before committing. A serious responsive problem counted as a bug and got fixed before I pushed.',
      activities: [
        'npm run dev starts the local server on localhost:5173',
        'Vite HMR updates a changed component without reloading the page',
        'The DevTools device toolbar for quick checks at each breakpoint',
        '390px (iPhone 14) is the narrowest width I support',
        'Console open while testing, to catch runtime errors before committing',
        'overflow-x: hidden on body stops stray elements from widening the page',
      ],
      tools: ['VS Code', 'Vite', 'Chrome DevTools'],
      commands: [
        'npm run dev',
        '# Opens http://localhost:5173',
        '# Vite HMR active, save a file to see changes instantly',
      ],
      humanLed: 'What to test, which widths matter, whether a layout problem blocks the commit or can stay',
    },
    {
      num: '11',
      id: 'responsive-qa',
      title: 'Responsive QA',
      description: 'I checked responsive behaviour twice. While building, I made quick checks in DevTools. Before merging a pull request, I went through each main page at five widths, looked for horizontal overflow, tested the touch targets and made sure small text could still be read.',
      activities: [
        'Five widths for each change of any size: 1440, 1024, 768, 430, 390px',
        'No horizontal overflow at any of them, with overflow-x hidden on body as a baseline',
        'Navigation can be read and used at every width',
        'No text under 14px at 390px',
        'Touch targets of at least 44px on mobile',
        'Forms in one full-width column on mobile',
      ],
      tools: ['Chrome DevTools', 'VS Code'],
      breakpoints: [
        { width: '1440px', label: 'Wide desktop', notes: 'The max-width container applies and the full grid is used' },
        { width: '1024px', label: 'Laptop', notes: 'Navigation stays horizontal and the grid drops to two columns' },
        { width: '768px', label: 'Tablet', notes: 'The first width where I look for overflow and a wrapping nav' },
        { width: '430px', label: 'Mobile L', notes: 'A common Android width, so the layout must be one column' },
        { width: '390px', label: 'iPhone 14', notes: 'The narrowest width I test, and every layout has to work here' },
      ],
      humanLed: 'Spotting what a change broke, deciding what is acceptable at each width',
    },
    {
      num: '12',
      id: 'deploy',
      title: 'Vercel deployment',
      description: 'I deployed both prototypes to Vercel, always to a preview environment first, and opened the live URL before setting the production alias. React Router needs a rewrite rule in vercel.json, otherwise a direct URL or a refresh returns a 404. The first preview showed exactly that and I fixed it before promoting.',
      activities: [
        'Connected the GitHub repository to a Vercel project that deploys on each push to main',
        'Build command npm run build, output directory dist',
        'Added vercel.json with the SPA rewrite rule',
        'Opened the preview URL before promoting it to production',
        'Tested each route on the preview: home, case study, about, 404',
        'Confirmed the prototype link could be shared before putting it in the portfolio',
      ],
      tools: ['Vercel', 'GitHub'],
      commands: [
        '# vercel.json, required for React Router SPA routing:',
        '{',
        '  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]',
        '}',
        '',
        '# After pushing to main, Vercel auto-deploys',
        '# Preview URL available within ~60 seconds',
      ],
      humanLed: 'Deploy settings, checking the routes, reviewing the preview before it goes to production',
    },
    {
      num: '13',
      id: 'handoff',
      title: 'Sharing & handoff',
      description: "What I handed over for each project was a live link to a working prototype that opens without any setup. The Riverside General and Renewly case studies link to their prototype at the top of the page, and Renewly's also links to its GitHub repository. AGENTS.md in the portfolio repo sets out the working rules for a future collaborator or AI agent, and the case studies explain the work.",
      activities: [
        'Checked that each prototype URL opens in any browser without signing in',
        'Set the GitHub repositories to public so they can be read',
        'Portfolio cards showed the prototype URL inside a drawn browser bar',
        "Put the prototype link in the buttons at the top of each case study, with a GitHub link on Renewly's",
        'Updated AGENTS.md after each project with any new conventions',
      ],
      tools: ['Vercel', 'GitHub'],
      humanLed: 'Deciding what to share, who with and in what form',
    },
  ] as WfPhase[],

  whatWorked: [
    {
      title: 'Scoped AI sessions',
      body: 'When a session had one defined task, I could read all of its output and spot mistakes. Open-ended sessions produced large diffs that were hard to review. A narrow session produced a small change that I could accept or reject as a whole.',
    },
    {
      title: 'AGENTS.md for new sessions',
      body: 'I wrote AGENTS.md early in each project, so a new AI session could pick up the conventions without me repeating them. It also stated what the project was and was not trying to do, which stopped the scope from drifting.',
    },
    {
      title: 'TypeScript to find what a change touches',
      body: 'Type errors showed broken data structures before the code ran. When I added a field to a data interface, the compiler listed the places that had to handle it, often while I was still editing and before any build.',
    },
    {
      title: 'One branch for one concern',
      body: "Small, named branches made the history easy to follow. A name like fix/mobile-overflow says what happened and feat/updates says nothing. With one concern per branch, rolling back and reviewing stayed practical.",
    },
    {
      title: 'Build gate before merge',
      body: 'Running tsc --noEmit and vite build before each merge stopped most regressions there. A passing build says nothing about whether the UX is right. A failing one always blocks, and it is quicker to find it on my machine than after pushing.',
    },
  ] as WfLesson[],

  whatIdChange: [
    {
      title: 'Earlier design token definition',
      body: 'I added some tokens halfway through, when new components needed values the system did not have. A fuller set at the start would have meant fewer one-off additions and a token file I could trust from the first day.',
    },
    {
      title: 'Storybook for shared components',
      body: 'I built cards, tags, buttons and galleries directly inside pages. With Storybook from the start, their variants would have been easier to see and I would have duplicated fewer CSS rules between sections.',
    },
    {
      title: 'Structured breakpoint snapshot tests',
      body: 'All responsive checks were done by hand. Visual snapshot tests at the main widths would have caught regressions automatically, where I relied on remembering to look before each merge.',
    },
  ] as WfLesson[],

  techStack: [
    { label: 'Frontend', value: 'React 18, TypeScript 5, Vite 5' },
    { label: 'Styling', value: 'Plain CSS with custom properties and no CSS framework' },
    { label: 'Routing', value: 'React Router v6, a single-page app where each page has its own URL' },
    { label: 'AI agents', value: 'Claude, Roo Code, Cline and Codex, helping with bounded implementation tasks' },
    { label: 'Version control', value: 'Git and GitHub, with feature branches and pull requests' },
    { label: 'Deployment', value: 'Vercel, with preview and production environments and SPA routing' },
  ],

  reflection: "The clearest thing I learned is that AI tools work well on a specific, narrow task and fall apart when left to run open-ended. They made research, layout exploration and coding faster. I did not hand over the product decisions, the UX critique or the call on what ships. Every time something went wrong, I had accepted AI output without reading it carefully. When I kept sessions focused and reviewed everything, the work came out clean, and that is how I would run the next build.",
};
