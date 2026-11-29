import WorkCard from '../work/WorkCard';
import MoreWork from './MoreWork';
import SectionHead from '../home/SectionHead';
import { spotlight } from '../../data/home';

/** Work, on the ink-blue band: four featured projects as big rows, then the smaller ones (MoreWork). */
export default function WorkBento() {
  return (
    <div className="work sec band band--ink band--wipe" id="work">
      <section className="work__in" aria-labelledby="work-h">
        <SectionHead id="work-h" title="Selected work" />
        <div className="wk-rows2">
          {spotlight.map((s, i) => <WorkCard key={s.id} item={s} index={i} />)}
        </div>
      </section>
      <MoreWork />
    </div>
  );
}
