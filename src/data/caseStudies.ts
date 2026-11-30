export interface DemonstratesItem {
  title: string;
  body: string;
}

export interface ResearchInsight {
  title: string;
  issue: string;
  response: string;
}

export interface Iteration {
  num: string;
  title: string;
  issue: string;
  fix: string;
  why: string;
}

export const riversideCaseStudy = {
  id: "riverside-general",
  title: "Riverside General Hospital Booking",
  subtitle: "A UX/UI case study about booking a hospital appointment. A patient searches for a doctor, checks when they are free, picks a time and confirms. I built it as a working React prototype and put it online.",
  tags: ["UX/UI Design", "Healthcare", "React Prototype", "Design System", "Testing & Iteration", "AI-assisted Workflow", "Responsive QA"],
  prototypeUrl: "https://hospital-booking-portfolio.vercel.app/",

  snapshot: {
    role: "UX/UI Designer, product thinker, prototype builder",
    timeline: "14-day portfolio sprint",
    platform: "Responsive web app",
    tools: "Figma, Claude Design, React, TypeScript, MUI, GitHub, Vercel",
    focus: "Booking a hospital appointment: finding a doctor, choosing a time and confirming it",
  },

  demonstrates: [
    {
      title: "Product thinking",
      body: "I narrowed the brief to one task, booking an appointment, and split it across screens for finding a doctor, choosing a time, entering details and confirming. No page has to do all of that at once.",
    },
    {
      title: "UX decision-making",
      body: "I took slot chips that did nothing off the doctor list, wrote down what each screen is for, and moved time selection to the doctor profile, where the patient has already chosen who to see.",
    },
    {
      title: "AI-assisted delivery",
      body: "ChatGPT, Claude, Roo Code, Cline and Codex helped me frame the research, try layouts and write the prototype faster. I made the product decisions and did the UX critique.",
    },
    {
      title: "Build and shipping mindset",
      body: "I built a working React prototype on feature branches with PR-style iteration, clicked through the whole flow myself at several screen sizes and deployed a live demo on Vercel.",
    },
    {
      title: "Testing and iteration",
      body: "Several rounds of my own critique changed the mobile navigation, the stepper, the date selector layout, what the confirmation page contains and how doctors are listed.",
    },
    {
      title: "Responsive QA",
      body: "I checked 1440, 1024, 768, 430 and 390px in browser DevTools, looking for horizontal overflow and broken layouts. Not checked on physical devices.",
    },
  ] as DemonstratesItem[],

  overview:
    "Riverside General is a responsive prototype for booking hospital appointments. A patient finds a doctor, checks availability, picks a slot, enters their details and gets a confirmation. It starts from a problem I see on hospital websites: someone arrives wanting an appointment and has to get past a lot of other navigation first. The prototype runs from the homepage to managing an existing booking, and each screen has one job. It is built in React and deployed on Vercel, so the whole flow can be tried from a link.",

  problem:
    "A hospital website has to carry departments, emergency information, visitor guidance, locations, health resources, patient portals and appointment options. A patient who only wants an appointment has to work out which of these leads to booking before they can start. It gets worse when a doctor's free times are several steps deep, or when the site asks them to fill in a booking form before they know a suitable time exists.",

  problemHighlight:
    "The patient is there to book an appointment, so the way to do that should be the first thing they find.",

  goals: [
    {
      title: "Make doctor discovery easier",
      body: "Let patients find a doctor by specialty, availability and location without going through department pages. Find Doctors should tell them who they can see and how soon.",
    },
    {
      title: "Show availability before commitment",
      body: "Put free dates and times on the doctor profile, ahead of the booking form. A patient who has already seen an open time has less reason to hesitate over the form.",
    },
    {
      title: "Confirm clearly and reduce uncertainty",
      body: "Straight after booking, give a reference number, the full appointment details, a before-visit checklist and the next actions. Nobody should have to ring the hospital to ask whether it went through.",
    },
  ],

  researchInsights: [
    {
      title: "Users need a clear booking entry point",
      issue:
        "A hospital homepage also has departments, emergency information and visitor guidance on it. I assumed someone who wants to book has to read past these to find the way in, and has to choose between menu items before they have started.",
      response:
        "Put one obvious booking button on the homepage, keep the menu out of its way and take the patient to Find Doctors with no page in between.",
    },
    {
      title: "Availability should appear before commitment",
      issue:
        "If the form comes before the free times, the patient types in their details without knowing whether the time they want exists. I assumed this leads people to give up on the form and to distrust the booking system.",
      response:
        "Move slot selection to the doctor profile, so dates and times are chosen before any personal details are asked for.",
    },
    {
      title: "Doctor listings should support comparison, not scheduling",
      issue:
        "A list full of slot chips and quick-book options gives the patient too much to read on each card and makes doctors harder to weigh against each other. When every card tries to finish the booking, I doubted any would do it well.",
      response:
        "Build the list around comparing specialty, location, a short availability summary and trust signals. Full slot selection moves to the profile, where the patient knows more about the doctor.",
    },
  ] as ResearchInsight[],

  userJourneySteps: ["Home", "Find Doctors", "Doctor Profile", "Select Slot", "Book Appointment", "Confirmation", "Manage Appointment"],
  userJourneyDescription:
    "The early flow had separate stages for finding a doctor, looking at one, booking, confirming and managing the booking afterwards, which kept full scheduling controls off the doctor list. Each stage has one main action. The chosen doctor, date and time are passed forward, so the patient does not enter them again.",

  uxDecisions: [
    {
      title: "Find Doctors is for comparison",
      body: "The first version of the list was collecting slot chips and scheduling options. I cut it back to what helps someone choose: department, details about the doctor, trust signals and the next available time. Booking a slot happens on the profile, so nobody is asked to schedule while still choosing.",
    },
    {
      title: "Doctor Profile supports real slot selection",
      body: "The profile is where the patient reads about the doctor and picks a time, which is closer to how an appointment gets booked in practice. Credentials and the slot picker are on the same page. On desktop the picker sits in a column beside the doctor's details, and on a phone it comes below them.",
    },
    {
      title: "Booking confirms the selected appointment",
      body: "The booking page repeats the doctor, date and time at the top and asks for patient details underneath, so there is no hunting for availability a second time. On desktop an appointment summary sits next to the form while the patient types, which lets them catch a wrong choice before they submit.",
    },
    {
      title: "Confirmation reduces uncertainty",
      body: "Confirmation gives a booking reference, the full appointment details, a before-visit checklist, copy and download actions, add to calendar and a route to Manage Appointment. I wanted the page to work as proof of the booking that the patient can come back to.",
    },
    {
      title: "Manage Appointment gives control",
      body: "One screen lets a patient look up a booking, then reschedule or cancel it. It is linked from the confirmation page, so people learn early that they can change their mind later.",
    },
  ],

  designSystemDescription:
    "I rebuilt screens several times, and the design system stopped them drifting apart. Colour, spacing and type tokens were defined early. The booking flow is assembled from shared components, so screens were not each coded from scratch.",

  earlyStructureIntro:
    "Before any visual work I asked three questions about the booking: what is the patient trying to do, what order should the screens come in, and what is each screen responsible for. The user flow maps the journey from start to finish. The information architecture separates browsing from booking. The wireframes set out layout and what content belongs on which page, with no styling.",

  iaDescription:
    "The IA puts general hospital navigation (Find Doctors, Departments) on one side and the booking path (Doctor Profile → Book → Confirm → Manage) on the other. The booking path runs in a straight line, so general hospital content does not pull a patient away halfway through.",

  wireframesDescription:
    "The early wireframes were about which page does what, what comes first on it and how the booking steps connect. Looks came later. Find Doctors was laid out for comparing, Doctor Profile for reading about a doctor and choosing a slot, Booking for patient details and Confirmation for checking that the booking had worked.",

  designSystemImages: [
    { src: "/images/projects/riverside/design-system/00-cover.jpg", label: "Design system overview" },
    { src: "/images/projects/riverside/design-system/01-color-palette.png", label: "Colour palette" },
    { src: "/images/projects/riverside/design-system/02-typography.jpg", label: "Typography" },
    { src: "/images/projects/riverside/design-system/03-buttons.jpg", label: "Buttons" },
    { src: "/images/projects/riverside/design-system/04-form-fields.png", label: "Form fields" },
    { src: "/images/projects/riverside/design-system/05-alerts.png", label: "Alerts" },
    { src: "/images/projects/riverside/design-system/06-stepper.png", label: "Stepper / progress" },
    { src: "/images/projects/riverside/design-system/07-doctor-card.jpg", label: "Doctor card" },
    { src: "/images/projects/riverside/design-system/08-appointment-summary.jpg", label: "Appointment summary" },
  ],

  aiWorkflow: [
    {
      stage: "Problem framing",
      title: "Structured the brief with AI",
      body: "I used ChatGPT and Claude to challenge my assumptions, look at competitor patterns and organise the problem. That helped me write down what the project would and would not try to solve, and the scope held.",
      note: "Human task: Define scope, validate the problem statement, and decide what to cut",
    },
    {
      stage: "Visual exploration",
      title: "Explored layout directions",
      body: "With Claude Design and reference screenshots I tried different layouts, component hierarchies and levels of density. I critiqued several directions before choosing one, and reviewed everything by hand before keeping it.",
      note: "Human task: Select direction, critique layout, and identify hierarchy issues",
    },
    {
      stage: "Prototype implementation",
      title: "Built with AI-assisted tools",
      body: "Claude, Roo Code, Cline and Codex helped write the React and TypeScript prototype in small, scoped pieces. I read each output before accepting it. Short, narrow sessions kept the work from wandering and small enough to review.",
      note: "Human task: Scope each session, review all outputs, and accept or reject changes",
    },
    {
      stage: "Review and iteration",
      title: "Manual UX and UI critique",
      body: "Going through the screens by hand I found layout problems, mobile responsiveness faults, date selection bugs, an unclear stepper and things missing from the confirmation page. I put them in order and fixed them in focused rounds.",
      note: "Human task: Identify issues, triage priority, test on real screen sizes",
    },
    {
      stage: "Deployment and sharing",
      title: "GitHub and Vercel workflow",
      body: "I organised the build through GitHub branches and PRs, and Vercel gave me a live link I could send round. I checked that client-side routes still worked in the production build.",
      note: "Human task: Review each PR, merge to main, confirm Vercel preview and production",
    },
  ],

  technicalDescription:
    "The app is written in React and TypeScript and built with Vite. There is no backend: mock doctor and appointment data stands in for it through the whole booking journey. There are routes for Home, Find Doctors, Doctor Profile, Booking, Confirmation and Manage Appointment. Buttons, cards, forms, slot selectors, booking summaries, dialogs and the stepper or progress indicator are reusable components. CSS custom properties hold the spacing, colour and type tokens. The demo is live on Vercel, and anyone with the link can go through the flow.",

  technicalPoints: [
    "GitHub repository with feature branches and PR-style merge workflow",
    "React + TypeScript + Vite project with module-based file structure",
    "Feature-based component folders separating pages, layout, and UI",
    "Design-system CSS tokens for colour, spacing, and typography",
    "React Router v6 for SPA navigation with deep-linkable routes",
    "Mock doctor and appointment data with typed TypeScript interfaces",
    "Reusable card, form, stepper, selector, and summary components",
    "Build validation: tsc type-check and vite build must pass before merge",
    "Vercel deployment with SPA rewrite rule for client-side routing",
  ],

  testingFlow: "Home → Find Doctors → Doctor Profile → Book Appointment → Confirmation → Manage Appointment",

  testingChecklist: [
    "Could the user find the main booking action from the home page without searching?",
    "Could the user compare two doctors on the listing page by specialty and availability?",
    "Was slot availability shown before the user entered any personal details?",
    "Did the selected date and time carry correctly into the booking form?",
    "Did the appointment summary in the booking form match the selected slot?",
    "Did patient form validation trigger clearly on empty or invalid fields?",
    "Did the confirmation screen give a reference number and say what to do next?",
    "Was Manage Appointment reachable from the confirmation screen?",
    "Did the mobile layout remain fully usable at 390px without horizontal overflow?",
  ],

  assumptionsIntro:
    "No user research was run for this project and nothing below comes from interviews or analytics. These are three working assumptions about booking, drawn from common hospital-site patterns and my own review. Each one shaped a decision, and each should be tested with real patients.",

  iterations: [
    {
      num: "01",
      title: "Doctor listing clarity",
      issue: "Doctor cards carried a lot of slot chips that did nothing, so the list looked like a scheduling screen before the patient had chosen anyone.",
      fix: "I cut the cards down to specialty, next available time, location and trust signals, and removed scheduling from the list.",
      why: "A patient compares doctors before choosing a time. With scheduling mixed into the list, it was unclear where booking actually happened.",
    },
    {
      num: "02",
      title: "Slot selection flow",
      issue: "A slot picked on the doctor profile did not reach the booking page, so the patient had to enter their time again on the form.",
      fix: "The chosen doctor, date and time are now passed to Booking and shown as a summary at the top of the form.",
      why: "Asking twice invites a different answer the second time. Seeing the slot on the form tells the patient it was kept and leaves less to fill in.",
    },
    {
      num: "03",
      title: "Confirmation reassurance",
      issue: "The confirmation page was nearly empty. It had no booking reference, no record of what had been booked and no next step.",
      fix: "I added the reference number, the appointment details, a before-visit checklist, copy and download actions and add to calendar.",
      why: "The patient needs to know the booking worked and what to do now, and wants something to refer back to before closing the page.",
    },
    {
      num: "04",
      title: "Mobile responsiveness",
      issue: "On a phone the site looked like the desktop layout squeezed. Navigation, form fields and cards did not drop into one column.",
      fix: "I moved the header menu behind a hamburger button, added a compact progress indicator, stacked the cards and rebuilt the form as a single column.",
      why: "Many people use healthcare sites on their phones, so the phone layout needed designing in its own right.",
    },
    {
      num: "05",
      title: "Typography and spacing",
      issue: "Some elements were too big or too heavy and competed with the main button on the page.",
      fix: "I reworked the type scale, spacing, button sizes and the order of importance within cards across the prototype.",
      why: "When a secondary item is the biggest thing on screen, people look at it first and have to search for the action they came to take.",
    },
    {
      num: "06",
      title: "Date selector repair",
      issue: "On mobile the date and time picker was hard to use: the slots were too small to tap reliably and the layout broke at 390px.",
      fix: "I rebuilt the horizontal slot picker with bigger touch targets, a row that scrolls on mobile and clipping that behaves at narrow widths.",
      why: "Nobody can book without choosing a slot, so a missed tap here stops the whole flow.",
    },
    {
      num: "07",
      title: "Stepper and progress refinement",
      issue: "On small screens the stepper labels were long enough to wrap and misalign, and the progress indicator became harder to read than the form.",
      fix: "I shortened the labels to single words and used a compact dot-style indicator on mobile in place of the full labelled stepper.",
      why: "The stepper only says where you are. It should not take much of a phone screen away from the form.",
    },
  ] as Iteration[],

  responsiveQADescription:
    "I checked five widths by resizing the live build in Chrome DevTools device emulation, looking for horizontal overflow, a usable header, a slot picker that can be tapped, single-column forms and readable appointment summaries. This was a self-check at emulated widths. No physical-device test is recorded.",

  responsiveQA: [
    { breakpoint: "1440px", label: "Wide desktop", status: "DevTools check" },
    { breakpoint: "1024px", label: "Laptop", status: "DevTools check" },
    { breakpoint: "768px", label: "Tablet", status: "DevTools check" },
    { breakpoint: "430px", label: "Mobile L", status: "DevTools check" },
    { breakpoint: "390px", label: "iPhone 14 width", status: "DevTools check" },
  ],

  desktopScreenshots: [
    {
      src: "/images/projects/riverside/clean/desktop-home.jpg",
      caption: "Home",
      title: "Home",
      purpose: "Say what the service does, offer the way into booking straight away and give quick links to departments without a wall of hospital content.",
      uxNote: "Find a Doctor is the main button above the fold, with Manage Appointment and a search field next to it. The card on the right lists today's appointments.",
    },
    {
      src: "/images/projects/riverside/clean/desktop-find-doctors.jpg",
      caption: "Find Doctors",
      title: "Find Doctors",
      purpose: "Let patients compare doctors by specialty, availability, type of consultation and rating before opening a profile.",
      uxNote: "Each card puts specialty, next available time, in-person or video, and rating together for comparing. The full date and time picker is kept for the profile page.",
    },
    {
      src: "/images/projects/riverside/clean/desktop-doctor-profile.jpg",
      caption: "Doctor Profile",
      title: "Doctor Profile",
      purpose: "Tell the patient enough about one doctor to decide, and let them pick a time on the same page.",
      uxNote: "Credentials and patient ratings are on the left, the date and slot picker on the right. The chosen time is written out above the Book Appointment button.",
    },
    {
      src: "/images/projects/riverside/clean/desktop-booking.jpg",
      caption: "Book Appointment",
      title: "Book Appointment",
      purpose: "Take the patient's details to complete the booking, with the appointment summary beside the form so they can check it while typing.",
      uxNote: "A four-step indicator shows Details as the current step. The summary lists date, time, place and estimated fee, and a notice below says the slot is being held.",
    },
    {
      src: "/images/projects/riverside/clean/desktop-confirmation.jpg",
      caption: "Confirmation",
      title: "Booking Confirmation",
      purpose: "Show that the booking worked, with the appointment details, what to do before the visit and the next actions on one page.",
      uxNote: "Reference number, date, doctor, location, checklist, and options to add to calendar or manage the booking. The checklist and calendar options sit lower on the page: open the full screen to see them.",
    },
    {
      src: "/images/projects/riverside/clean/desktop-manage.jpg",
      caption: "Manage Appointment",
      title: "Manage Appointment",
      purpose: "Let a patient find an existing appointment, check it, reschedule it or cancel it. It is reached from the confirmation page or the main navigation.",
      uxNote: "Reschedule is a solid button and cancel an outlined red one. Cancelling asks the patient to confirm first, so one stray click cannot lose the booking.",
    },
  ],

  mobileScreenshots: [
    {
      src: "/images/projects/riverside/clean/mobile-home.jpg",
      caption: "Home",
      title: "Home",
      uxNote: "The menu moves behind a hamburger button. Departments sit in a two-column grid, and search and Find a Doctor stay near the top of the screen.",
    },
    {
      src: "/images/projects/riverside/clean/mobile-find-doctors.jpg",
      caption: "Find Doctors",
      title: "Find Doctors",
      uxNote: "One column of tappable cards showing specialty, next available time and rating without opening the profile. Filters are in a sticky row of chips.",
    },
    {
      src: "/images/projects/riverside/clean/mobile-doctor-profile.jpg",
      caption: "Doctor Profile",
      title: "Doctor Profile",
      uxNote: "Dates are in a row that swipes sideways, with morning and afternoon times below. The Book button is fixed to the bottom, within reach of a thumb.",
    },
    {
      src: "/images/projects/riverside/clean/mobile-booking.jpg",
      caption: "Book Appointment",
      title: "Book Appointment",
      uxNote: "A compact card above the form shows the appointment. Fields are laid out for a narrow screen, with a minimum tap height of 44px.",
    },
    {
      src: "/images/projects/riverside/clean/mobile-confirmation.jpg",
      caption: "Confirmation",
      title: "Booking Confirmation",
      uxNote: "The reference number is large and near the top, and the main action is a full-width 48px button. The before-visit checklist follows the appointment details.",
    },
    {
      src: "/images/projects/riverside/clean/mobile-manage.jpg",
      caption: "Manage",
      title: "Manage Appointment",
      uxNote: "The lookup form comes first and the booking appears under it. Cancelling asks for confirmation, with Keep appointment as the other choice.",
    },
  ],

  wireframeImages: [
    { src: "/images/projects/riverside/wireframes/wireframe-home.jpg", label: "Home: layout exploration" },
    { src: "/images/projects/riverside/wireframes/wireframe-find-doctors.jpg", label: "Find Doctors: comparison layout" },
    { src: "/images/projects/riverside/wireframes/wireframe-booking-flow.jpg", label: "Booking flow: page structure" },
  ],

  iaImage: "/images/projects/riverside/wireframes/ia-map.jpg",
  flowImage: "/images/projects/riverside/wireframes/flow-map.jpg",

  accessibilityChecklist: [
    "Visible form labels on all inputs, no placeholder-only labelling",
    "Inline validation messages triggered on blur and on submit",
    "Keyboard-navigable focus states on all interactive elements",
    "Selected and disabled states clearly distinguished on slot picker",
    "Confirmation dialog shown before appointment cancellation action",
    "Large tap targets on mobile, minimum 44x44px touch areas",
    "Readable mobile typography, minimum 14px body text size",
  ],
  accessibilityNote:
    "These are build intentions and my own checks. No screen-reader test or formal accessibility audit is recorded for this prototype.",

  techStack: [
    { label: "Frontend", value: "React 18, TypeScript 5, Vite 5" },
    { label: "UI library", value: "MUI components, custom CSS, design tokens" },
    { label: "Data", value: "Mock doctor and appointment data, no backend" },
    { label: "Routing", value: "React Router v6, multi-page SPA with deep links" },
    { label: "Version control", value: "GitHub, feature branches and PR workflow" },
    { label: "Deployment", value: "Vercel, live portfolio demo, SPA routing configured" },
  ],

  limitations: [
    "Mock data only, no real hospital scheduling backend or live API",
    "No authentication or real patient account management",
    "No payment processing or insurance verification",
    "No real email or SMS confirmation delivery",
    "No doctor dashboards, admin panels, or scheduling management tools",
    "No real-time slot availability from an external scheduling system",
  ],

  nextSteps: [
    "Connect to a real scheduling API for live doctor slot availability",
    "Add user authentication and patient account management",
    "Implement email and SMS appointment confirmation on booking",
    "Build a hospital admin workflow for managing and rescheduling bookings",
    "Add analytics and event tracking to measure booking flow drop-offs",
    "Conduct real usability testing with actual patients and healthcare users",
  ],

  finalValidation: [
    "Home page gives one clear way into booking",
    "Find Doctors lets me compare across specialties and availability",
    "Doctor Profile allows a slot to be picked before any commitment",
    "Selected date and time carry through to the Booking page without re-entry",
    "Booking summary always matches the selected appointment",
    "Patient form validates each field and shows an error message",
    "Confirmation gives a reference number, summary and next steps",
    "Manage Appointment is reachable from the confirmation screen",
    "Core pages load correctly after Vercel deployment",
    "The live prototype link opens and can be shared",
  ],

  reflection:
    "What I learned most here is that making the screens look better did not fix them. Several versions looked good and still left it unclear what each screen was for and how to book. Two things made the biggest difference. One was writing down what each screen had to do and cutting whatever did not serve that. The other was going through the whole journey in the running build at real viewport sizes, because design tools had not shown me the broken date selector, the overlong stepper labels or the squeezed navigation. I found those when I resized the live build (in DevTools emulation, and no physical-device test is recorded). AI tools sped up the research, layout exploration and build. The product decisions, critique rounds and QA were my job.",
};
