import Image from 'next/image';
import Link from 'next/link';
import { Arrow, Eyebrow, Words, type CSSVars } from './parts';

const steps = [
  {
    title: 'Consultation',
    desc: 'We begin by understanding your business goals, challenges, and requirements to create a clear and effective strategy.',
    image: '/images/Consultation.webp',
    alt: 'Business consultation services for strategic growth',
  },
  {
    title: 'Analysis',
    desc: 'Our team conducts in-depth analysis to identify opportunities, optimize processes, and design the best possible solution.',
    image: '/images/Analysis.webp',
    alt: 'Business analysis services and data insights',
  },
  {
    title: 'Execution',
    desc: 'We implement the planned strategy using proven methods and technologies to deliver efficient and measurable results.',
    image: '/images/Execution.webp',
    alt: 'Business strategy execution and project management team',
  },
  {
    title: 'Support',
    desc: 'We provide continuous support and maintenance to ensure smooth operations and long-term success.',
    image: '/images/Support.webp',
    alt: 'IT support services and customer assistance team',
  },
];

/** Four steps joined by a rail that draws itself with scroll (`--p`, centre mode). */
export default function FlowProcess() {
  return (
    <section className="fl-process" data-zone="ink" data-chapter="Process" aria-labelledby="fl-process-title">
      <div className="fl-wrap">
        <div className="fl-process__head">
          <Eyebrow index="07">How we work</Eyebrow>
          <h2 id="fl-process-title" className="fl-h2" data-reveal="words">
            <Words text="A simple, proven 4-step process." accent={[3, 4]} />
          </h2>
          <Link href="/engagement-process" className="fl-link" data-reveal style={{ '--d': 160 } as CSSVars}>
            <span>Our engagement process</span>
            <Arrow />
          </Link>
        </div>

        <ol className="fl-steps" data-scene="center" style={{ '--n': steps.length } as CSSVars}>
          <span className="fl-steps__rail" aria-hidden="true">
            <span className="fl-steps__fill" />
          </span>
          {steps.map((s, i) => (
            <li key={s.title} className="fl-step" style={{ '--i': i } as CSSVars}>
              <span className="fl-step__dot" aria-hidden="true" />
              <div className="fl-step__text" data-reveal>
                <span className="fl-step__num">Step 0{i + 1}</span>
                <h3 className="fl-step__title">{s.title}</h3>
                <p className="fl-step__desc">{s.desc}</p>
              </div>
              <div className="fl-step__media" data-reveal="clip" style={{ '--d': 80 } as CSSVars}>
                <Image src={s.image} alt={s.alt} title={s.alt} fill sizes="(max-width: 900px) 92vw, 40vw" className="fl-cover" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
