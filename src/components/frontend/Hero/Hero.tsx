"use client";

import Link from 'next/link';

const Hero = () => {
  const handleScrollToServices = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="hero-section fe-root">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            EMPOWERING {' '}<br />
            BUSINESSES WITH {' '}<br />
            SMART{' '}
            {/* Keywords stay inside the single h1 (full headline for crawlers);
                the span keeps the old subtitle look via its existing class. */}
            <span className="hero-subtitle" style={{ display: 'block' }}>
              IT Services, BPO Services, Data Management, {' '}<br />
              Business Solutions, Accounting, Digital Marketing
            </span>
          </h1>
          <p className="hero-description">
            Reduce operational costs and scale faster with our expert IT, BPO, {' '}<br />
            and data management services.
          </p>

          <div className="hero-buttons">
            <Link href="/get-started" className="hero-btn hero-btn-solid" aria-label="Get Free Consultations with Gatecode Technologies">
              Get Free Consultations <span> &rarr;</span>
            </Link>
            <Link
              href="#services"
              onClick={handleScrollToServices}
              className="hero-btn hero-btn-outline"
              aria-label="Our Services - Explore Our IT and Software Services"
            >
              Our Services <span>&rarr;</span>
            </Link>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-value">100+</div>
              <p>Clients Served</p>
            </div>
            <div className="stat-item">
              <div className="stat-value">2+</div>
              <p>Years Experience</p>
            </div>
            <div className="stat-item">
              <div className="stat-value">98%</div>
              <p>Client Retention</p>
            </div>
            <div className="stat-item">
              <div className="stat-value">24/7</div>
              <p>Support Coverage</p>
            </div>
          </div>
        </div>

        <div className="hero-images">
          <div className="hero-img-circle circle-1">
            <picture>
              <source media="(max-width: 768px)" srcSet="/images/hero-showcase-1-mobile.webp" />
              <img
                src="/images/hero-showcase-1.webp"
                alt="Modern Business Growth and IT Infrastructure - Gatecode Technologies" title="Modern Business Growth and IT Infrastructure - Gatecode Technologies"
                fetchPriority="high"
                decoding="async"
                width={287}
                height={280}
              />
            </picture>
          </div>
          <div className="hero-img-circle circle-2">
            <picture>
              <source media="(max-width: 768px)" srcSet="/images/hero-showcase-2-mobile.webp" />
              <img
                src="/images/hero-showcase-2.webp"
                alt="Professional IT and Business Support Specialist at Work - Gatecode Technologies" title="Professional IT and Business Support Specialist at Work - Gatecode Technologies"
                loading="lazy"
                decoding="async"
                width={287}
                height={280}
              />
            </picture>
          </div>
          <div className="hero-img-circle circle-3">
            <picture>
              <source media="(max-width: 768px)" srcSet="/images/hero-showcase-3-mobile.webp" />
              <img
                src="/images/hero-showcase-3.webp"
                alt="Future Ready Technology Solutions and Innovation - Gatecode Technologies" title="Future Ready Technology Solutions and Innovation - Gatecode Technologies"
                loading="lazy"
                decoding="async"
                width={287}
                height={280}
              />
            </picture>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
