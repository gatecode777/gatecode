/** The service lines and their sub-pages (services hub, menus). */
export interface Category {
  slug: string;
  title: string;
  description: string;
  subs: { slug: string; label: string }[];
}

export const CATEGORIES: Category[] = [
  {
    slug: 'web-development',
    title: 'Web Development',
    description: 'Fast, responsive, search-friendly websites, from custom builds to CMS-powered sites you can edit yourself.',
    subs: [
      { slug: 'custom-website-development', label: 'Custom Website Development' },
      { slug: 'cms-website-development', label: 'CMS Website Development' },
    ],
  },
  {
    slug: 'software-development',
    title: 'Software Development',
    description: 'Custom business software, system integrations and long-term support for applications that grow with you.',
    subs: [
      { slug: 'scalable-solutions', label: 'Scalable Solutions' },
      { slug: 'system-integration', label: 'System Integration' },
      { slug: 'ongoing-support', label: 'Ongoing Support' },
    ],
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    description: 'Android, iOS and cross-platform apps, from design to Play Store and App Store launch.',
    subs: [{ slug: 'android-development', label: 'Android App Development' }],
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    description: 'Research-led interface and experience design that makes websites and apps easy to use and convert better.',
    subs: [
      { slug: 'ui-design', label: 'UI Design' },
      { slug: 'ux-design', label: 'UX Design' },
      { slug: 'user-research', label: 'User Research' },
      { slug: 'wireframing', label: 'Wireframing & Prototyping' },
    ],
  },
  {
    slug: 'graphic-design',
    title: 'Graphic Design',
    description: 'Logos, brand identities, social creatives, packaging and motion graphics that make your brand recognisable.',
    subs: [
      { slug: 'logo-design', label: 'Logo Design' },
      { slug: 'brand-identity', label: 'Brand Identity' },
      { slug: 'social-media-design', label: 'Social Media Design' },
      { slug: 'banner-design', label: 'Banner & Poster Design' },
      { slug: 'packaging-design', label: 'Packaging Design' },
      { slug: 'motion-graphics', label: 'Motion Graphics' },
    ],
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    description: 'Search, social, content and email marketing focused on qualified leads and measurable growth.',
    subs: [
      { slug: 'seo', label: 'SEO' },
      { slug: 'sem', label: 'Search Engine Marketing' },
      { slug: 'smm', label: 'Social Media Marketing' },
      { slug: 'smo', label: 'Social Media Optimisation' },
      { slug: 'content-marketing', label: 'Content Marketing' },
      { slug: 'content-writing', label: 'Content Writing' },
      { slug: 'email-marketing', label: 'Email Marketing' },
      { slug: 'lead-generation', label: 'Lead Generation' },
      { slug: 'brand-strategy', label: 'Brand Strategy' },
    ],
  },
  {
    slug: 'accounting',
    title: 'Accounting',
    description: 'Bookkeeping, taxation, audit support and financial planning handled by a dedicated team.',
    subs: [
      { slug: 'financial-management', label: 'Financial Management' },
      { slug: 'financial-solutions', label: 'Financial Solutions' },
      { slug: 'taxation', label: 'Taxation' },
      { slug: 'audit-compliance', label: 'Audit & Compliance' },
    ],
  },
  {
    slug: 'bpo-services',
    title: 'BPO Services',
    description: 'Call centre, back office and technical support teams that scale with your workload.',
    subs: [
      { slug: 'call-center', label: 'Call Center' },
      { slug: 'back-office', label: 'Back Office' },
      { slug: 'technical-support', label: 'Technical Support' },
      { slug: 'custom-support', label: 'Custom Support' },
    ],
  },
  {
    slug: 'data-management',
    title: 'Data Management',
    description: 'Accurate data entry, cleansing, migration, analysis and digitisation for reliable business records.',
    subs: [
      { slug: 'data-entry', label: 'Data Entry' },
      { slug: 'data-cleansing', label: 'Data Cleansing' },
      { slug: 'data-processing', label: 'Data Processing' },
      { slug: 'data-migration', label: 'Data Migration' },
      { slug: 'data-analysis', label: 'Data Analysis' },
      { slug: 'crm-data', label: 'CRM Data Management' },
      { slug: 'document-digitization', label: 'Document Digitisation' },
      { slug: 'excel-management', label: 'Excel Management' },
    ],
  },
];
