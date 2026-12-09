import Image from 'next/image';
import { expertiseData } from '@/components/frontend/Expertise/Expertise';
import { Eyebrow, Words, type CSSVars } from './parts';

/**
 * Horizontal capability track. The section is pinned and the track slides
 * sideways as you scroll down (`--p` × `--hx`, both set by the engine).
 * Without the engine it falls back to a native horizontal scroller.
 */
export default function FlowCapabilities() {
  const items = expertiseData.slice(0, 10);
  const first = items.slice(0, 4);
  const second = items.slice(4, 7);
  const third = items.slice(7);

  const card = (item: (typeof items)[number], n: number) => (
    <li key={item.title} className="fl-cap" style={{ '--i': n } as CSSVars}>
      <div className="fl-cap__top">
        <span className="fl-cap__num">{String(n + 1).padStart(2, '0')}</span>
        <span className="fl-cap__icon">{item.icon}</span>
      </div>
      <h3 className="fl-cap__title">{item.title}</h3>
      <p className="fl-cap__desc">{item.description}</p>
    </li>
  );

  return (
    <section
      className="fl-caps"
      data-zone="ink"
      data-chapter="Capabilities"
      data-scene="pin"
      data-hx
      aria-labelledby="fl-caps-title"
    >
      <div className="fl-caps__stage">
        <div className="fl-wrap fl-caps__head">
          <div>
            <Eyebrow index="05">Why choose Gatecode</Eyebrow>
            <h2 id="fl-caps-title" className="fl-h2" data-reveal="words">
              <Words text="Our core capabilities." accent={[1, 2]} />
            </h2>
          </div>
          <p className="fl-caps__sub" data-reveal style={{ '--d': 120 } as CSSVars}>
            We combine cutting-edge technology, process engineering, and a highly skilled team to elevate your
            business operations.
          </p>
        </div>

        <div className="fl-caps__viewport">
          <ol className="fl-caps__track" data-hx-track>
            {first.map((it, i) => card(it, i))}
            <li className="fl-cap fl-cap--media" aria-hidden="true">
              <Image src="/images/exp_1.webp" alt="" fill sizes="(max-width: 900px) 80vw, 30vw" className="fl-cover" />
              <span className="fl-cap__media-label">End-to-end product engineering</span>
            </li>
            {second.map((it, i) => card(it, i + 4))}
            <li className="fl-cap fl-cap--media" aria-hidden="true">
              <Image src="/images/exp_2.webp" alt="" fill sizes="(max-width: 900px) 80vw, 30vw" className="fl-cover" />
              <span className="fl-cap__media-label">Quality &amp; accuracy, every time</span>
            </li>
            {third.map((it, i) => card(it, i + 7))}
          </ol>
        </div>

        <div className="fl-wrap fl-caps__progress" aria-hidden="true">
          <span className="fl-caps__bar">
            <span />
          </span>
          <span className="fl-caps__hint">Keep scrolling</span>
        </div>
      </div>
    </section>
  );
}
