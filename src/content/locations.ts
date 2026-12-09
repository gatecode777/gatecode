/**
 * City pages (/locations/*). Each page is written for its city: local industries,
 * what businesses there ask for, and how we work with them. Rules (see the SEO playbook):
 *  - our only office is in Jaipur; never invent an address in another city
 *  - every page must stay at least ~60% unique (no name-swapped copies)
 *  - add named clients under `clients` only with the client's permission
 */
import type { ShapeName } from '@/components/frontend/Flow/smokeShapes';

export type CityService = { title: string; href: string; desc: string; points: string[] };

export type CityDoc = {
  slug: string;
  name: string;
  region: string;
  shape: ShapeName;
  isHq?: boolean;
  meta: { title: string; description: string; keywords: string[] };
  hero: { eyebrow: string; title: string; lead: string };
  intro: { title: string; paras: string[] };
  services: { title: string; sub: string; items: CityService[] };
  industries: { title: string; sub: string; items: { title: string; desc: string }[] };
  meet: { title: string; paras: string[]; listTitle: string; list: string[] };
  steps: { title: string; items: { title: string; desc: string }[] };
  faqs: { question: string; answer: string }[];
  /** Named clients in this city, added only with permission. */
  clients?: string[];
};

const SW = '/services/software-development';
const WEB = '/services/web-development';
const APP = '/services/mobile-app-development';
const UX = '/services/ui-ux-design';
const DM = '/services/digital-marketing';

export const CITIES: CityDoc[] = [
  /* ------------------------------------------------------------------ JAIPUR */
  {
    slug: 'jaipur',
    name: 'Jaipur',
    region: 'Rajasthan',
    shape: 'palace',
    isHq: true,
    meta: {
      title: 'IT Company in Jaipur | Software, Web & App Development | Gatecode',
      description:
        'Gatecode Technologies is an IT company in Mansarovar, Jaipur. Custom software, websites, mobile apps and digital marketing for Jaipur and Rajasthan businesses. Visit our office or call +91 85028 88838.',
      keywords: [
        'it company in jaipur',
        'software development company in jaipur',
        'website development company jaipur',
        'app development company jaipur',
        'web design jaipur',
        'software company mansarovar jaipur',
        'digital marketing agency jaipur',
      ],
    },
    hero: {
      eyebrow: 'Jaipur · our home office',
      title: 'IT company in Jaipur for software, web & app development',
      lead: 'Gatecode Technologies is based in Mansarovar, Jaipur. We build custom software, websites and mobile apps for Jaipur businesses — and you can walk into our office to talk it through.',
    },
    intro: {
      title: 'Built in Jaipur, for the way Jaipur does business.',
      paras: [
        'Jaipur runs on businesses that mix tradition with trade: jewellers and gem exporters, heritage hotels, handicraft and textile houses, coaching institutes, real-estate developers and a fast-growing set of manufacturers around Sitapura and Mahindra World City. Most of them now sell, book and hire online — and most have outgrown spreadsheets, WhatsApp groups and template websites.',
        'That is the work we do every day from our office at 412, Sumer Nagar, Mansarovar: [software that replaces manual processes](/services/software-development), [websites that bring in enquiries](/services/web-development), and [mobile apps](/services/mobile-app-development) your customers actually keep. Because we are local, we can sit with your team, see how orders, stock or bookings really move, and build around that.',
      ],
    },
    services: {
      title: 'What we build for Jaipur businesses',
      sub: 'Technology first, with design, marketing and back-office support when you need them.',
      items: [
        {
          title: 'Custom software & ERP',
          href: SW,
          desc: 'Order, stock, production and billing systems for Jaipur manufacturers, exporters and traders — GST-ready and built around how your team already works.',
          points: ['Inventory & order management', 'Export documentation workflows', 'CRM for real-estate and education leads', 'Tally / Zoho integration'],
        },
        {
          title: 'Website development',
          href: WEB,
          desc: 'Fast, search-friendly websites and catalogues for jewellers, hotels and handicraft brands, including e-commerce and international payments.',
          points: ['E-commerce & export catalogues', 'Hotel and tour booking sites', 'Hindi and English content', 'Core Web Vitals and technical SEO'],
        },
        {
          title: 'Mobile apps',
          href: APP,
          desc: 'Android and iOS apps for customer ordering, field sales, student portals and staff attendance.',
          points: ['Field-sales and dealer apps', 'Coaching and student apps', 'Booking and loyalty apps', 'Play Store / App Store publishing'],
        },
        {
          title: 'Digital marketing & local SEO',
          href: DM,
          desc: 'Rank for “near me” and Jaipur searches, manage your Google Business Profile and run ads that bring in calls, not just clicks.',
          points: ['Local SEO and Google Maps', 'Google & Meta ads', 'Social media for brands', 'Lead tracking'],
        },
      ],
    },
    industries: {
      title: 'Industries we know in Jaipur',
      sub: 'The businesses that make up the city — and the software each of them tends to need.',
      items: [
        { title: 'Gems & jewellery', desc: 'Catalogue sites, B2B ordering portals and stock tracking for showrooms and exporters.' },
        { title: 'Hotels & heritage tourism', desc: 'Direct-booking websites, tour packages and guest messaging that reduce OTA commissions.' },
        { title: 'Handicrafts, textiles & exports', desc: 'Export-ready e-commerce, buyer catalogues and order-to-dispatch tracking.' },
        { title: 'Education & coaching', desc: 'Admissions CRMs, student apps, fee collection and test portals.' },
        { title: 'Real estate & construction', desc: 'Project microsites, lead CRMs and channel-partner portals.' },
        { title: 'Manufacturing', desc: 'Production, inventory and dispatch software for units in Sitapura, VKI and Mahindra World City.' },
      ],
    },
    meet: {
      title: 'Meet us at the office, or we come to you.',
      paras: [
        'Our team works from Mansarovar. Drop in during office hours, or we visit you anywhere in the city — C-Scheme, Malviya Nagar, Vaishali Nagar, Jagatpura, Sitapura or Mahindra World City.',
        'We also work with businesses across Rajasthan — Jodhpur, Udaipur, Kota, Ajmer and Bikaner — over video calls, with visits for kick-offs and handovers.',
      ],
      listTitle: 'Working with us in Jaipur',
      list: [
        'Office: 412, Sumer Nagar, Mansarovar, Jaipur, Rajasthan 302020',
        'Mon – Fri 9:00 AM – 6:00 PM, Sat 10:00 AM – 2:00 PM',
        'On-site discovery workshops at your premises',
        'Hindi and English, whichever your team prefers',
        'Local support after launch',
      ],
    },
    steps: {
      title: 'How a Jaipur project runs',
      items: [
        { title: 'Visit or call', desc: 'Come to the office or book a call. We listen first and ask how the work happens today.' },
        { title: 'On-site discovery', desc: 'We spend time with the people who will use the system and map the real process.' },
        { title: 'Fixed proposal', desc: 'Scope, timeline and a fixed quote in writing before any work starts.' },
        { title: 'Build with demos', desc: 'Working software every sprint, reviewed together in person or on screen.' },
        { title: 'Launch & support', desc: 'Training for your team and a local support line after go-live.' },
      ],
    },
    faqs: [
      {
        question: 'Where is Gatecode Technologies located in Jaipur?',
        answer: 'Our office is at 412, Sumer Nagar, Mansarovar, Jaipur, Rajasthan 302020. You are welcome to visit during office hours — Monday to Friday 9 AM to 6 PM and Saturday 10 AM to 2 PM.',
      },
      {
        question: 'Do you build websites and software for small businesses in Jaipur?',
        answer: 'Yes. We work with shops, clinics, coaching institutes and family businesses as well as larger manufacturers and exporters, and scale the scope to your budget.',
      },
      {
        question: 'How much does custom software cost in Jaipur?',
        answer: 'It depends on scope. Custom software projects usually fall between INR 1.5 lakh and INR 15 lakh or more. After a free consultation we send a fixed written quote, so the price does not change halfway through.',
      },
      {
        question: 'Can you help my Jaipur business rank on Google Maps?',
        answer: 'Yes. Our [SEO team](/services/digital-marketing/seo) sets up and optimises your Google Business Profile, local citations and location pages so you show up for Jaipur and “near me” searches.',
      },
      {
        question: 'Do you work with businesses elsewhere in Rajasthan?',
        answer: 'Yes. We work with clients in Jodhpur, Udaipur, Kota, Ajmer and other cities over video calls, and travel for kick-off meetings and handovers.',
      },
    ],
  },

  /* ------------------------------------------------------------------- DELHI */
  {
    slug: 'delhi',
    name: 'Delhi',
    region: 'Delhi NCR',
    shape: 'gate',
    meta: {
      title: 'Software Development Company for Delhi Businesses | Gatecode',
      description:
        'Custom software, websites and mobile apps for Delhi businesses — wholesale, education, healthcare and D2C. Built by our Jaipur team, with meetings in Delhi by appointment.',
      keywords: [
        'software development company delhi',
        'website development company in delhi',
        'app development company delhi',
        'custom software delhi',
        'web design company delhi',
        'it services delhi ncr',
      ],
    },
    hero: {
      eyebrow: 'Delhi · served from Jaipur',
      title: 'Software development for Delhi businesses',
      lead: 'Custom software, websites and apps for Delhi companies — built by our team in Jaipur, about an hour away by air, with meetings in Delhi whenever you need them.',
    },
    intro: {
      title: 'Delhi trades, teaches and treats at scale. The software should keep up.',
      paras: [
        'Few cities move as much stock as Delhi. Wholesale markets like Sadar Bazaar, Chandni Chowk and Karol Bagh supply half of North India; industrial areas in Okhla, Naraina, Bawana and Narela make and pack it; schools, coaching centres and hospitals serve millions every day. Many of these businesses still run on phone orders, paper registers and a website that has not changed in years.',
        'We help Delhi businesses replace that with [B2B ordering portals](/services/software-development), [fast websites](/services/web-development) and [apps](/services/mobile-app-development) their customers and staff can use without training. Our engineers are in Jaipur, which keeps our rates sensible; our project leads travel to Delhi for workshops, reviews and launches.',
      ],
    },
    services: {
      title: 'What Delhi clients ask us for',
      sub: 'Most Delhi projects start with one of these. We handle design, build, hosting and support.',
      items: [
        {
          title: 'B2B ordering & distribution software',
          href: SW,
          desc: 'Let retailers and dealers order online, see live stock and pay outstanding dues — instead of calling your counter.',
          points: ['Dealer and retailer portals', 'Live stock and price lists', 'GST invoicing and e-way bills', 'Outstanding and credit tracking'],
        },
        {
          title: 'Websites that win search traffic',
          href: WEB,
          desc: 'Fast, well-structured sites for clinics, schools, consultants and brands competing in one of India’s most crowded search markets.',
          points: ['Next.js and WordPress builds', 'Area-wise landing pages', 'Schema markup and Core Web Vitals', 'Enquiry tracking'],
        },
        {
          title: 'Apps for schools, clinics and services',
          href: APP,
          desc: 'Parent and student apps, appointment booking, home-service scheduling and staff apps.',
          points: ['Android and iOS', 'Payments and reminders', 'Admin dashboards', 'Hindi / English'],
        },
        {
          title: 'Performance marketing',
          href: DM,
          desc: 'Search and social campaigns aimed at enquiries you can measure — with landing pages built to convert.',
          points: ['Google Ads and Meta ads', 'Landing pages', 'Local SEO across Delhi NCR', 'Monthly reporting'],
        },
      ],
    },
    industries: {
      title: 'Delhi industries we build for',
      sub: 'Different parts of the city, different problems.',
      items: [
        { title: 'Wholesale & trading', desc: 'Dealer apps, price lists and credit control for distributors in Sadar Bazaar, Chandni Chowk and Karol Bagh.' },
        { title: 'Education & coaching', desc: 'Admissions CRMs, fee collection, online tests and parent apps for schools and institutes.' },
        { title: 'Healthcare & clinics', desc: 'Appointment booking, patient reminders and clinic websites that rank locally.' },
        { title: 'D2C & retail brands', desc: 'Shopify and custom stores, product feeds and marketing automation.' },
        { title: 'Manufacturing', desc: 'Order, production and dispatch tracking for units in Okhla, Naraina, Bawana and Narela.' },
        { title: 'Professional services', desc: 'Client portals, document workflows and websites for CA firms, law firms and consultants.' },
      ],
    },
    meet: {
      title: 'A Jaipur team, a short trip from Delhi.',
      paras: [
        'We do not have a Delhi office, and we will not pretend to. What we do have is a team that works your hours, speaks your language, and is roughly an hour’s flight or a few hours’ drive along NH48 away.',
        'Day to day, work runs on video calls, a shared project board and a demo every sprint. For kick-off workshops, important reviews and launch days, our project lead comes to you — Connaught Place, Nehru Place, Okhla or wherever your team sits. For longer engagements we can station team members on-site.',
      ],
      listTitle: 'How we work with Delhi clients',
      list: [
        'In-person meetings in Delhi by appointment',
        'Same time zone, Hindi and English',
        'Weekly progress calls and sprint demos',
        'On-site team members for long engagements',
        'Jaipur rates for Delhi-quality work',
      ],
    },
    steps: {
      title: 'From first call to launch',
      items: [
        { title: 'Intro call', desc: 'A 30-minute call to understand what you need and whether we are the right fit.' },
        { title: 'Workshop in Delhi', desc: 'For larger projects, we come to your office to map the process with your team.' },
        { title: 'Proposal', desc: 'A written scope, timeline and fixed quote.' },
        { title: 'Build & demo', desc: 'Two-week sprints with a live demo at the end of each.' },
        { title: 'Launch & support', desc: 'Go-live, staff training and an ongoing support plan.' },
      ],
    },
    faqs: [
      {
        question: 'Do you have an office in Delhi?',
        answer: 'No. Our office and engineering team are in Jaipur. We work with Delhi clients over video calls and visit Delhi for workshops, reviews and launches; for longer projects we can place team members on-site.',
      },
      {
        question: 'Can your team meet us in person in Delhi?',
        answer: 'Yes. Kick-off meetings and key reviews can happen at your office in Delhi. Jaipur is about an hour away by air, so we can usually schedule a visit within the week.',
      },
      {
        question: 'Do you build B2B ordering apps for wholesalers and distributors?',
        answer: 'Yes. Dealer and retailer ordering portals with live stock, price lists, GST invoicing and credit tracking are among the most common systems we build for trading businesses.',
      },
      {
        question: 'Is it risky to hire a development team outside Delhi?',
        answer: 'Not with the right process. You get a fixed scope, a demo every two weeks, access to the project board, an NDA on request and a single point of contact — so you always know where the project stands.',
      },
      {
        question: 'Can you help us rank in Delhi NCR searches?',
        answer: 'Yes. Our [SEO service](/services/digital-marketing/seo) covers technical SEO, area-wise landing pages and Google Business Profile optimisation for Delhi NCR.',
      },
    ],
  },

  /* ---------------------------------------------------------------- GURUGRAM */
  {
    slug: 'gurugram',
    name: 'Gurugram',
    region: 'Haryana · Delhi NCR',
    shape: 'towers',
    meta: {
      title: 'Software & App Development for Gurugram Companies | Gatecode',
      description:
        'Product engineering, web platforms, mobile apps and dedicated developers for Gurugram startups and enterprises. Jaipur-based team, on-site in Gurugram when you need us.',
      keywords: [
        'software development company gurugram',
        'app development company gurgaon',
        'website development gurugram',
        'hire developers gurugram',
        'saas development gurgaon',
        'mvp development gurugram',
      ],
    },
    hero: {
      eyebrow: 'Gurugram · served from Jaipur',
      title: 'Software & app development for Gurugram teams',
      lead: 'Product engineering, web platforms and mobile apps for Gurugram startups and enterprises — from a Jaipur team about four hours down NH48, on-site when it matters.',
    },
    intro: {
      title: 'Gurugram builds products. We help you ship them.',
      paras: [
        'From Cyber City and Golf Course Road to Udyog Vihar and the factories of Manesar, Gurugram is where a lot of India’s SaaS companies, fintechs, global capability centres and automotive suppliers sit. The work here is less about brochure websites and more about products: MVPs, dashboards, integrations and the internal tools teams rely on.',
        'We work as an extension of your product team — taking a feature, a module or a whole [MVP](/services/software-development/scalable-solutions) from spec to release, or adding [dedicated developers](/expertise/web-developers) who join your stand-ups. Engineering happens in Jaipur, which keeps costs down; we come to Gurugram for workshops and milestones.',
      ],
    },
    services: {
      title: 'How Gurugram teams use us',
      sub: 'Pick a delivery model — a fixed-scope project or developers who work inside your team.',
      items: [
        {
          title: 'MVP & product development',
          href: SW,
          desc: 'Take a product idea to a working, tested release — web app, mobile app and admin panel — with a clear scope and a demo every sprint.',
          points: ['Discovery and technical architecture', 'React / Next.js and Node.js', 'Cloud deployment and CI/CD', 'Analytics from day one'],
        },
        {
          title: 'Dedicated developers',
          href: '/expertise/javascript-developers',
          desc: 'Front-end, back-end and full-stack developers who work your hours, use your tools and report to your product owner.',
          points: ['JavaScript, React, Node.js', 'Mobile (Flutter / React Native)', 'UI/UX designers', 'Monthly engagement'],
        },
        {
          title: 'Integrations & internal tools',
          href: '/services/software-development/system-integration',
          desc: 'Connect CRMs, ERPs, payment gateways and data sources, and build the dashboards and admin tools your operations team needs.',
          points: ['REST and webhook integrations', 'CRM and ERP connectors', 'Reporting dashboards', 'Workflow automation'],
        },
        {
          title: 'UX for B2B products',
          href: UX,
          desc: 'Research, flows and interfaces that make complex products easier to learn and sell.',
          points: ['User research', 'Wireframes and prototypes', 'Design systems', 'Usability testing'],
        },
      ],
    },
    industries: {
      title: 'Who we work with in Gurugram',
      sub: 'The kinds of companies that make Gurugram what it is.',
      items: [
        { title: 'SaaS & startups', desc: 'MVPs, new modules and extra engineering capacity for product teams.' },
        { title: 'Fintech', desc: 'Onboarding flows, KYC integrations and secure dashboards. See our [banking technology](/technology-banking) work.' },
        { title: 'Enterprises & GCCs', desc: 'Internal tools, automation and reporting for corporate and shared-service teams.' },
        { title: 'Automotive & manufacturing', desc: 'Dealer portals, service apps and plant dashboards for Manesar and IMT suppliers.' },
        { title: 'Real estate', desc: 'Project sites, channel-partner portals and lead CRMs for developers.' },
        { title: 'Hospitality & F&B', desc: 'Ordering, loyalty and reservation apps for restaurant groups and hotels.' },
      ],
    },
    meet: {
      title: 'Remote by default, in the room when it counts.',
      paras: [
        'Our engineers are in Jaipur — roughly four hours from Gurugram by road on NH48, or a short flight to Delhi. Day to day we join your stand-ups, work in your tools and keep a shared board you can check any time.',
        'For discovery workshops, sprint reviews with stakeholders and launches, we come to your office in Gurugram. For longer engagements, team members can work on-site with you.',
      ],
      listTitle: 'What working together looks like',
      list: [
        'Your hours, your stand-ups, your tools (Jira, Slack, GitHub)',
        'Fixed-scope projects or monthly dedicated developers',
        'NDA on request before any detailed discussion',
        'Workshops and reviews at your Gurugram office',
        'On-site team members for long engagements',
      ],
    },
    steps: {
      title: 'How an engagement starts',
      items: [
        { title: 'Scoping call', desc: 'We go through your product, stack and timeline.' },
        { title: 'Technical discovery', desc: 'Architecture, estimates and risks — in a workshop at your office if you prefer.' },
        { title: 'Team & plan', desc: 'A named team, sprint plan and fixed quote or monthly rate.' },
        { title: 'Sprints', desc: 'Two-week sprints with demos, code reviews and release notes.' },
        { title: 'Release & scale', desc: 'Launch, monitoring and a support or scaling plan.' },
      ],
    },
    faqs: [
      {
        question: 'Can we hire dedicated developers who work with our in-house team?',
        answer: 'Yes. Our developers can join your stand-ups, work in your repositories and tools, and report to your product owner on a monthly engagement. See [hire JavaScript developers](/expertise/javascript-developers).',
      },
      {
        question: 'Do you have an office in Gurugram?',
        answer: 'No. Our team is based in Jaipur. We travel to Gurugram for workshops, reviews and launches, and can place team members on-site for longer engagements.',
      },
      {
        question: 'Do you sign an NDA before we share product details?',
        answer: 'Yes. We sign an NDA on request before any detailed discussion of your product or data.',
      },
      {
        question: 'Can you build an MVP for our startup?',
        answer: 'Yes. We scope the smallest version that proves your idea, then build the web or mobile app, admin panel and cloud setup in short sprints so you can put it in front of users quickly.',
      },
      {
        question: 'Can you integrate with tools we already use?',
        answer: 'Yes. We build [system integrations](/services/software-development/system-integration) with CRMs, ERPs, payment gateways, messaging APIs and internal databases.',
      },
    ],
  },

  /* ------------------------------------------------------------------ MUMBAI */
  {
    slug: 'mumbai',
    name: 'Mumbai',
    region: 'Maharashtra',
    shape: 'arch',
    meta: {
      title: 'Web, App & Software Development for Mumbai Companies | Gatecode',
      description:
        'Websites, mobile apps and custom software for Mumbai businesses in finance, media, logistics and D2C. Jaipur-based engineering team with meetings in Mumbai by appointment.',
      keywords: [
        'software development company mumbai',
        'website development company in mumbai',
        'app development company mumbai',
        'fintech software development mumbai',
        'ecommerce website development mumbai',
        'web design mumbai',
      ],
    },
    hero: {
      eyebrow: 'Mumbai · served from Jaipur',
      title: 'Web, app & software development for Mumbai companies',
      lead: 'Websites, apps and custom software for Mumbai businesses — engineered in Jaipur, under two hours away by air, with meetings in Mumbai by appointment.',
    },
    intro: {
      title: 'Mumbai moves money, media and freight. Software has to be fast and secure.',
      paras: [
        'Mumbai is India’s financial capital and much more: banks, NBFCs and brokers around BKC and Nariman Point; film, OTT and advertising houses in Andheri and Goregaon; shipping and logistics companies tied to JNPT; and a wave of D2C and fashion brands selling across the country.',
        'These businesses need software that is secure, quick under load and easy for customers to trust. We build [fintech dashboards and onboarding flows](/technology-banking), [high-performance websites](/services/web-development), [e-commerce stores](/expertise/e-commerce-cms) and [mobile apps](/services/mobile-app-development) — with engineering in Jaipur, which keeps costs well below typical Mumbai agency rates.',
      ],
    },
    services: {
      title: 'What we build for Mumbai businesses',
      sub: 'Four kinds of work make up most of our Mumbai projects.',
      items: [
        {
          title: 'Fintech & BFSI software',
          href: '/technology-banking',
          desc: 'Customer onboarding, KYC flows, loan and investment dashboards, and back-office tools for NBFCs, brokers and fintechs.',
          points: ['Digital onboarding and eKYC', 'Lending and collections workflows', 'Role-based access and audit trails', 'Reporting and MIS'],
        },
        {
          title: 'High-performance websites',
          href: WEB,
          desc: 'Brand, media and corporate websites that load fast on mobile networks and stay up when a campaign goes live.',
          points: ['Next.js with CDN caching', 'Headless CMS for editors', 'Core Web Vitals focus', 'Technical SEO'],
        },
        {
          title: 'E-commerce for D2C brands',
          href: '/expertise/e-commerce-cms',
          desc: 'Shopify and custom stores with fast checkout, Indian payment gateways and integrations with your logistics partners.',
          points: ['Shopify and WooCommerce', 'Razorpay and UPI checkout', 'Shipping and inventory sync', 'Conversion tracking'],
        },
        {
          title: 'Logistics & operations apps',
          href: APP,
          desc: 'Shipment tracking, driver and field apps, and dashboards for freight forwarders, CHAs and warehousing companies.',
          points: ['Live tracking', 'Proof of delivery', 'Customer portals', 'Operations dashboards'],
        },
      ],
    },
    industries: {
      title: 'Mumbai industries we serve',
      sub: 'Where most of our Mumbai conversations start.',
      items: [
        { title: 'Banking, NBFCs & fintech', desc: 'Onboarding, lending, collections and compliance-friendly reporting.' },
        { title: 'Media & entertainment', desc: 'Content sites, campaign microsites and production management tools.' },
        { title: 'Shipping & logistics', desc: 'Tracking, documentation and customer portals for forwarders and warehouses.' },
        { title: 'D2C & fashion', desc: 'Fast stores, product drops and marketing automation.' },
        { title: 'Real estate', desc: 'Project launches, virtual tours and channel-partner CRMs.' },
        { title: 'Pharma & healthcare', desc: 'Field-force apps, distributor portals and clinic websites.' },
      ],
    },
    meet: {
      title: 'Engineering in Jaipur, meetings in Mumbai.',
      paras: [
        'We are honest about it: our office is in Jaipur, not Mumbai. Mumbai is under two hours away by direct flight, and we schedule visits for discovery workshops, stakeholder reviews and launches — at BKC, Lower Parel, Andheri or wherever you are.',
        'In between, you get the same visibility you would from a team down the road: a project board you can open any time, a demo every sprint and a lead who answers the phone. For longer engagements we can station team members in Mumbai.',
      ],
      listTitle: 'What Mumbai clients get',
      list: [
        'Meetings in Mumbai by appointment',
        'Security-first builds for financial data',
        'Fixed scope and fixed quote',
        'Sprint demos and a shared project board',
        'Engineering costs well below Mumbai agency rates',
      ],
    },
    steps: {
      title: 'How a Mumbai project runs',
      items: [
        { title: 'Call', desc: 'A first conversation about goals, timelines and constraints like compliance.' },
        { title: 'Discovery', desc: 'Workshops — in Mumbai for larger projects — to agree scope and architecture.' },
        { title: 'Proposal', desc: 'Written scope, security approach, timeline and fixed quote.' },
        { title: 'Build', desc: 'Sprints with demos, code reviews and testing on real devices.' },
        { title: 'Go-live', desc: 'Launch, monitoring and an ongoing support plan.' },
      ],
    },
    faqs: [
      {
        question: 'Do you have an office in Mumbai?',
        answer: 'No. Our office and engineering team are in Jaipur. We meet Mumbai clients in person for workshops, reviews and launches, and work together over calls and a shared project board in between.',
      },
      {
        question: 'Do you build software for NBFCs and fintech companies?',
        answer: 'Yes. We build onboarding and KYC flows, lending and collections workflows, dashboards and integrations for financial companies. See our [technology and connected banking](/technology-banking) page for details.',
      },
      {
        question: 'Can you build an e-commerce store for our D2C brand?',
        answer: 'Yes. We build on Shopify, WooCommerce or a custom stack, with Indian payment gateways, shipping integrations and conversion tracking.',
      },
      {
        question: 'How do you keep financial and customer data secure?',
        answer: 'We use role-based access, encryption in transit and at rest, audit logs and secure hosting, and we sign an NDA on request before reviewing any of your data.',
      },
      {
        question: 'Why work with a team outside Mumbai?',
        answer: 'Cost and focus. Engineering from Jaipur costs considerably less than a Mumbai agency, while fixed scopes, sprint demos and in-person reviews keep the project fully visible to you.',
      },
    ],
  },

  /* -------------------------------------------------------------------- PUNE */
  {
    slug: 'pune',
    name: 'Pune',
    region: 'Maharashtra',
    shape: 'fort',
    meta: {
      title: 'Software Development & IT Services for Pune Businesses | Gatecode',
      description:
        'Custom software, dealer portals, web and mobile apps for Pune manufacturers, edtech and startups. Jaipur-based team with on-site visits to Pune when projects need them.',
      keywords: [
        'software development company pune',
        'it services pune',
        'website development company in pune',
        'app development company pune',
        'manufacturing software pune',
        'custom erp development pune',
      ],
    },
    hero: {
      eyebrow: 'Pune · served from Jaipur',
      title: 'Software development & IT services for Pune businesses',
      lead: 'Custom software, web and mobile apps for Pune companies — from our Jaipur team, a short flight away, with on-site visits when projects need them.',
    },
    intro: {
      title: 'Pune makes things and teaches people. Both need better software.',
      paras: [
        'Pune is two economies in one city. Around Chakan, Pimpri-Chinchwad, Ranjangaon and Talegaon sit automotive plants and hundreds of component and engineering suppliers. Around Hinjewadi, Kharadi and Magarpatta sit IT parks, startups and edtech companies — next to one of the largest student populations in the country.',
        'Manufacturers here need [dealer portals, service apps and production tracking](/services/software-development) that work on the shop floor. Education and startup teams need [web platforms](/services/web-development) and [apps](/services/mobile-app-development) that scale with their users. We build both, from Jaipur, and come to Pune for plant visits and workshops.',
      ],
    },
    services: {
      title: 'What we build for Pune companies',
      sub: 'Software for the plant floor, the dealer network and the classroom.',
      items: [
        {
          title: 'Manufacturing & dealer software',
          href: SW,
          desc: 'Order-to-dispatch tracking, dealer and distributor portals, warranty and service apps for engineering and auto-component companies.',
          points: ['Dealer ordering portals', 'Production and dispatch tracking', 'Warranty and service apps', 'ERP integration'],
        },
        {
          title: 'Edtech & learning platforms',
          href: WEB,
          desc: 'Course platforms, test portals, student and parent apps for institutes, colleges and edtech startups.',
          points: ['Course and test portals', 'Payments and subscriptions', 'Student and parent apps', 'Analytics dashboards'],
        },
        {
          title: 'Field & service apps',
          href: APP,
          desc: 'Android and iOS apps for service engineers, sales teams and site staff — with offline mode for poor connectivity.',
          points: ['Offline-first data sync', 'Photos, signatures and GPS', 'Job scheduling', 'Admin dashboards'],
        },
        {
          title: 'B2B websites & lead generation',
          href: DM,
          desc: 'Technical, export-ready websites and search campaigns that bring in enquiries from buyers in India and abroad.',
          points: ['Product catalogue sites', 'Technical SEO', 'Google Ads for B2B', 'Lead tracking'],
        },
      ],
    },
    industries: {
      title: 'Pune industries we work with',
      sub: 'Where our Pune projects usually come from.',
      items: [
        { title: 'Automotive & components', desc: 'Dealer, warranty and service systems for OEM suppliers in Chakan and Pimpri-Chinchwad.' },
        { title: 'Engineering & manufacturing', desc: 'Production tracking, quality records and dispatch for plants in Ranjangaon and Talegaon.' },
        { title: 'Education & edtech', desc: 'Course platforms, admissions CRMs and student apps.' },
        { title: 'IT & startups', desc: 'MVPs and extra engineering capacity for product teams in Hinjewadi and Kharadi.' },
        { title: 'Pharma & chemicals', desc: 'Distributor portals, field-force apps and compliance documentation workflows.' },
        { title: 'Real estate', desc: 'Project sites, CRMs and channel-partner portals for developers.' },
      ],
    },
    meet: {
      title: 'Built in Jaipur, tested on your shop floor.',
      paras: [
        'Our office is in Jaipur; we do not have one in Pune. For manufacturing projects we visit your plant to see the process before we design anything, and come back for training and go-live.',
        'Between visits we work over calls, a shared project board and sprint demos. For long engagements we can station team members in Pune so someone is always close to your users.',
      ],
      listTitle: 'Working with us from Pune',
      list: [
        'Plant and office visits for discovery and training',
        'Offline-capable apps for low-connectivity sites',
        'Fixed scope and fixed quote',
        'Sprint demos and a shared project board',
        'On-site team members for long engagements',
      ],
    },
    steps: {
      title: 'How a Pune project runs',
      items: [
        { title: 'Call', desc: 'We understand the problem and who will use the system.' },
        { title: 'Site visit', desc: 'For plant and field projects, we walk the process with your team.' },
        { title: 'Proposal', desc: 'Scope, timeline and a fixed quote in writing.' },
        { title: 'Build & pilot', desc: 'Sprints with demos, then a pilot with a small group of users.' },
        { title: 'Roll-out', desc: 'Training, go-live across sites and ongoing support.' },
      ],
    },
    faqs: [
      {
        question: 'Do you have an office in Pune?',
        answer: 'No. Our team is in Jaipur. We visit Pune for discovery, plant walk-throughs, training and launches, and can station team members on-site for longer projects.',
      },
      {
        question: 'Can you build software for manufacturing companies?',
        answer: 'Yes. We build dealer and distributor portals, order-to-dispatch tracking, warranty and service apps, and integrations with the ERP you already use.',
      },
      {
        question: 'Do your apps work where the internet is unreliable?',
        answer: 'Yes. For field and plant use we build offline-first apps that save data on the device and sync when a connection is available.',
      },
      {
        question: 'Do you build platforms for colleges and edtech startups?',
        answer: 'Yes. Course and test portals, admissions CRMs, payments and student or parent apps are all things we build.',
      },
      {
        question: 'How much does custom software cost?',
        answer: 'It depends on scope. Custom software projects usually fall between INR 1.5 lakh and INR 15 lakh or more. We send a fixed written quote after a free consultation.',
      },
    ],
  },
];

export function getCity(slug: string): CityDoc {
  const c = CITIES.find((x) => x.slug === slug);
  if (!c) throw new Error(`Unknown city: ${slug}`);
  return c;
}
