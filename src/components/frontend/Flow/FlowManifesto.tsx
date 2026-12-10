import Link from 'next/link';
import { Arrow, Eyebrow, type CSSVars } from './parts';
import SmokeField from './SmokeField';

const statement =
  'Most businesses juggle a developer, a BPO vendor, an accountant and a marketing agency. With Gatecode it is one team, one plan and one person to call.';
const accent = new Set(['one', 'team,', 'plan', 'person', 'to', 'call.']);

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
            Software development, IT services, BPO, data entry, digital marketing, consultancy and accounting. Pick
            one service or hand us the lot.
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
