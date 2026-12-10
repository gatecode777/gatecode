import type { ReactNode } from 'react';
import { FlowChrome, PageHero, Section } from '../kit';
import { JsonLd, breadcrumbLd, webPageLd } from '../seo';

/** Shared layout for privacy, terms and cookie pages. */
export default function LegalPage({
  title,
  path,
  lead,
  date,
  toc,
  children,
}: {
  title: string;
  path: string;
  lead: string;
  date: string;
  toc: { id: string; label: string }[];
  children: ReactNode;
}) {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: title, href: path },
  ];
  return (
    <div className="flow flow--page" data-tone="ink">
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd data={webPageLd({ name: title, description: lead, path })} />
      <FlowChrome />
      <PageHero variant="center" shape="doc" crumbs={crumbs} eyebrow={`Legal · effective ${date}`} title={title} lead={lead} />
      <Section id="policy" tone="paper" chapter={title} className="pg-legal" labelledBy="policy-t">
        <div className="fl-wrap pg-legal__grid">
          <nav aria-label="On this page">
            <p id="policy-t" className="pg-included__title">
              On this page
            </p>
            <ol className="pg-legal__toc">
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`}>{t.label}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="pg-prose">{children}</div>
        </div>
      </Section>
    </div>
  );
}
