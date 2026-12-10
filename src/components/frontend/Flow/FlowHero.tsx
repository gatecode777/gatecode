import Image from 'next/image';
import Link from 'next/link';
import { Arrow, type CSSVars } from './parts';
import SmokeField from './SmokeField';

const rotating = ['software.', 'IT support.', 'BPO work.', 'data entry.', 'accounting.', 'marketing.'];

/**
 * Opening scene. The stage is pinned while an image rises from below and
 * expands into a framed full-screen shot; all driven by `--p` from the engine.
 */
export default function FlowHero() {
  return (
    <section className="fl-hero" data-inview data-zone="ink" data-chapter="Gatecode" data-scene="pin" aria-label="Introduction">
      <div className="fl-hero__stage">
        <div className="fl-hero__smoke" aria-hidden="true">
          <SmokeField shapes={['portal']} count={45000} className="fl-hero__smoke-canvas" />
        </div>
        <div className="fl-hero__copy">
          <p className="fl-hero__eyebrow fl-load" style={{ '--i': 0 } as CSSVars}>
            <span className="fl-pulse" aria-hidden="true" />
            Gatecode Technologies Pvt. Ltd. · Jaipur, India
          </p>

          <h1 className="fl-hero__title">
            <span className="fl-line">
              <span className="fl-load-up" style={{ '--i': 1 } as CSSVars}>One team</span>
            </span>{' '}
            <span className="fl-line">
              <span className="fl-load-up" style={{ '--i': 2 } as CSSVars}>for your</span>
            </span>{' '}
            <span className="fl-line fl-line--accent" aria-hidden="true">
              <span className="fl-load-up" style={{ '--i': 3 } as CSSVars}>
                <span className="fl-rotator">
                  <span className="fl-rotator__track">
                    {/* words come from CSS (attr) so the h1 text stays clean for search engines */}
                    {[...rotating, rotating[0]].map((w, i) => (
                      <span key={i} data-w={w} />
                    ))}
                  </span>
                </span>
              </span>
            </span>
            <span className="fl-hero__keywords fl-load" style={{ '--i': 5 } as CSSVars}>
              IT Services, BPO Services, Data Management, Business Solutions, Accounting, Digital Marketing
            </span>
          </h1>

          <div className="fl-hero__foot">
            <p className="fl-hero__lead fl-load" style={{ '--i': 6 } as CSSVars}>
              Websites, apps and business software, plus BPO, data entry, accounting and digital marketing. One team in
              Jaipur, working for businesses across India and abroad.
            </p>
            <div className="fl-hero__ctas fl-load" style={{ '--i': 7 } as CSSVars}>
              <Link href="/get-started" className="fl-btn fl-btn--solid" data-magnetic="0.22" aria-label="Get Free Consultations with Gatecode Technologies">
                <span>Get free consultation</span>
                <Arrow />
              </Link>
              <a href="#services" className="fl-btn fl-btn--ghost" aria-label="Our Services - Explore Our IT and Software Services">
                <span>Our services</span>
              </a>
            </div>
          </div>
        </div>

        <div className="fl-hero__media" aria-hidden="true">
          <div className="fl-hero__frame">
            <Image
              src="/images/engage-hero-team.webp"
              alt=""
              fill
              sizes="100vw"
              loading="eager"
              fetchPriority="high"
              className="fl-hero__img"
            />
            <div className="fl-hero__shade" />
          </div>
        </div>

        <div className="fl-hero__overlay">
          <p className="fl-hero__overlay-kicker">One partner, every operation</p>
          <p className="fl-hero__overlay-title">
            Your software, back office and marketing, handled by one team.
          </p>
        </div>

      </div>
    </section>
  );
}
