import Image from 'next/image';
import CountUp from './CountUp';
import { Eyebrow, Words, type CSSVars } from './parts';
import SmokeField from './SmokeField';

const stats = [
  { to: 100, suffix: '+', label: 'Clients Served', note: 'Businesses across industries' },
  // Counts of what we offer, taken from the site's own service list.
  { to: 9, suffix: '', label: 'Service Lines', note: 'From software and design to BPO' },
  { to: 50, suffix: '', label: 'Specialist Services', note: 'From SEO to call centre support' },
  { text: '24/7', label: 'Support Coverage', note: 'Every day, around the clock' },
];

export default function FlowStats() {
  return (
    <section className="fl-stats" data-zone="ink" data-chapter="Impact" aria-labelledby="fl-stats-title">
      <div className="fl-stats__smoke" aria-hidden="true">
        <SmokeField shapes={['wave']} count={80000} pitch={-0.5} wave={0.24} size={1.5} className="fl-smoke-fill" />
      </div>
      <div className="fl-wrap">
        <div className="fl-stats__top">
          <div>
            <Eyebrow index="04">By the numbers</Eyebrow>
            <h2 id="fl-stats-title" className="fl-h2" data-reveal="words">
              <Words text="Small-team focus. Enterprise-grade reliability." accent={[2, 3]} />
            </h2>
          </div>
          <div className="fl-stats__media" data-scene="view" data-reveal="clip">
            <Image
              src="/images/exp_3.webp"
              alt="Team reviewing an analytics dashboard together" title="Team reviewing an analytics dashboard together"
              fill
              sizes="(max-width: 900px) 92vw, 34vw"
              className="fl-cover fl-parallax"
            />
          </div>
        </div>

        <ul className="fl-stats__grid">
          {stats.map((s, i) => (
            <li key={s.label} className="fl-stat" data-reveal style={{ '--d': 90 * i } as CSSVars}>
              <span className="fl-stat__value">{s.text ? s.text : <CountUp to={s.to!} suffix={s.suffix} />}</span>
              <span className="fl-stat__label">{s.label}</span>
              <span className="fl-stat__note">{s.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
