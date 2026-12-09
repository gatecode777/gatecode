import Link from 'next/link';
import { Arrow, Eyebrow, type CSSVars } from './parts';
import SmokeField from './SmokeField';

const statement =
  'Discover what sets Gatecode Technologies apart in product engineering — technology, expertise and innovation working as one to streamline operations, improve efficiency and drive sustainable growth.';
const accent = new Set(['product', 'engineering', 'sustainable', 'growth.']);

/** Scroll-filled statement: each word brightens as the pinned stage is scrolled. */
export default function FlowManifesto() {
  const words = statement.split(' ');
  return (
    <section
      className="fl-manifesto"
      data-zone="ink"
      data-chapter="Why Gatecode"
      data-scene="pin"
      data-steps={3}
      style={{ '--n': words.length } as CSSVars}
    >
      <div className="fl-manifesto__stage fl-wrap">
        {/* scattered → condensed → opened: the statement's idea, told in smoke */}
        <div className="fl-manifesto__smoke" aria-hidden="true">
          <SmokeField shapes={['drift', 'core', 'portal']} count={70000} size={1.3} className="fl-smoke-fill" />
        </div>
        <Eyebrow index="01">Why Gatecode</Eyebrow>
        <h2 className="fl-manifesto__text">
          {words.map((w, i) => (
            <span key={i} className={accent.has(w) ? 'fl-fill fl-fill--accent' : 'fl-fill'} style={{ '--i': i } as CSSVars}>
              {w}{' '}
            </span>
          ))}
        </h2>
        <div className="fl-manifesto__foot">
          <p>
            A reliable partner for businesses seeking end-to-end solutions across IT services, BPO, data entry,
            digital marketing, consultancy, and accounting.
          </p>
          <Link href="/about" className="fl-link" data-magnetic="0.18">
            <span>About Gatecode</span>
            <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
