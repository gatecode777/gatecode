import Link from 'next/link';
import CompanyContactForm from '@/components/frontend/Flow/page/CompanyContactForm';
import { Faq, FlowChrome, PageHero, Panel, Related, pad } from '@/components/frontend/Flow/page/kit';
import { JsonLd, breadcrumbLd, webPageLd } from '@/components/frontend/Flow/page/seo';
import { CONTACT } from '@/components/frontend/SoftwareDevelopment/content';
import { CITY_LINKS } from '@/content/places';

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Contact', href: '/contact' },
];

const channels = [
  { title: 'Call us', lines: ['+91 8502888838', '+91 8502888839'], href: 'tel:+918502888838' },
  { title: 'Email us', lines: ['info@gatecode.in', 'support@gatecode.in'], href: 'mailto:info@gatecode.in' },
  { title: 'Visit us', lines: ['412, Sumer Nagar, Mansarovar', 'Jaipur, Rajasthan 302020'], href: 'https://maps.app.goo.gl/makpC6JDuUg7jbgi9' },
  { title: 'Office hours', lines: ['Mon – Fri: 9:00 AM – 6:00 PM', 'Sat: 10:00 AM – 2:00 PM'] },
];

const socials = [
  { label: 'LinkedIn', href: CONTACT.sameAs[0] },
  { label: 'X (Twitter)', href: CONTACT.sameAs[1] },
  { label: 'Instagram', href: CONTACT.sameAs[2] },
  { label: 'Facebook', href: CONTACT.sameAs[3] },
];

const faqs = [
  {
    question: 'How fast can I get a custom software project estimate from Gatecode Technologies?',
    answer: 'Our engineering leads review all project inquiries and provide a detailed estimate and proposal within 24 business hours.',
  },
  {
    question: 'Can I schedule a video call with Gatecode Technologies engineers?',
    answer: 'Yes! After submitting your contact inquiry, our team schedules a 1-on-1 Zoom or Google Meet technical discovery call.',
  },
  {
    question: 'Do you meet clients in person outside Jaipur?',
    answer:
      'Yes. We work with clients across India from our Jaipur office and can arrange in-person meetings and on-site visits in cities such as [Delhi](/locations/delhi), [Gurugram](/locations/gurugram), [Mumbai](/locations/mumbai) and [Pune](/locations/pune) when a project needs it. Most day-to-day work runs on video calls and shared project boards.',
  },
];

export default function Contact() {
  return (
    <div className="flow flow--page" data-tone="ink">
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd
        data={webPageLd({
          type: 'ContactPage',
          name: 'Contact Gatecode Technologies',
          description: 'Phone, email, office address and hours for Gatecode Technologies Pvt. Ltd., Jaipur.',
          path: '/contact',
        })}
      />
      <FlowChrome />

      <PageHero
        variant="center"
        shape="pin"
        crumbs={crumbs}
        eyebrow="Contact · Jaipur, serving all of India"
        title="Get in touch"
        lead="Have a project in mind or just want to say hello? We'd love to hear from you. Our team is ready to help you navigate your digital transformation."
        primary={{ label: 'Send a message', href: '#message' }}
        secondary={{ label: 'Call +91 85028 88838', href: 'tel:+918502888838' }}
      />

      <Panel id="message" index="01" tone="paper" chapter="Write to us" eyebrow="Write to us" title="We reply within 24 hours">
        <div className="pg-contact">
          <div className="pg-contact__info">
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
                  <li key={c.title} data-reveal style={{ '--d': i * 70 } as React.CSSProperties}>
                    {c.href ? (
                      <a
                        href={c.href}
                        className="pg-contact__card"
                        {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="pg-contact__card">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="pg-contact__social">
              <p className="pg-included__title">Connect with us</p>
              <ul>
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <CompanyContactForm />
        </div>
      </Panel>

      <Panel
        id="meet"
        index="02"
        tone="ink"
        chapter="Meet us"
        eyebrow="Meet us in person"
        title="Based in Jaipur, a call away across India"
        sub="Our team works from Mansarovar, Jaipur. Clients in other cities get a video call the same week, and we arrange in-person meetings when a project calls for it."
        wide
      >
        <ul className="pg-meet">
          <li className="pg-meet__home" data-reveal>
            <span className="pg-num">HQ</span>
            <span className="pg-contact__title">Jaipur</span>
            <span className="pg-contact__line">412, Sumer Nagar, Mansarovar — walk in during office hours.</span>
            <a className="fl-link" href="https://maps.app.goo.gl/makpC6JDuUg7jbgi9" target="_blank" rel="noopener noreferrer">
              Get directions
            </a>
          </li>
          {CITY_LINKS.filter((c) => c.label !== 'Jaipur').map((c, i) => (
            <li key={c.href} data-reveal style={{ '--d': (i + 1) * 70 } as React.CSSProperties}>
              <Link href={c.href} className="pg-meet__city">
                <span className="pg-num">{pad(i + 1)}</span>
                <span className="pg-contact__title">{c.label}</span>
                <span className="pg-contact__line">Video calls any day, on-site meetings by appointment.</span>
              </Link>
            </li>
          ))}
        </ul>
      </Panel>

      <Faq id="faq" index="03" tone="paper" chapter="FAQ" eyebrow="Questions, answered" title="Before you write" items={faqs} />

      <Related
        id="related"
        index="04"
        tone="ink"
        chapter="Keep exploring"
        eyebrow="Keep exploring"
        title="Other ways to start"
        links={[
          { label: 'Get started', href: '/get-started', note: 'Share project requirements' },
          { label: 'Engagement process', href: '/engagement-process', note: 'What happens after you write' },
          { label: 'Services', href: '/services', note: 'Everything we do' },
          { label: 'Careers', href: '/careers', note: 'Looking for a job instead?' },
        ]}
      />
    </div>
  );
}
