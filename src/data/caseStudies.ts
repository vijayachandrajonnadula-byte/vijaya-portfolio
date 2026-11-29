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
  subtitle: "Booking a hospital appointment: find a doctor, pick a time, confirm. A working React prototype on mock data.",
  tags: ["UX/UI Design", "Healthcare", "React Prototype", "Design System", "Testing & Iteration", "AI-assisted Workflow", "Responsive QA"],
  prototypeUrl: "https://hospital-booking-portfolio.vercel.app/",

  snapshot: {
    role: "UX/UI design and React build",
    timeline: "14-day portfolio sprint",
    platform: "Responsive web app",
    tools: "Figma, Claude Design, React, TypeScript, MUI, GitHub, Vercel",
    focus: "Healthcare booking flow, doctor discovery, slot selection, and confirmation clarity",
  },


  overview: "Someone who opens a hospital website to book an appointment has to get past departments, visitor information and patient portals first. I designed and built a short path instead: find a doctor, choose a time, enter details, get a confirmation, and change or cancel it later.",

  problem: "Two things made booking feel risky. It was not clear which link led to booking, and the form often came before you knew whether a suitable time existed.",



  userJourneySteps: ["Home", "Find Doctors", "Doctor Profile", "Select Slot", "Book Appointment", "Confirmation", "Manage Appointment"],
  userJourneyDescription: "Each screen has one job. The doctor, date and time you choose carry forward, so you never enter them twice.",

  uxDecisions: [
    { title: "The doctor list is for comparing", body: "My first version filled every card with time slots, which turned a list of doctors into a scheduling screen. Cards now show specialty, location, rating and the next free slot. Picking a time happens on the doctor’s page." },
    { title: "Times come before the form", body: "You see dates and times on the doctor’s page before typing anything about yourself." },
    { title: "The chosen slot stays in view", body: "The booking form shows the doctor, date and time at the top while you fill it in." },
    { title: "Confirmation says what happens next", body: "A reference number, the appointment summary, what to bring, add to calendar, and a link to change or cancel. Cancelling asks you to confirm." },
  ],

  designSystemDescription: "Colour, type and spacing tokens, then shared components for buttons, form fields, the stepper, doctor cards and the appointment summary.",


  iaDescription: "General hospital content (find doctors, departments) is kept apart from the booking path, so nothing pulls you out of it halfway.",

  wireframesDescription: "Wireframes settled what each screen was responsible for before any visual design.",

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





  iterations: [
    { num: "01", title: "Doctor list", issue: "Cards were crowded with time slots you could not act on.", fix: "Removed them and showed one “next available” line.", why: "Comparing doctors and picking a time are separate steps." },
    { num: "02", title: "Chosen time was lost", issue: "The slot picked on the doctor’s page did not reach the booking form.", fix: "Doctor, date and time now carry through and show at the top of the form.", why: "People should not have to choose twice." },
    { num: "03", title: "Empty confirmation", issue: "No reference, no summary and no next step.", fix: "Added all three, plus copy, download and calendar actions.", why: "The page has to prove the booking worked." },
    { num: "04", title: "Date picker on phones", issue: "Slots were too small to tap and the layout broke at 390px.", fix: "Larger slots in a row that scrolls sideways.", why: "Nobody can book if they cannot pick a time." },
    { num: "05", title: "Stepper on phones", issue: "Long step labels wrapped and misaligned.", fix: "Shorter labels and a compact dot indicator.", why: "The form matters more than the progress bar." },
  ] as Iteration[],

  responsiveQADescription: "I resized the live build in Chrome DevTools at five widths. I did not test on physical devices.",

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
      purpose: "Where booking starts.",
      uxNote: "One main action, plus today’s appointments as a sign the service is live.",
    },
    {
      src: "/images/projects/riverside/clean/desktop-find-doctors.jpg",
      caption: "Find Doctors",
      title: "Find Doctors",
      purpose: "Compare doctors.",
      uxNote: "Specialty, next free slot, location and rating together.",
    },
    {
      src: "/images/projects/riverside/clean/desktop-doctor-profile.jpg",
      caption: "Doctor Profile",
      title: "Doctor Profile",
      purpose: "Check the doctor and pick a time.",
      uxNote: "The time picker sits directly under the doctor’s summary.",
    },
    {
      src: "/images/projects/riverside/clean/desktop-booking.jpg",
      caption: "Book Appointment",
      title: "Book Appointment",
      purpose: "Enter your details.",
      uxNote: "The appointment summary and a progress indicator stay visible.",
    },
    {
      src: "/images/projects/riverside/clean/desktop-confirmation.jpg",
      caption: "Confirmation",
      title: "Booking Confirmation",
      purpose: "See that it worked.",
      uxNote: "The checklist and calendar options are lower down; open the full screen to see them.",
    },
    {
      src: "/images/projects/riverside/clean/desktop-manage.jpg",
      caption: "Manage Appointment",
      title: "Manage Appointment",
      purpose: "Look up, reschedule or cancel.",
      uxNote: "Reschedule and cancel are kept apart, and cancel asks you to confirm.",
    },
  ],

  mobileScreenshots: [
    {
      src: "/images/projects/riverside/clean/mobile-home.jpg",
      caption: "Home",
      title: "Home",
      uxNote: "The menu collapses and the main button stays at the top.",
    },
    {
      src: "/images/projects/riverside/clean/mobile-find-doctors.jpg",
      caption: "Find Doctors",
      title: "Find Doctors",
      uxNote: "One column. Filters are a row of chips.",
    },
    {
      src: "/images/projects/riverside/clean/mobile-doctor-profile.jpg",
      caption: "Doctor Profile",
      title: "Doctor Profile",
      uxNote: "The Book button stays at the bottom, within thumb reach.",
    },
    {
      src: "/images/projects/riverside/clean/mobile-booking.jpg",
      caption: "Book Appointment",
      title: "Book Appointment",
      uxNote: "The summary sits above full-width fields.",
    },
    {
      src: "/images/projects/riverside/clean/mobile-confirmation.jpg",
      caption: "Confirmation",
      title: "Booking Confirmation",
      uxNote: "Full-width actions and a large reference number.",
    },
    {
      src: "/images/projects/riverside/clean/mobile-manage.jpg",
      caption: "Manage",
      title: "Manage Appointment",
      uxNote: "Reschedule and cancel stay apart.",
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
  accessibilityNote: "My own checks. No screen reader test or formal audit has been done.",

  techStack: [
    { label: "Frontend", value: "React 18, TypeScript 5, Vite 5" },
    { label: "UI library", value: "MUI components, custom CSS, design tokens" },
    { label: "Data", value: "Mock doctor and appointment data, no backend" },
    { label: "Routing", value: "React Router v6, multi-page SPA with deep links" },
    { label: "Version control", value: "GitHub, feature branches and PR workflow" },
    { label: "Deployment", value: "Vercel, live portfolio demo, SPA routing configured" },
  ],

  limitations: [
    "Mock data: no scheduling system, accounts, payments or email and SMS confirmations",
    "Not tested with patients; what I assumed about them is my own judgement, not research",
    "No staff or admin screens",
  ],

  reflection: "Several versions looked better and still did not work, because screens were doing two jobs. The fixes that mattered came from deciding what each screen was for, and from using the running build at real widths: the broken date picker never showed up in the design files. Next I would put it in front of patients.",
};
