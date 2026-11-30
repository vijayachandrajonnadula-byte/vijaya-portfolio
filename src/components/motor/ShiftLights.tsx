import { useEffect, useState } from 'react';

const N = 15;

/**
 * Page progress as a racing wheel's shift lights: green, then red, then blue as you near the end of the page.
 * At the end they all flash once. It is state, not animation, so it stays under reduced motion. Decorative.
 */
export default function ShiftLights() {
  const [on, setOn] = useState(0);
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      setOn(max > 0 ? Math.round((scrollY / max) * N) : 0);
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    return () => { removeEventListener('scroll', ask); removeEventListener('resize', ask); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className="shift" aria-hidden="true" data-full={on >= N ? 'true' : 'false'}>
      {Array.from({ length: N }, (_, i) => <i key={i} className={`shift__${i < 5 ? 'g' : i < 10 ? 'r' : 'b'}${i < on ? ' is-on' : ''}`} />)}
    </div>
  );
}
