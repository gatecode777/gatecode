import Link from 'next/link';
import './ServicesHub.css';

export const SITE_URL = 'https://www.gatecode.in';

import { CATEGORIES } from '@/content/serviceCategories';
export { CATEGORIES };


export default function ServicesHub() {
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Services | Gatecode Technologies',
      url: `${SITE_URL}/services`,
      publisher: { '@id': `${SITE_URL}/#organization` },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: CATEGORIES.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: c.title,
          url: `${SITE_URL}/services/${c.slug}`,
        })),
      },
    },
  ];

  return (
    <div className="sh-page">
      {jsonLd.map((data, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
        />
      ))}

      <header className="sh-hero">
        <div className="sh-container">
          <h1 className="sh-hero-title">Our Services</h1>
          <p className="sh-hero-sub">
            Gatecode Technologies is a Jaipur-based team covering software and web development, design, digital
            marketing, accounting, BPO and data management. Choose a service below, or talk to us about combining a few.
          </p>
          <Link href="/contact" className="sh-cta">Get Free Consultation</Link>
        </div>
      </header>

      <section className="sh-section" aria-labelledby="sh-grid-title">
        <div className="sh-container">
          <h2 id="sh-grid-title" className="sh-section-title">What We Do</h2>
          <div className="sh-grid">
            {CATEGORIES.map((c) => (
              <article key={c.slug} className="sh-card">
                <h3 className="sh-card-title">
                  <Link href={`/services/${c.slug}`}>{c.title}</Link>
                </h3>
                <p className="sh-card-desc">{c.description}</p>
                <ul className="sh-sub-list">
                  {c.subs.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${c.slug}/${s.slug}`}>{s.label}</Link>
                    </li>
                  ))}
                </ul>
                <Link href={`/services/${c.slug}`} className="sh-more">
                  Explore {c.title} &rarr;
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
