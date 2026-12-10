'use client';

import Link from 'next/link';

/**
 * Header menus, grouped by what the visitor wants to do rather than by
 * service -> sub-service. URLs are unchanged.
 */

type Item = { label: string; href: string; desc?: string };
type Group = { title: string; note?: string; items: Item[] };

const SERVICE_GROUPS: Group[] = [
  {
    title: 'Build',
    note: 'Websites, apps and software',
    items: [
      { label: 'Web Development', href: '/services/web-development', desc: 'Fast websites and web apps' },
      { label: 'Software Development', href: '/services/software-development', desc: 'Custom software, CRM and ERP' },
      { label: 'Mobile App Development', href: '/services/mobile-app-development', desc: 'Android and iOS apps' },
      { label: 'UI/UX Design', href: '/services/ui-ux-design', desc: 'Research, flows and interfaces' },
    ],
  },
  {
    title: 'Grow',
    note: 'Get found and win customers',
    items: [
      { label: 'Digital Marketing', href: '/services/digital-marketing', desc: 'SEO, ads, social and content' },
      { label: 'Graphic Design', href: '/services/graphic-design', desc: 'Brand, logo, motion and print' },
    ],
  },
  {
    title: 'Run',
    note: 'Operations we take off your hands',
    items: [
      { label: 'Data Management', href: '/services/data-management', desc: 'Entry, cleansing, migration' },
      { label: 'BPO Services', href: '/services/bpo-services', desc: 'Call centre and back office' },
      { label: 'Accounting', href: '/services/accounting', desc: 'Books, tax and compliance' },
    ],
  },
];

const POPULAR: Item[] = [
  { label: 'SEO', href: '/services/digital-marketing/seo' },
  { label: 'Custom websites', href: '/services/web-development/custom-website-development' },
  { label: 'Android apps', href: '/services/mobile-app-development/android-development' },
  { label: 'System integration', href: '/services/software-development/system-integration' },
  { label: 'Lead generation', href: '/services/digital-marketing/lead-generation' },
  { label: 'Data entry', href: '/services/data-management/data-entry' },
  { label: 'Logo design', href: '/services/graphic-design/logo-design' },
  { label: 'Call centre', href: '/services/bpo-services/call-center' },
];

const EXPERTISE_GROUPS: Group[] = [
  {
    title: 'Hire developers',
    items: [
      { label: 'Web Developers', href: '/expertise/web-developers', desc: 'Front-end and full-stack' },
      { label: 'App Developers', href: '/expertise/app-developers', desc: 'Android, iOS, cross-platform' },
      { label: 'JavaScript Developers', href: '/expertise/javascript-developers', desc: 'React, Next.js, Node.js' },
      { label: 'E-Commerce & CMS', href: '/expertise/e-commerce-cms', desc: 'Shopify, WooCommerce, WordPress' },
    ],
  },
  {
    title: 'Hire designers & marketers',
    items: [
      { label: 'UI/UX Designers', href: '/expertise/ui-ux-designers', desc: 'Product and interface design' },
      { label: 'Graphic Designers', href: '/expertise/graphic-designers', desc: 'Brand and visual design' },
      { label: 'Digital Marketers', href: '/expertise/digital-marketer', desc: 'SEO, ads and social' },
    ],
  },
];

const COMPANY_GROUPS: Group[] = [
  {
    title: 'About us',
    items: [
      { label: 'About Gatecode', href: '/about', desc: 'Who we are' },
      { label: 'How we work', href: '/engagement-process', desc: 'Our engagement process' },
      { label: 'Locations', href: '/locations', desc: 'Jaipur and across India' },
    ],
  },
  {
    title: 'Our work',
    items: [
      { label: 'Portfolio', href: '/portfolio', desc: 'Selected projects' },
      { label: 'Case Studies', href: '/case-study', desc: 'Results, in detail' },
      { label: 'Blog', href: '/blog', desc: 'Guides and insights' },
    ],
  },
  {
    title: 'Join us',
    items: [
      { label: 'Careers', href: '/careers', desc: 'Open roles' },
      { label: 'Internship', href: '/internship', desc: 'Learn on real projects' },
    ],
  },
];

interface DropdownProps {
  isMobile?: boolean;
  onItemClick: () => void;
}

function Groups({ groups, onItemClick }: { groups: Group[]; onItemClick: () => void }) {
  return (
    <>
      {groups.map((g, gi) => (
        <div key={g.title} className="nm-group">
          <p className="nm-group__title">
            <span className="nm-group__num">{String(gi + 1).padStart(2, '0')}</span>
            {g.title}
          </p>
          {g.note ? <p className="nm-group__note">{g.note}</p> : null}
          <ul className="nm-list">
            {g.items.map((it) => (
              <li key={it.href}>
                <Link href={it.href} className="nm-item" onClick={onItemClick}>
                  <span className="nm-item__label">
                    {it.label}
                    <span className="nm-item__arrow" aria-hidden="true">→</span>
                  </span>
                  {it.desc ? <span className="nm-item__desc">{it.desc}</span> : null}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

// ── Services ───────────────────────────────────────────────────────────────
export function ServicesDropdown({ isMobile, onItemClick }: DropdownProps) {
  return (
    <div className={`services-dropdown nm${isMobile ? ' services-dropdown--mobile nm--mobile' : ''}`}>
      <div className="nm-grid nm-grid--services">
        <Groups groups={SERVICE_GROUPS} onItemClick={onItemClick} />
        <div className="nm-group nm-group--popular">
          <p className="nm-group__title">
            <span className="nm-group__num">★</span>Popular
          </p>
          <ul className="nm-chips">
            {POPULAR.map((it) => (
              <li key={it.href}>
                <Link href={it.href} className="nm-chip" onClick={onItemClick}>
                  {it.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/services" className="nm-all" onClick={onItemClick}>
            All services →
          </Link>
        </div>
      </div>
    </div>
  );
}

// ── Company ────────────────────────────────────────────────────────────────
export function CompanyDropdown({ isMobile, onItemClick }: DropdownProps) {
  return (
    <div className={`simple-dropdown nm nm--wide${isMobile ? ' simple-dropdown--mobile nm--mobile' : ''}`}>
      <div className="nm-grid nm-grid--3">
        <Groups groups={COMPANY_GROUPS} onItemClick={onItemClick} />
      </div>
    </div>
  );
}

// ── Technical Expertise ────────────────────────────────────────────────────
export function TechnicalExpertiseDropdown({ isMobile, onItemClick }: DropdownProps) {
  return (
    <div className={`simple-dropdown nm nm--wide${isMobile ? ' simple-dropdown--mobile nm--mobile' : ''}`}>
      <div className="nm-grid nm-grid--2">
        <Groups groups={EXPERTISE_GROUPS} onItemClick={onItemClick} />
      </div>
    </div>
  );
}
