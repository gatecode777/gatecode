/** Content for the paid-ad landing pages. Copy carried over from the original pages. */
export type LandingDoc = {
  key: 'web' | 'app' | 'crm' | 'banking';
  shape: 'browser' | 'phone' | 'hub' | 'shield';
  badge: string;
  title: string;
  lead: string;
  whatsapp: string;
  howLabel: string;
  segments?: { title: string; items: string[] };
  services: { eyebrow: string; title: string; sub: string; items: { title: string; desc: string }[] };
  extra?: { eyebrow: string; title: string; items: { title: string; desc: string }[] };
  process: { eyebrow: string; title: string; sub: string; steps: { title: string; desc: string }[] };
  compare: { title: string; sub: string; them: string; rows: [string, string, string][] };
  contact: { title: string; sub: string; reach: string };
  service: { name: string; type: string; description: string };
};

const wa = (msg: string) => `https://wa.me/918502888838?text=${encodeURIComponent(msg)}`;

export const LANDING: Record<LandingDoc['key'], LandingDoc> = {
  web: {
    key: 'web',
    shape: 'browser',
    badge: 'Custom website development',
    title: 'Websites that turn visitors into paying customers',
    lead: 'We design and build ultra-fast, high-converting custom websites engineered for growing businesses. No generic templates — pure performance, Google PageSpeed 95+, and revenue-focused UX design.',
    whatsapp: wa('Hello Gatecode Team, I would like to discuss a new website development project.'),
    howLabel: 'How we build sites',
    services: {
      eyebrow: 'Dedicated web services',
      title: 'Website solutions built for maximum growth',
      sub: 'We specialize strictly in web design and development. From custom corporate sites to e-commerce, every page is built for speed, SEO ranking, and conversion.',
      items: [
        { title: 'Business Websites', desc: 'Bespoke corporate websites engineered to establish authority, present services clearly, and turn traffic into high-value client leads.' },
        { title: 'E-Commerce Websites', desc: 'High-converting storefronts built with seamless inventory navigation, fast checkout flows, and frictionless payment processing.' },
        { title: 'Website Redesign', desc: 'Transform slow, outdated sites into modern, high-speed growth engines with overhauled UX, zero SEO loss, and instant mobile responsiveness.' },
        { title: 'Landing Pages', desc: 'Single-purpose marketing pages built specifically for ad campaigns, product launches, and lead capture with distraction-free user flows.' },
        { title: 'SEO & Performance', desc: 'Lighthouse 95+ speed optimization, clean semantic HTML schema, asset compression, and technical SEO structure for top Google rankings.' },
        { title: 'Website Maintenance', desc: 'Proactive 24/7 uptime monitoring, security updates, daily backups, cloud hosting management, and ongoing monthly content updates.' },
      ],
    },
    process: {
      eyebrow: 'Our process',
      title: 'Our 4-step high-performance process',
      sub: 'We follow a streamlined, outcome-driven process to design, code, and deploy websites that outperform your competition.',
      steps: [
        { title: 'Strategy & Funnel Mapping', desc: 'We analyze your target market, user search intent, and customer journey to build a site map tailored for high lead conversion.' },
        { title: 'Custom UI/UX Prototyping', desc: 'Bespoke visual design built around your brand identity. Zero generic page builders or clunky pre-made themes.' },
        { title: 'Sub-Second Web Coding', desc: 'Hand-crafted code built on modern web standards (Next.js/HTML5) delivering lightning 0.4s load times and 98+ PageSpeed scores.' },
        { title: 'SEO Schema & Launch', desc: 'Rigorous Core Web Vitals audit, full technical SEO tagging, mobile QA testing, and seamless cloud server deployment with zero downtime.' },
      ],
    },
    compare: {
      title: 'Why custom web wins over generic templates',
      sub: 'See how our custom-engineered websites stack up against standard off-the-shelf templates.',
      them: 'Generic template',
      rows: [
        ['Page Load Speed', '3.8s - Heavy & Slow', '0.4s - Ultra Fast'],
        ['Google PageSpeed Score', '42/100 (Red Zone)', '98-100/100 (Green Zone)'],
        ['SEO & Search Indexing', 'Bloated Code / Poor Schema', 'Clean Semantic SEO Architecture'],
        ['Mobile User Experience', 'Clunky Layout Shifts', 'Pixel-Perfect Touch Responsive'],
        ['Average Lead Conversion', '1.1% Average Lead Rate', '4.2% High Conversion Rate'],
      ],
    },
    contact: {
      title: 'Ready to build a high-performing website?',
      sub: 'Get an immediate estimate & project scope. Fill out the form below or contact our team directly.',
      reach: 'Have a new project requirement or an existing site that needs a performance boost? We are here to help.',
    },
    service: {
      name: 'Custom Website Development',
      type: 'Website Development',
      description: 'Ultra-fast, high-converting custom websites, e-commerce stores, landing pages and website redesigns for growing businesses.',
    },
  },
  app: {
    key: 'app',
    shape: 'phone',
    badge: 'Custom iOS & Android mobile apps',
    title: 'Mobile apps engineered for high scale & engagement',
    lead: 'We design and develop native iOS, Android, and cross-platform Flutter/React Native mobile applications. Built for 60fps fluid performance, offline data sync, and smooth App Store approval.',
    whatsapp: wa('Hello Gatecode Team, I would like to discuss a mobile app development project.'),
    howLabel: 'How we build apps',
    services: {
      eyebrow: 'Mobile engineering services',
      title: 'Full-lifecycle app solutions',
      sub: 'From initial product architecture to app store deployment, we build high-performing mobile apps tailored for iOS & Android.',
      items: [
        { title: 'iOS Native Apps', desc: 'Swift & SwiftUI native iOS apps engineered for Apple ecosystem integration, Face ID, Apple Pay, and iPad optimization.' },
        { title: 'Android Native Apps', desc: 'Kotlin native Android applications optimized for hardware acceleration, background services, and diverse screen sizes.' },
        { title: 'Cross-Platform Apps', desc: 'Single codebase cross-platform apps built with React Native or Flutter, delivering 95%+ code sharing without speed compromises.' },
        { title: 'App UI/UX Engineering', desc: 'Intuitive touch-first mobile interfaces, custom gesture controls, dark mode support, and micro-interaction animations.' },
        { title: 'Enterprise App Modernization', desc: 'Refactor legacy mobile apps with modern architecture, offline database caching, biometric security, and fast API integration.' },
        { title: 'App Store Care & Security', desc: 'Apple App Store & Google Play Store publishing, push notification setup, security encryption, and crash monitoring.' },
      ],
    },
    process: {
      eyebrow: 'Our mobile workflow',
      title: 'Our 4-step app development process',
      sub: 'A disciplined, agile app development process built for high performance and smooth App Store publishing.',
      steps: [
        { title: 'Architecture & Wireframing', desc: 'Mapping app navigation, offline storage strategy, API endpoints, and touch UX wireframes.' },
        { title: 'Interactive UI Design', desc: 'Crafting pixel-perfect mobile screens, gesture interactions, and branded micro-animations.' },
        { title: 'Native App Coding', desc: 'Coding clean, modular Swift/Kotlin or Flutter/React Native components with push notification logic.' },
        { title: 'App Store QA & Launch', desc: 'Simultaneous iOS & Android device testing, security auditing, and store publishing.' },
      ],
    },
    compare: {
      title: 'Native & modern app tech vs outdated web views',
      sub: 'Compare our engineered mobile app standards with sluggish web wrapper apps.',
      them: 'Web-view wrapper',
      rows: [
        ['App Frame Rate', '24-30 FPS Laggy Scroll', '60-120 FPS Fluid Native Motion'],
        ['Offline Capability', 'Breaks Without Internet', 'Full Offline Sync & SQLite DB'],
        ['App Store Approval', 'High Rejection Risk', 'Built to Store Review Guidelines'],
        ['Biometric & Push Features', 'Limited Device Hardware Access', 'Face ID, Push Notifications & GPS'],
      ],
    },
    contact: {
      title: 'Ready to launch a high-scale mobile app?',
      sub: 'Skip long inquiry forms. Talk directly with our senior mobile app architect on WhatsApp or phone.',
      reach: 'From MVP prototypes to million-user mobile platforms, our engineers are ready to build.',
    },
    service: {
      name: 'Mobile App Development',
      type: 'Mobile Application Development',
      description: 'Native iOS, Android and cross-platform Flutter / React Native app development, from architecture to App Store and Play Store launch.',
    },
  },
  crm: {
    key: 'crm',
    shape: 'hub',
    badge: 'Custom CRM & enterprise software',
    title: 'Enterprise software built around your business workflow',
    lead: 'We engineer custom CRM systems, ERP platforms, and bespoke enterprise software that replace generic SaaS tools. 100% tailored to your data, workflows, and team — zero bloat, full control.',
    whatsapp: wa('Hello Gatecode Team, I would like to discuss a custom CRM / enterprise software project.'),
    howLabel: 'How we build software',
    services: {
      eyebrow: 'Enterprise software services',
      title: 'Custom systems built for operational efficiency',
      sub: 'We build enterprise-grade software that replaces fragmented SaaS subscriptions with a single, unified system — tailored entirely to your business logic and data structure.',
      items: [
        { title: 'Custom CRM Systems', desc: 'Full-featured customer relationship management platforms with pipeline management, automated follow-ups, lead scoring, and territory assignment — designed around your sales cycle.' },
        { title: 'ERP & Inventory Software', desc: 'Integrated enterprise resource planning with stock control, multi-location warehouse management, purchase order automation, and real-time financial tracking.' },
        { title: 'Business Process Automation', desc: 'Eliminate manual workflows with intelligent automation for approvals, notifications, document generation, task routing, and multi-step process triggers.' },
        { title: 'Analytics & BI Dashboards', desc: 'Interactive business intelligence dashboards with real-time KPI tracking, custom reports, revenue forecasting, and drill-down data visualization built for decision makers.' },
        { title: 'API & Third-Party Integration', desc: 'Connect your custom software with payment gateways, WhatsApp Business API, accounting tools like Tally/Zoho, logistics APIs, and existing enterprise systems.' },
        { title: 'Enterprise Security & Hosting', desc: 'Role-based access control, end-to-end data encryption, audit trail logging, GDPR compliance, automated daily backups, and SLA-backed cloud infrastructure.' },
      ],
    },
    process: {
      eyebrow: 'How we engineer enterprise solutions',
      title: 'Our 4-step enterprise software delivery',
      sub: 'A battle-tested agile delivery process designed for complex enterprise requirements and zero-downtime production launches.',
      steps: [
        { title: 'Discovery & Process Mapping', desc: 'Deep-dive into your current workflows, team structure, and data flows to architect a system that mirrors and improves your actual operations.' },
        { title: 'Data Modeling & UI Design', desc: 'Custom database schema design, entity-relationship modeling, and pixel-perfect enterprise UI design approved by your team before a single line of code is written.' },
        { title: 'Agile Engineering Sprints', desc: '2-week sprint cycles with live demos after each sprint, ensuring full transparency, predictable delivery, and zero scope surprise at project end.' },
        { title: 'Deployment, Training & Support', desc: 'Zero-downtime production deployment, live team training sessions, documentation, and ongoing maintenance SLA with a dedicated support engineer.' },
      ],
    },
    compare: {
      title: 'Custom software vs off-the-shelf SaaS products',
      sub: 'See how a purpose-built solution compares to generic, one-size-fits-all SaaS subscriptions.',
      them: 'Off-the-shelf SaaS',
      rows: [
        ['Data Ownership & Control', "Locked In Vendor's Servers", '100% Your Data, Your Servers'],
        ['Feature Customization', 'Fixed Modules, No Flexibility', 'Every Feature Built To Spec'],
        ['Monthly SaaS Licensing Cost', '₹50K–₹2L/month Forever', 'One-Time Build Cost, Zero Recurring'],
        ['Workflow & Process Match', 'Adapt Your Business to Software', 'Software Adapts to Your Business'],
        ['Integration & API Access', 'Limited Premium Add-Ons Required', 'Native Integrations to Any System'],
      ],
    },
    contact: {
      title: 'Ready to build a custom software system?',
      sub: 'Skip long inquiry forms. Talk directly with our senior software architect on WhatsApp or phone — get a free scope assessment.',
      reach: 'From single-module CRM tools to full enterprise ERP platforms — we have built it all and can build yours.',
    },
    service: {
      name: 'Custom CRM & Enterprise Software Development',
      type: 'Custom Software Development',
      description: 'Custom CRM systems, ERP and inventory software, business process automation, BI dashboards and API integrations built around your workflow.',
    },
  },
  banking: {
    key: 'banking',
    shape: 'shield',
    badge: 'Technology & connected banking',
    title: 'Powering banks & NBFCs with next-gen tech infrastructure',
    lead: 'We build custom core banking systems, digital lending platforms, payment gateway integrations, and connected financial APIs for banks, NBFCs, fintechs, and cooperative societies — RBI-compliant and secure.',
    whatsapp: wa('Hello Gatecode Team, I would like to discuss a technology / connected banking services project.'),
    howLabel: 'See how we build',
    segments: {
      title: 'Built for financial institutions across India',
      items: ['Cooperative Banks', 'NBFCs', 'Fintech Startups', 'Microfinance Institutions', 'Digital Lending Platforms', 'Payment Aggregators'],
    },
    services: {
      eyebrow: 'Banking technology services',
      title: 'End-to-end financial technology solutions',
      sub: 'From core banking modernization to real-time connected APIs, we engineer secure financial technology infrastructure purpose-built for Indian banking regulations and high-volume transaction environments.',
      items: [
        { title: 'Core Banking System', desc: 'Custom-built core banking platforms for cooperative banks, NBFCs, and microfinance institutions — covering account management, loan origination, GL ledger, and daily batch processing.' },
        { title: 'Connected Banking APIs', desc: 'NPCI-standard API integration for UPI, NACH, IMPS, NEFT, RTGS, and Aadhaar eKYC. Connect your banking stack to national payment infrastructure with real-time settlement handling.' },
        { title: 'Digital Lending Platform', desc: 'End-to-end digital loan origination systems with bureau integrations (CIBIL, Experian), automated credit scoring, e-sign via Aadhaar, and real-time disbursement workflows.' },
        { title: 'KYC & Compliance Tech', desc: 'Automated Aadhaar OTP eKYC, Video KYC (V-KYC), PAN validation, and AML/CFT monitoring dashboards, with RBI KYC Master Direction requirements built into your onboarding flow.' },
        { title: 'Banking Analytics & MIS', desc: 'Real-time MIS dashboards, RBI regulatory reporting (Basel III, CRAR), branch-wise portfolio analytics, NPA tracking, and automated month-end reporting for banking audits.' },
        { title: 'Legacy Banking Modernization', desc: 'Migrate legacy CBS (Finacle, BaNCS, Flexcube) to modern microservices architecture with zero-downtime data migration, API-first architecture, and cloud-native infrastructure.' },
      ],
    },
    extra: {
      eyebrow: 'Built-in regulatory compliance',
      title: 'Every system we build is compliance-first',
      items: [
        { title: 'RBI Guidelines', desc: 'IT Framework for Banks, IS Audit, Cybersecurity Policy' },
        { title: 'PCI-DSS', desc: 'Payment card industry data security standard compliance' },
        { title: 'KYC Master Direction', desc: 'Aadhaar eKYC, V-KYC, CERSAI, CKYCR integration' },
        { title: 'Data Localisation', desc: 'All payment data stored in India — RBI data residency compliant' },
      ],
    },
    process: {
      eyebrow: 'Our delivery process',
      title: '4-phase compliant delivery process',
      sub: 'A specialized delivery framework designed for the strict regulatory, security, and data requirements of financial institutions.',
      steps: [
        { title: 'Banking Audit & Gap Analysis', desc: 'In-depth review of your existing CBS, IT infrastructure, API dependencies, and regulatory compliance gaps before any code is written.' },
        { title: 'Architecture & Security Design', desc: 'Design a multi-tier, encrypted system architecture with HSM key management, role-based access, audit trail, and disaster recovery plan approved by your IT committee.' },
        { title: 'Secure Agile Development', desc: '2-week sprints with dedicated UAT environments, end-to-end encryption, penetration testing, and VAPT audit at each phase milestone.' },
        { title: 'Parallel Run & Go-Live', desc: 'Zero-downtime parallel run migration, staff training, RBI IS Audit documentation package, and 24/7 critical support SLA post-launch.' },
      ],
    },
    compare: {
      title: 'Custom banking tech vs off-the-shelf core banking software',
      sub: 'Why NBFCs and cooperative banks choose purpose-built solutions over generic CBS packages.',
      them: 'Off-the-shelf CBS',
      rows: [
        ['Regulatory Customization', 'Generic modules, slow RBI updates', 'Built to your exact RBI circular'],
        ['NPCI / UPI Integration', 'Expensive licensed middleware', 'Direct NPCI API — zero middleman'],
        ['Licensing Cost', '₹20L–₹2Cr/year per module', 'One-time build, no recurring license'],
        ['Data Ownership', 'Vendor-hosted, data lock-in risk', 'Your servers, your 100% data control'],
        ['Custom Loan Products', 'Restricted to vendor product catalogue', 'Any product, any interest model'],
      ],
    },
    contact: {
      title: 'Ready to modernize your financial infrastructure?',
      sub: 'Talk directly to our banking technology architect — get a free compliance gap assessment and project roadmap.',
      reach: 'Whether you are an NBFC, cooperative bank, microfinance institution, or fintech startup — we deliver banking tech at every scale.',
    },
    service: {
      name: 'Technology & Connected Banking Solutions',
      type: 'Banking Software Development',
      description: 'Custom core banking systems, connected banking APIs (UPI, NACH, IMPS), digital lending platforms and KYC compliance technology for banks, NBFCs and fintechs.',
    },
  },
};
