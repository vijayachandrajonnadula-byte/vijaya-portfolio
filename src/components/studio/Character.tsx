import { useEffect, useId, useRef } from 'react';
import '../../styles/electro.css';
import { useCalm } from '../../lib/calm';

/**
 * Clay: the site's small robot, drawn flat in SVG: a screen for a face, one antenna. Poses move the arms; the eyes
 * follow the pointer on devices that have one; it blinks and breathes only while it is on screen and the user has
 * not asked for reduced motion (see site.css). Two tones with a dark outline, so it reads on white and on navy.
 */
export type Pose = 'rest' | 'wave' | 'point' | 'hold' | 'think';
export type Prop = 'none' | 'blocks' | 'dial' | 'spark' | 'calendar';

const INK = '#14233f';
const SHELL = '#dbe4f7';
const GLOW = '#b4ccff';

const ARMS: Record<Pose, { l: number; r: number }> = {
  rest: { l: 9, r: -9 },
  wave: { l: 9, r: -158 },
  point: { l: 9, r: -104 },
  hold: { l: -46, r: 46 },
  think: { l: 9, r: -142 },
};

function PropArt({ prop }: { prop: Prop }) {
  switch (prop) {
    case 'blocks':
      return (
        <g>
          <rect x="78" y="150" width="44" height="12" rx="4" fill="#eef2fb" stroke="#b9c3da" />
          <rect x="82" y="140" width="40" height="12" rx="4" fill="#fff" stroke="#b9c3da" />
          <rect x="80" y="130" width="42" height="12" rx="4" fill="#1e3a6e" />
        </g>
      );
    case 'dial':
      return (
        <g>
          <circle cx="100" cy="148" r="22" fill="#fff" stroke="#b9c3da" strokeWidth="2" />
          <path d="M100 148 112 136" stroke="#1e3a6e" strokeWidth="3" strokeLinecap="round" />
          <circle cx="100" cy="148" r="3.5" fill="#1e3a6e" />
          <path d="M84 156a18 18 0 0 1 32 0" stroke="#4f6db8" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'spark':
      return (
        <g>
          <rect x="80" y="130" width="40" height="40" rx="10" fill="#fff" stroke="#b9c3da" strokeWidth="2" />
          <path d="M100 138v24M88 150h24M92 142l16 16M108 142 92 158" stroke="#1e3a6e" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );
    case 'calendar':
      return (
        <g>
          <rect x="76" y="130" width="48" height="42" rx="8" fill="#fff" stroke="#b9c3da" strokeWidth="2" />
          <path d="M76 142h48v-4a8 8 0 0 0-8-8H84a8 8 0 0 0-8 8Z" fill="#1e3a6e" />
          {[0, 1, 2].map(r => [0, 1, 2, 3].map(c => <circle key={`${r}${c}`} cx={86 + c * 9} cy={150 + r * 7.5} r="2" fill={r === 1 && c === 2 ? '#4f6db8' : '#b9c3da'} />))}
        </g>
      );
    default:
      return null;
  }
}

export default function Character({
  pose = 'rest', prop = 'none', size = 160, track = false, peek = false, className = '', label, power = 'on', boot = false,
}: { pose?: Pose; prop?: Prop; size?: number; track?: boolean; peek?: boolean; className?: string; label?: string;
  /** The eye LEDs: faint halo (on), brighter (bright), or dark (off). */
  power?: 'on' | 'bright' | 'off';
  /** Play the one-time power-on flicker when it mounts. Reduced motion: it is simply on. */
  boot?: boolean }) {
  const id = useId().replace(/:/g, '');
  const root = useRef<HTMLDivElement>(null);
  const pupils = useRef<SVGGElement>(null);
  const arms = ARMS[pose];
  const showProp = pose === 'hold' && prop !== 'none';
  const calm = useCalm(); // Calm mode: no eye-follow; blink and breathe are stopped in CSS (html[data-calm='on'])

  // eyes follow the pointer (fine pointers only), written straight to the DOM so nothing re-renders
  useEffect(() => {
    if (!track || calm) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const el = root.current; if (!el || !pupils.current) return;
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * 0.32);
        const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 260) * 3.4;
        pupils.current.style.transform = `translate(${(dx / d) * k}px, ${(dy / d) * k}px)`;
      });
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => { window.removeEventListener('pointermove', move); if (raf) cancelAnimationFrame(raf); if (pupils.current) pupils.current.style.transform = ''; };
  }, [track, calm]);

  // breathing and blinking only while visible
  useEffect(() => {
    const el = root.current; if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => el.setAttribute('data-paused', String(!e!.isIntersecting)));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const arm = (x: number, deg: number, side: 'l' | 'r') => (
    <g transform={`translate(${x} 142)`}>
      <g className={`clay__arm clay__arm--${side}${pose === 'wave' && side === 'r' ? ' is-waving' : ''}`} style={{ transform: `rotate(${deg}deg)` }}>
        <rect x="-8" y="-6" width="16" height="52" rx="8" fill={SHELL} stroke={INK} strokeWidth="3.5" />
        <circle cx="0" cy="50" r="9.5" fill={INK} />
      </g>
    </g>
  );

  return (
    <div ref={root} data-power={power} className={`clay${peek ? ' clay--peek' : ''}${boot ? ' clay--boot' : ''} ${className}`.trim()} style={{ width: size }} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <svg viewBox="0 0 200 260" width="100%" focusable="false">
        <defs>
          <radialGradient id={`${id}h`}>
            <stop offset="0.25" stopColor={GLOW} stopOpacity="0.55" />
            <stop offset="1" stopColor={GLOW} stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="100" cy="246" rx="46" ry="6" fill="rgba(10,16,30,0.18)" />
        <rect x="76" y="192" width="18" height="50" rx="9" fill={INK} />
        <rect x="106" y="192" width="18" height="50" rx="9" fill={INK} />
        {arm(66, arms.l, 'l')}
        <g className="clay__body">
          <g className="clay__ant" aria-hidden="true">
            <path d="M100 42V26" stroke={INK} strokeWidth="4" strokeLinecap="round" />
            <circle cx="100" cy="22" r="7" fill={GLOW} stroke={INK} strokeWidth="3.5" />
          </g>
          <rect x="68" y="130" width="64" height="70" rx="18" fill={SHELL} stroke={INK} strokeWidth="3.5" />
          <rect x="86" y="178" width="28" height="7" rx="3.5" fill={INK} />
          <rect x="46" y="42" width="108" height="88" rx="30" fill={SHELL} stroke={INK} strokeWidth="3.5" />
          <rect x="58" y="55" width="84" height="60" rx="19" fill={INK} />
          <g ref={pupils} className="clay__look">
            <g className="clay__eye"><circle className="clay__halo" cx="84" cy="84" r="15" fill={`url(#${id}h)`} /><rect x="79" y="75" width="10" height="18" rx="5" fill={GLOW} /></g>
            <g className="clay__eye"><circle className="clay__halo" cx="116" cy="84" r="15" fill={`url(#${id}h)`} /><rect x="111" y="75" width="10" height="18" rx="5" fill={GLOW} /></g>
          </g>
        </g>
        {arm(134, arms.r, 'r')}
        <g className="clay__prop" style={{ opacity: showProp ? 1 : 0 }}><PropArt prop={prop} /></g>
      </svg>
    </div>
  );
}
