import Image from 'next/image';
import type { IconType } from 'react-icons';
import {
  TbCategory2,
  TbCertificate,
  TbCoinRupee,
  TbCpu,
  TbHeartHandshake,
  TbRoute,
  TbShieldCheck,
  TbTimeline,
  TbTrendingUp,
} from 'react-icons/tb';
import { Eyebrow, Words, type CSSVars } from './parts';

type Capability = { title: string; desc: string; icon: IconType; image: string; alt: string };

const capabilities: Capability[] = [
  {
    title: 'Multi-Domain Expertise',
    desc: 'Experience across IT services, BPO, data entry, accounting and consultancy.',
    icon: TbCategory2,
    image: '/images/image4.webp',
    alt: 'Connected services around a team',
  },
  {
    title: 'Experienced, Dedicated Team',
    desc: 'Skilled people from different industries who stay with your project from start to support.',
    icon: TbCertificate,
    image: '/images/exp_1.webp',
    alt: 'Gatecode team at work in the office',
  },
  {
    title: 'End-to-End Product Engineering',
    desc: 'From idea to deployment and maintenance, we handle the full product lifecycle.',
    icon: TbRoute,
    image: '/images/engage-requirement.webp',
    alt: 'Sketching a product wireframe on paper',
  },
  {
    title: 'Client-Centric Approach',
    desc: 'We start from your business needs and build around them, not around a generic package.',
    icon: TbHeartHandshake,
    image: '/images/Consultation.webp',
    alt: 'Consultation meeting with a client',
  },
  {
    title: 'Cost-Effective Solutions',
    desc: 'Competitive pricing that suits startups and growing businesses.',
    icon: TbCoinRupee,
    image: '/images/pexels-leeloothefirst-7247404.webp',
    alt: 'Reviewing costs with a calculator',
  },
  {
    title: 'Latest Technologies & Tools',
    desc: 'Modern tech stacks for products that are scalable, secure and ready to grow.',
    icon: TbCpu,
    image: '/images/pexels-mizunokozuki-12899156.webp',
    alt: 'Developer writing code on a laptop',
  },
  {
    title: 'Continuous Improvement',
    desc: 'We keep improving our processes, tools and skills, so the work we deliver keeps getting better.',
    icon: TbTrendingUp,
    image: '/images/expertise-results.webp',
    alt: 'Analytics dashboard showing growth',
  },
  {
    title: 'Quality & Accuracy Focus',
    desc: 'Checked, precise work, especially in data entry and BPO.',
    icon: TbShieldCheck,
    image: '/images/Analysis.webp',
    alt: 'Team checking a report together',
  },
  {
    title: 'On-Time Project Delivery',
    desc: 'Clear project management keeps deadlines on track without cutting corners.',
    icon: TbTimeline,
    image: '/images/Execution.webp',
    alt: 'Project team reviewing progress',
  },
];

/**
 * Horizontal capability track. The section is pinned and the track slides
 * sideways as you scroll down (`--p` × `--hx`, both set by the engine).
 * Without the engine it falls back to a native horizontal scroller.
 */
export default function FlowCapabilities() {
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
            Nine reasons businesses work with us, from the people on your project to how we deliver it.
          </p>
        </div>

        <div className="fl-caps__viewport">
          <ol className="fl-caps__track" data-hx-track>
            {capabilities.map((c, n) => {
              const Icon = c.icon;
              return (
                <li key={c.title} className="fl-cap" style={{ '--i': n } as CSSVars}>
                  <div className="fl-cap__media">
                    <Image src={c.image} alt={c.alt} title={c.alt} fill sizes="(max-width: 900px) 78vw, 360px" className="fl-cover" />
                    <span className="fl-cap__num" aria-hidden="true">
                      {String(n + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <span className="fl-cap__icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <h3 className="fl-cap__title">{c.title}</h3>
                  <p className="fl-cap__desc">{c.desc}</p>
                </li>
              );
            })}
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
