import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCalm } from '../../lib/calm';
import { IDLE, MAX, REDLINE, onRev, throttle } from './rev';

const LINES = ['I make complicated', 'software feel obvious.'];
const START = -135; // needle angle at 0 rpm
const SWEEP = 270;
const angle = (rpm: number) => START + (rpm / MAX) * SWEEP;

/** Tick marks and numbers of the rev counter, drawn once. */
function Dial() {
  const marks = [];
  for (let i = 0; i <= MAX * 4; i++) {
    const v = i / 4, a = (angle(v) * Math.PI) / 180, major = i % 4 === 0, red = v >= REDLINE;
    const r1 = major ? 78 : 86;
    marks.push(<line key={i} x1={100 + Math.sin(a) * r1} y1={100 - Math.cos(a) * r1} x2={100 + Math.sin(a) * 94} y2={100 - Math.cos(a) * 94} className={red ? 'tach__red' : major ? 'tach__major' : 'tach__minor'} />);
    if (major) marks.push(<text key={'n' + i} x={100 + Math.sin(a) * 64} y={106 - Math.cos(a) * 64} className={red ? 'tach__num tach__num--red' : 'tach__num'}>{v}</text>);
  }
  const r0 = (angle(REDLINE) * Math.PI) / 180, r9 = (angle(MAX) * Math.PI) / 180;
  return (
    <>
      <path d={`M ${100 + Math.sin(r0) * 94} ${100 - Math.cos(r0) * 94} A 94 94 0 0 1 ${100 + Math.sin(r9) * 94} ${100 - Math.cos(r9) * 94}`} className="tach__band" />
      {marks}
    </>
  );
}

/**
 * The first screen. Five start lights come on and go out once, then the headline launches. On the right, a rev
 * counter: move the pointer or scroll and the engine revs, change gear at the redline, and the road under the hero
 * moves with it. All of it is decoration: the h1 is real text from the first paint, the counter is aria-hidden,
 * and under reduced motion the lights stay off and nothing moves.
 */
export default function MotorHero() {
  const calm = useCalm();
  const [lit, setLit] = useState(calm ? -1 : 0); // 0..5 lights on, -1 = lights out
  const needle = useRef<SVGGElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  const gearEl = useRef<HTMLSpanElement>(null);
  const road = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLElement>(null);

  // start lights: one every 110ms, then all out
  useEffect(() => {
    if (calm) { setLit(-1); return; }
    const ids = [1, 2, 3, 4, 5].map(n => window.setTimeout(() => setLit(n), n * 110));
    ids.push(window.setTimeout(() => { setLit(-1); throttle(5); }, 5 * 110 + 260));
    return () => ids.forEach(window.clearTimeout);
  }, [calm]);

  // the engine drives the needle, the readout and the road
  useEffect(() => {
    let road0 = 0;
    return onRev((rpm, gear) => {
      if (needle.current) needle.current.style.transform = `rotate(${angle(rpm)}deg)`;
      if (readout.current) readout.current.textContent = (rpm * 1000).toFixed(0).padStart(4, '0');
      if (gearEl.current) gearEl.current.textContent = String(gear);
      if (hero.current) hero.current.dataset.redline = rpm > REDLINE ? 'true' : 'false';
      road0 += (rpm - IDLE) * gear * 1.6;
      if (road.current) road.current.style.backgroundPositionY = `${road0}px`;
    });
  }, []);

  // throttle: pointer speed (fine pointers) and scroll speed (everyone), only while the hero is on screen
  useEffect(() => {
    if (calm || !hero.current) return;
    let seen = true, lastY = window.scrollY, lx = 0, ly = 0;
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; });
    io.observe(hero.current);
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const move = (e: PointerEvent) => {
      const d = Math.hypot(e.clientX - lx, e.clientY - ly);
      lx = e.clientX; ly = e.clientY;
      if (seen && d < 1200) throttle(Math.min(0.5, d / 260));
    };
    const scroll = () => {
      const d = Math.abs(window.scrollY - lastY);
      lastY = window.scrollY;
      if (seen) throttle(Math.min(0.8, d / 120));
    };
    if (fine) window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('scroll', scroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener('pointermove', move); window.removeEventListener('scroll', scroll); };
  }, [calm]);

  const goWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById('work');
    if (!el) return;
    e.preventDefault();
    history.replaceState(null, '', '#work');
    el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <section ref={hero} className="mh" id="top" aria-label="Introduction" data-hero data-go={lit === -1 ? 'true' : 'false'}>
      <div className="mh__lights" aria-hidden="true">
        {[1, 2, 3, 4, 5].map(n => <span key={n} className={lit >= n ? 'is-on' : undefined}><i /><i /></span>)}
      </div>

      <div className="mh__in">
        <div className="mh__copy">
          <p className="mh__who">Vijaya Chandra Jonnadula</p>
          <h1 className="mh__h1">
            {LINES.map((l, i) => <span key={l} className="mh__line" style={{ '--i': i } as React.CSSProperties}>{l}</span>)}
          </h1>
          <p className="mh__sub">Senior UX designer in Hyderabad. I trained as an electronics engineer, and I build working prototypes of what I design.</p>
          <div className="mh__act">
            <a className="mh__go" href="#work" onClick={goWork}>See the work</a>
            <Link className="mh__ask" to="/ask">Ask me anything <span aria-hidden="true">→</span></Link>
          </div>
        </div>

        <div className="tach" aria-hidden="true">
          <svg viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="99" className="tach__face" />
            <Dial />
            <text x="100" y="142" className="tach__unit">x1000 r/min</text>
            <g ref={needle} className="tach__needle"><path d="M97.5 104 L100 18 L102.5 104 Z" /></g>
            <circle cx="100" cy="100" r="11" className="tach__hub" />
          </svg>
          <div className="tach__digits"><span ref={readout}>0900</span><span className="tach__gear">gear <b ref={gearEl}>1</b></span></div>
          <p className="tach__hint">{calm ? 'Idling' : 'Move or scroll to rev it'}</p>
        </div>
      </div>

      <div className="mh__road" aria-hidden="true"><div ref={road} className="mh__lane" /></div>
    </section>
  );
}
