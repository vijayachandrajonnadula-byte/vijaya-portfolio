/**
 * One shared engine for the motor theme. Moving the pointer or scrolling "presses the throttle"; the revs fall back to
 * idle on their own. The hero tachometer, the road and the shift lights all read it. The loop runs only while the revs
 * are above idle, so nothing animates while the visitor is still. Under reduced motion nothing calls `throttle`.
 */
export const IDLE = 0.9; // x1000 rpm
export const REDLINE = 7.5;
export const MAX = 9;

type Listener = (rpm: number, gear: number) => void;

let rpm = IDLE;
let target = IDLE;
let gear = 1;
let raf = 0;
const listeners = new Set<Listener>();

function tick() {
  // the engine reaches for the target quickly and falls back slowly
  rpm += (target - rpm) * (target > rpm ? 0.18 : 0.06);
  target += (IDLE - target) * 0.05;
  if (rpm > REDLINE + 0.6 && gear < 6) { gear += 1; rpm = 4.2; target = Math.min(target, 6); }
  if (rpm < 2.2 && gear > 1) gear -= 1;
  listeners.forEach(l => l(rpm, gear));
  if (Math.abs(rpm - IDLE) > 0.01 || Math.abs(target - IDLE) > 0.01) raf = requestAnimationFrame(tick);
  else { rpm = IDLE; target = IDLE; raf = 0; listeners.forEach(l => l(rpm, gear)); }
}

/** Add some throttle (0 to about 1 per call). */
export function throttle(amount: number) {
  target = Math.min(MAX, target + amount);
  if (!raf) raf = requestAnimationFrame(tick);
}

export function onRev(l: Listener) {
  listeners.add(l);
  l(rpm, gear);
  return () => { listeners.delete(l); };
}
