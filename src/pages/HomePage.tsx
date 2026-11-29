import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import MotorHero from '../components/motor/MotorHero';
import StartingGrid from '../components/motor/StartingGrid';
import ShiftLights from '../components/motor/ShiftLights';
import AboutBento from '../components/studio/AboutBento';
import ContactComposer from '../components/studio/ContactComposer';
import '../styles/bands.css';
import '../styles/motor.css';

/** Home, in the order a hiring manager needs it: who, the work, the person, one way to get in touch. */
export default function HomePage() {
  return (
    <>
      <Header />
      <ShiftLights />
      <main className="home">
        <MotorHero />
        <StartingGrid />
        <div className="band band--clay band--wipe">
          <AboutBento />
        </div>
        <div className="finish" aria-hidden="true" />
        <ContactComposer />
      </main>
      <Footer />
    </>
  );
}
