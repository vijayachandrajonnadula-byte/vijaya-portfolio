import type { ReactNode } from 'react';
import SplitTitle from './SplitTitle';

/** One header pattern for every home section: one heading, and at most one sentence under it. */
export default function SectionHead({ id, title, children }: { id: string; title: ReactNode; children?: ReactNode }) {
  return (
    <header className="sec-head">
      <h2 id={id} className="sec-h">{typeof title === 'string' ? <SplitTitle text={title} /> : title}</h2>
      {children ? <p className="sec-sub">{children}</p> : null}
    </header>
  );
}
