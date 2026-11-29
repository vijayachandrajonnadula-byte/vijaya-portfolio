import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import NextProject from '../components/case-study/NextProject';
import CaseStudyHero from '../components/case-study/CaseStudyHero';
import SnapshotGrid from '../components/case-study/SnapshotGrid';
import CaseStudyNav from '../components/case-study/CaseStudyNav';
import IterationLog from '../components/case-study/IterationLog';
import ResponsiveQA from '../components/case-study/ResponsiveQA';
import Button from '../components/ui/Button';
import Img from '../components/case-study/Img';
import { Fold, Checklist, Shot, MobileGallery, Diagram, DsCard, sentence } from '../components/audit/AuditBlocks';
import { imgSize } from '../data/imageSizes';
import { riversideCaseStudy as cs } from '../data/caseStudies';
import '../styles/audit-riverside.css';

const navItems = [
  { id: 'overview', label: 'Overview' },
  { id: 'flow', label: 'Flow and wireframes' },
  { id: 'decisions', label: 'Decisions' },
  { id: 'screens', label: 'Screens' },
  { id: 'iterations', label: 'What I changed' },
  { id: 'limits', label: 'Limits' },
];

const URL = 'hospital-booking-portfolio.vercel.app';

export default function CaseStudyPage() {
  const dsAlt = (label: string) => `Design system sheet: ${label}`;
  return (
    <>
      <Header />
      <main className="case-study-page af-page af-riverside">
        <CaseStudyHero
          title={cs.title}
          subtitle={cs.subtitle}
          tags={cs.tags}
          prototypeUrl={cs.prototypeUrl}
          heroImage="/images/projects/riverside/clean/desktop-home.jpg"
          heroImageAlt="Riverside General homepage: a booking headline, a search bar, and a card of today's appointments"
          prototypeUrlLabel={URL}
          statusLabel="Working prototype"
          myPart="UX/UI design and the React build. AI tools helped; the decisions were mine."
          outcome="A live prototype that works end to end on mock data. Not tested with patients."
        />

        <div className="cs-layout">
          <CaseStudyNav items={navItems} />
          <div className="cs-content">

            <section className="cs-section" id="overview">
              <h2 className="cs-section__title">Overview</h2>
              <p className="cs-section__body">{cs.overview}</p>
              <p className="cs-section__body">{cs.problem}</p>
              <SnapshotGrid snapshot={cs.snapshot} />
            </section>

            <section className="cs-section" id="flow">
              <h2 className="cs-section__title">Flow and wireframes</h2>

              <h3 className="cs-section__subtitle">User flow</h3>
              <p className="cs-section__body">{cs.userJourneyDescription}</p>
              {cs.flowImage && (
                <Diagram
                  src={cs.flowImage}
                  alt="Flow diagram of the booking journey from Home through Find Doctors, Doctor Profile, slot selection and booking to Confirmation and Manage Appointment"
                  caption="Click the diagram to enlarge it. The same flow as text:"
                  steps={cs.userJourneySteps}
                />
              )}

              <h3 className="cs-section__subtitle">Information architecture</h3>
              <p className="cs-section__body">{cs.iaDescription}</p>
              {cs.iaImage && (
                <Diagram
                  src={cs.iaImage}
                  alt="Information architecture map separating general hospital navigation from the focused appointment booking flow"
                  caption="Click the map to enlarge it. In text, two groups:"
                  steps={[
                    'Browse: Find Doctors and Departments (general hospital content)',
                    'Book: Doctor Profile, then Book, then Confirm, then Manage (one linear path, kept separate from browsing)',
                  ]}
                />
              )}

              <h3 className="cs-section__subtitle">Wireframes</h3>
              <p className="cs-section__body">{cs.wireframesDescription}</p>
              <div className="af-wf-grid">
                {cs.wireframeImages.map(img => (
                  <figure key={img.label} className="af-wf">
                    <div className="af-wf__frame">
                      <Img src={img.src} {...imgSize(img.src)} alt={`Low-fidelity wireframe. ${img.label}`} zoom />
                    </div>
                    <figcaption>{img.label}. Click to enlarge.</figcaption>
                  </figure>
                ))}
              </div>
            </section>

            <section className="cs-section" id="decisions">
              <h2 className="cs-section__title">Decisions</h2>
              <div className="cs-cards-grid cs-cards-grid--decisions">
                {cs.uxDecisions.map((d, i) => (
                  <div key={d.title} className="cs-card">
                    <div className="cs-card__number">{String(i + 1).padStart(2, '0')}</div>
                    <div className="cs-card__title">{d.title}</div>
                    <p className="cs-card__body">{d.body}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="cs-section" id="design-system">
              <h2 className="cs-section__title">Design system</h2>
              <p className="cs-section__body">{cs.designSystemDescription}</p>
              <div className="af-ds-grid">
                {cs.designSystemImages.slice(0, 3).map(img => (
                  <DsCard key={img.label} src={img.src} label={img.label} alt={dsAlt(img.label)} />
                ))}
              </div>
              <Fold title="More design system sheets" count={`${cs.designSystemImages.length - 3} sheets`}>
                <div className="af-ds-grid">
                  {cs.designSystemImages.slice(3).map(img => (
                    <DsCard key={img.label} src={img.src} label={img.label} alt={dsAlt(img.label)} />
                  ))}
                </div>
              </Fold>
            </section>

            <section className="cs-section" id="screens">
              <h2 className="cs-section__title">Screens</h2>
              <p className="cs-section__body">From the running prototype. Click any screen to see it in full.</p>
              {cs.desktopScreenshots.map((s, i) => (
                <div key={s.title} className="renewly-screen-entry">
                  <div className="renewly-screen-entry__header">
                    <div className="renewly-screen-entry__meta">
                      <span className="renewly-screen-entry__counter">{String(i + 1).padStart(2, '0')} / {String(cs.desktopScreenshots.length).padStart(2, '0')}</span>
                    </div>
                    <h3 className="renewly-screen-entry__title">{s.title}</h3>
                    <p className="renewly-screen-entry__purpose">{s.purpose}</p>
                    <div className="renewly-screen-entry__note">{s.uxNote}</div>
                  </div>
                  <Shot src={s.src} alt={`${s.title} screen, desktop. ${sentence(s.purpose)}`} url={URL} cap={760} />
                </div>
              ))}
            </section>

            <section className="cs-section" id="mobile-screens">
              <h2 className="cs-section__title">On a phone</h2>
              <MobileGallery
                label="Riverside General mobile screens"
                cols={3}
                items={cs.mobileScreenshots.map(s => ({
                  src: s.src, title: s.title, note: s.uxNote,
                  alt: `${s.title} screen on a phone. ${sentence(s.uxNote)}`,
                }))}
              />
            </section>

            <section className="cs-section" id="iterations">
              <h2 className="cs-section__title">What I changed</h2>
              <p className="cs-section__body">I found these by using the prototype myself. No patients were involved.</p>
              <IterationLog iterations={cs.iterations} />
            </section>

            <section className="cs-section" id="limits">
              <h2 className="cs-section__title">Limits</h2>
              <Checklist items={cs.limitations} mark="dot" />
              <p className="cs-section__body">AI tools (ChatGPT, Claude, Roo Code, Cline and Codex) helped with research prompts, layout options and code. I made the decisions and reviewed their output.</p>
              <Fold title="Responsive checks" count={`${cs.responsiveQA.length} widths`}>
                <p className="cs-section__body">{cs.responsiveQADescription}</p>
                <ResponsiveQA items={cs.responsiveQA} />
              </Fold>
              <Fold title="Accessibility" count={`${cs.accessibilityChecklist.length} notes`}>
                <p className="cs-section__body">{cs.accessibilityNote}</p>
                <Checklist items={cs.accessibilityChecklist} mark="dot" />
              </Fold>
              <Fold title="Technical stack" count={`${cs.techStack.length} items`}>
                <div className="tech-stack-grid">
                  {cs.techStack.map(t => (
                    <div key={t.label} className="tech-stack-card">
                      <div className="tech-stack-card__label">{t.label}</div>
                      <div className="tech-stack-card__value">{t.value}</div>
                    </div>
                  ))}
                </div>
              </Fold>
              <h3 className="cs-section__subtitle">Looking back</h3>
              <p className="cs-section__body">{cs.reflection}</p>
            </section>

          </div>
        </div>

        <section className="cs-cta">
          <div className="container">
            <h2 className="cs-cta__title">Try the prototype</h2>
            <div className="cs-cta__actions">
              <Button href={cs.prototypeUrl} variant="dark" external size="lg">
                View live prototype &#x2197;
              </Button>
            </div>
          </div>
        </section>
      </main>
      <NextProject />
      <Footer />
    </>
  );
}
