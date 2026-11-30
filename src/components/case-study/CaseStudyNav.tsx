import ChapterBar from './ChapterBar';
import '../../styles/case-v2.css';
import '../../styles/audit-shared.css';
import '../../styles/case-motor.css';

interface NavItem { id: string; label: string; }

/**
 * Chapter navigation for the case studies (2026-11-30): the same as PULSE. Tick marks on the right edge on desktop,
 * a slim strip on phones, one click to any section. The old left "On this page" rail and the pop-up sheet are retired.
 * Importing this also loads the shared case-study look (case-motor.css).
 */
export default function CaseStudyNav({ items }: { items: NavItem[] }) {
  return <ChapterBar chapters={items} after=".cs-hero__title" />;
}
