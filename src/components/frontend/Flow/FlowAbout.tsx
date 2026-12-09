import Image from 'next/image';
import { Eyebrow, Words, type CSSVars } from './parts';

const pillars = [
  {
    title: 'Vision',
    image: '/images/rectangle-71.webp',
    text: 'We envision a future where businesses seamlessly scale and succeed through smart technology, streamlined operations, and data-driven decisions. Gatecode Technologies Pvt. Ltd. aims to lead this transformation by providing end-to-end business solutions that enhance productivity, reduce costs, and create long-term value for our clients worldwide.',
  },
  {
    title: 'Mission',
    image: '/images/rectangle-72.webp',
    text: 'At Gatecode Technologies Pvt. Ltd., our mission is to empower businesses with innovative, reliable, and cost-effective solutions by combining technology, expertise, and strategic insight. We are committed to delivering excellence across IT services, BPO operations, Back Office Services, consultancy, digital marketing, and accounting—ensuring accuracy, efficiency, scalability, and measurable results for every client.',
  },
];

/** Collaboration (Rmax, CARS24) followed by vision & mission — one continuous paper passage. */
export default function FlowAbout() {
  return (
    <section className="fl-about" data-zone="paper" data-chapter="Partners" aria-labelledby="fl-partners-title">
      <div className="fl-wrap">
        <div className="fl-partners">
          <div className="fl-partners__head">
            <Eyebrow index="08">Our collaboration</Eyebrow>
            <h2 id="fl-partners-title" className="fl-h2" data-reveal="words">
              <Words text="Stronger together for better solutions." accent={[0, 1]} />
            </h2>
          </div>
          <div className="fl-partners__grid">
            <article className="fl-partner" data-reveal>
              <div className="fl-partner__logo">
                <Image src="/images/rmax.webp" alt="Rmax Solutions Partnership Logo - Gatecode Technologies" width={135} height={61} sizes="135px" />
              </div>
              <h3>Rmax Solutions</h3>
              <p>
                In partnership with Rmax Solutions, we integrate smart technology with innovative hardware such as
                napkin incinerators and GPS tracking systems.
              </p>
            </article>
            <article className="fl-partner" data-reveal style={{ '--d': 120 } as CSSVars}>
              <div className="fl-partner__logo">
                <Image
                  src="/images/Cars24 new logo.svg"
                  alt="CARS24 Partnership Logo - Gatecode Technologies"
                  width={175}
                  height={36}
                  unoptimized
                />
              </div>
              <h3>CARS24</h3>
              <p>
                As a strategic business expansion partner for CARS24, we deliver enterprise business process
                management and operational excellence—ensuring efficient, reliable, and scalable outcomes for modern
                enterprises.
              </p>
            </article>
          </div>
        </div>

        <div className="fl-pillars" data-chapter="Vision">
          {pillars.map((p, i) => (
            <article key={p.title} className="fl-pillar" style={{ '--i': i } as CSSVars}>
              <div className="fl-pillar__media" data-scene="view" data-reveal="clip">
                <Image
                  src={p.image}
                  alt={`${p.title.toUpperCase()} Statement - Gatecode Technologies`}
                  fill
                  sizes="(max-width: 900px) 92vw, 44vw"
                  className="fl-cover fl-parallax"
                />
              </div>
              <div className="fl-pillar__text">
                <h3 className="fl-pillar__title" data-reveal="words">
                  <Words text={p.title} />
                </h3>
                <p data-reveal style={{ '--d': 120 } as CSSVars}>
                  {p.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
