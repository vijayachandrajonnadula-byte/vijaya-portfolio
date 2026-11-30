import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import HomeHero from '../components/studio/HomeHero';
import WorkBento from '../components/studio/WorkBento';
import AboutBento from '../components/studio/AboutBento';
import ContactComposer from '../components/studio/ContactComposer';
import '../styles/bands.css';

/** Home, in the order a hiring manager needs it: who, the work, the person, one way to get in touch. */
export default function HomePage() {
  return (
    <>
      <Header />
      <main className="home">
        <HomeHero />
        <WorkBento />
        <div className="band band--clay band--wipe">
          <AboutBento />
        </div>
        <ContactComposer />
      </main>
      <Footer />
    </>
  );
}
