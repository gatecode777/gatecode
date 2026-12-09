import ProjectInquiryForm from '../../LandingPage/ProjectInquiryForm';
import type { LandingDoc } from '@/content/landing';
import { Compare, FlowChrome, Offer, PageHero, Panel, Steps, pad, type Tone } from './kit';
import LandingModal from './LandingModal';
import { JsonLd, breadcrumbLd, serviceLd } from './seo';

const channels = [
  { title: 'Call us', lines: ['+91 8502888838', '+91 8502888839'], href: 'tel:+918502888838' },
  { title: 'Email us', lines: ['info@gatecode.in', 'support@gatecode.in'], href: 'mailto:info@gatecode.in' },
  { title: 'Visit us', lines: ['412, Sumer Nagar, Mansarovar', 'Jaipur, India'] },
  { title: 'Office hours', lines: ['Mon – Fri: 9:00 AM – 6:00 PM', 'Sat: 10:00 AM – 2:00 PM'] },
];

/** Paid-ad landing page: one offer, proof, process, comparison and the inquiry form. */
export default function LandingFlow({ doc, path, name }: { doc: LandingDoc; path: string; name: string }) {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name, href: path },
  ];
  const variant = { web: 0, app: 1, crm: 2, banking: 3 }[doc.key];
  let k = 0;
  const next = (): { index: string; tone: Tone } => {
    const n = k++;
    return { index: pad(n + 1), tone: n % 2 ? 'ink' : 'paper' };
  };

  return (
    <div className="flow flow--page" data-tone="ink">
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd data={serviceLd({ name: doc.service.name, description: doc.service.description, path, serviceType: doc.service.type })} />
      <FlowChrome />
      <LandingModal />

      <PageHero
        variant={variant % 2 ? 'center' : 'plate'}
        shape={doc.shape}
        crumbs={crumbs}
        eyebrow={doc.badge}
        title={doc.title}
        lead={doc.lead}
        plateLabel={doc.badge}
        primary={{ label: 'Chat on WhatsApp now', href: doc.whatsapp }}
        secondary={{ label: doc.howLabel, href: '#process' }}
        included={
          doc.segments
            ? { title: doc.segments.title, items: doc.segments.items.map((s) => ({ label: s, href: '#services' })) }
            : variant % 2
              ? undefined
              : { title: 'What we build', items: doc.services.items.map((s) => ({ label: s.title, href: '#services' })) }
        }
      />

      <Offer
        variant={(['grid', 'track', 'rows', 'sticky'] as const)[variant]}
        id="services"
        {...next()}
        chapter="Services"
        eyebrow={doc.services.eyebrow}
        title={doc.services.title}
        sub={doc.services.sub}
        items={doc.services.items}
        shape={doc.shape}
      />

      {doc.extra ? (
        <Offer
          variant="grid"
          id="compliance"
          {...next()}
          chapter="Compliance"
          eyebrow={doc.extra.eyebrow}
          title={doc.extra.title}
          items={doc.extra.items}
        />
      ) : null}

      <Steps
        variant={(['rail', 'cards', 'timeline', 'rail'] as const)[variant]}
        id="process"
        {...next()}
        chapter="Process"
        eyebrow={doc.process.eyebrow}
        title={doc.process.title}
        sub={[doc.process.sub]}
        steps={doc.process.steps}
      />

      <Compare id="compare" {...next()} chapter="Compare" eyebrow="Compare" title={doc.compare.title} sub={doc.compare.sub} them={doc.compare.them} rows={doc.compare.rows} />

      <Panel id="contact" {...next()} chapter="Contact" eyebrow="Instant project discussion" title={doc.contact.title} sub={doc.contact.sub} wide>
        <div className="pg-contact">
          <div className="pg-contact__info">
            <p className="pg-head__sub" style={{ marginBottom: 20 }}>
              {doc.contact.reach}
            </p>
            <ul className="pg-contact__channels">
              {channels.map((c, i) => {
                const body = (
                  <>
                    <span className="pg-num">{pad(i + 1)}</span>
                    <span className="pg-contact__title">{c.title}</span>
                    {c.lines.map((l) => (
                      <span key={l} className="pg-contact__line">
                        {l}
                      </span>
                    ))}
                  </>
                );
                return (
                  <li key={c.title}>
                    {c.href ? (
                      <a href={c.href} className="pg-contact__card">
                        {body}
                      </a>
                    ) : (
                      <div className="pg-contact__card">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            <a href={doc.whatsapp} target="_blank" rel="noopener noreferrer" className="fl-btn fl-btn--solid" style={{ marginTop: 24 }}>
              <span>Chat on WhatsApp</span>
            </a>
          </div>
          <div className="pg-landing-form">
            <ProjectInquiryForm buttonBg="#0fb9b1" />
          </div>
        </div>
      </Panel>
    </div>
  );
}
