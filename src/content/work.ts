/**
 * Client work: one entry per client, with every service we provided for them.
 * Powers /portfolio, /case-study and /case-study/[slug]. Hardcoded on purpose
 * (moved out of MongoDB on 2026-12-11), so editing this file and deploying is
 * how work gets added or changed.
 *
 * Every fact comes from the client's own website, the user's description of
 * the work, our SEO reports, or the earlier database entries. Sources are
 * logged in /client-facts.md (outside the repo). Do not add metrics, quotes or
 * claims that are not backed by one of those.
 */
import { WORK_IMAGES, type WorkShots } from './work-images';

export type Service = 'Web development' | 'Software development' | 'Mobile app' | 'UI/UX design' | 'SEO' | 'Graphic design';

/** Order of the filter chips on /portfolio. */
export const SERVICES: Service[] = ['Web development', 'Software development', 'Mobile app', 'UI/UX design', 'SEO', 'Graphic design'];

export type Story = {
  intro: string;
  challenge: string;
  solution: string;
  featuresTitle: string;
  features: string[];
  /** Observable facts only (e.g. "Live at …"), never claims of impact. */
  results?: string[];
  tech?: string[];
  conclusion?: string;
};

export type Work = {
  /** Case-study URL slug; existing slugs must not change. */
  slug: string;
  name: string;
  /** One line, shown under the name everywhere. */
  tagline: string;
  /** Two or three sentences for cards and page summaries. */
  summary: string;
  sector: string;
  location?: string;
  services: Service[];
  /** Our scope in plain words, e.g. "Web app live, mobile app in development". */
  scope: string;
  url?: string;
  urlLabel?: string;
  /** The site allows being shown in an iframe (checked 2026-12-11). */
  embeddable?: boolean;
  /** Short honest note shown with the work, e.g. who designed the site we do SEO for. */
  note?: string;
  shots: WorkShots;
  story?: Story;
  /** Page title and meta description kept from the earlier database entry (do not change without asking). */
  meta?: { title: string; description: string };
};

const w = (slug: keyof typeof WORK_IMAGES) => WORK_IMAGES[slug];

export const WORK: Work[] = [
  {
    slug: 'valnqix',
    meta: { title: 'Valnqix', description: 'Valnqix case study: a B2B marketplace for IT hardware, built from scratch by Gatecode Technologies.' },
    name: 'Valnqix',
    tagline: 'A B2B marketplace for IT hardware, built from scratch',
    summary:
      'Valnqix is a B2B marketplace for IT hardware and electronics, run by RHST E-Commerce Pvt. Ltd. Business buyers use it to find verified suppliers across India, post their requirements and collect quotations.',
    sector: 'B2B marketplace, IT hardware',
    location: 'Jaipur and Noida',
    services: ['Web development'],
    scope: 'Full B2B marketplace, built from scratch',
    url: 'https://www.valnqix.com/',
    urlLabel: 'valnqix.com',
    embeddable: true,
    shots: w('valnqix'),
    story: {
      intro:
        'Valnqix sells IT hardware to businesses: laptops and computers, storage, televisions, cameras, speakers, keyboards and mice, and gaming gear. Buyers come to it for bulk orders, not single purchases. Valnqix also offers IT services such as installation, repair and maintenance, AMC and cloud services.',
      challenge:
        'A business buying hardware in bulk usually asks several dealers for prices, one by one. Valnqix wanted one place where a buyer could see verified suppliers from different cities, compare their prices for the same product, and ask for a quote without paying a middleman.',
      solution:
        "We built the whole marketplace from scratch. Each product page lists the suppliers who sell that product, with their price and city, and an Enquiry button next to each one. Buyers who can't find what they need can post a requirement and receive quotations. A supplier directory groups suppliers by category. The same platform also sells Valnqix's own IT services and runs a blog.",
      featuresTitle: 'Key features',
      features: [
        'Product catalogue by category, from laptops to storage devices',
        'Several verified suppliers per product, each with price and city',
        '"Post Requirement" flow for buyers to collect quotations',
        'Supplier directory by category',
        'Enquiry button on every supplier listing',
        'Sections for featured suppliers, latest products, verified quotations and bulk deals',
        'Buyer accounts, wishlist and checkout',
        'Service pages for IT support, installation, repair, AMC and cloud',
        'Blog',
      ],
      results: ['Marketplace live at valnqix.com', 'Buyers can post requirements and send enquiries to suppliers on the live site'],
      conclusion: 'Valnqix now has its own marketplace where business buyers find IT hardware suppliers, compare prices and request quotes.',
    },
  },
  {
    slug: 'finoxis',
    meta: { title: 'Finoxis', description: 'Finoxis case study: a wholesale B2B marketplace for Indian manufacturers and buyers, built by Gatecode Technologies.' },
    name: 'Finoxis',
    tagline: 'A wholesale B2B marketplace for Indian manufacturers and buyers',
    summary:
      'Finoxis is a B2B wholesale marketplace run by Finoxis Technologies Pvt. Ltd., Jaipur. It connects wholesale buyers with Indian manufacturers, wholesalers and exporters in more than twenty product categories.',
    sector: 'B2B marketplace, wholesale',
    location: 'Jaipur',
    services: ['Web development'],
    scope: 'Full B2B marketplace, built from scratch',
    url: 'https://www.finoxis.org/',
    urlLabel: 'finoxis.org',
    embeddable: true,
    shots: w('finoxis'),
    story: {
      intro:
        'Finoxis covers a wide spread of trade. Clothing, footwear, jewellery, kitchen and dining, home decor, automotive, toys and stationery, beauty, groceries and industrial supplies all sit on the same platform. The people using it are retailers and resellers buying in bulk, and manufacturers who want those buyers to find them.',
      challenge:
        'A marketplace with this many categories has two jobs at once. Buyers need to search across thousands of products and reach the right manufacturer quickly. Suppliers need to show who they are, such as an OEM manufacturer or a wholesale distributor, and what they make. Both sides also need rules for when a deal goes wrong.',
      solution:
        'We built Finoxis from scratch as a full B2B marketplace. A search bar on every page finds products by name, category or manufacturer. The homepage puts a short buying-requirement form first: a buyer types the product and a mobile number, and verified suppliers contact them. Supplier profiles show the business type, city and catalogue, so a buyer can judge a supplier before sending an enquiry. The site also carries a supplier code of conduct, a buyer dispute policy and a grievance page.',
      featuresTitle: 'Key features',
      features: [
        'Search by product name, category or manufacturer',
        'Two-field buying requirement form on the homepage',
        'Products directory across more than twenty categories',
        'Verified supplier directory showing business type, city and catalogue',
        '"Send Enquiry" on each product',
        'Trending products and wholesale deals on the homepage',
        'Separate registration and login',
        'Supplier code of conduct, buyer dispute policy and trade grievance pages',
      ],
      results: ['Marketplace live at finoxis.org', 'Buyers can post requirements and send enquiries on the live site'],
      conclusion:
        'Finoxis gives wholesale buyers and Indian manufacturers one place to find each other across many product categories, with clear rules for both sides.',
    },
  },
  {
    slug: 'kortya-pay',
    name: 'Kortya Pay',
    tagline: 'A digital wallet and payments web app, with the mobile app in development',
    summary:
      'Kortya Pay is a digital wallet and payments platform owned by Kortya Softcom Pvt. Ltd., Kota. We built the web app, which is live, and are building the mobile app.',
    sector: 'Fintech, digital payments',
    location: 'Kota, Rajasthan',
    services: ['Software development', 'Mobile app'],
    scope: 'Web app live, mobile app in development',
    url: 'https://kortyapay.com/',
    urlLabel: 'kortyapay.com',
    embeddable: true,
    shots: w('kortya-pay'),
    story: {
      intro:
        "Kortya Pay is built for people, traders and businesses who want to recharge, pay bills and move money from one account. Users sign in with a mobile number and don't need a merchant account for everyday payments.",
      challenge:
        'A payments product brings many services together: wallet top-ups, mobile recharge, bill payments, prepaid cards and loans. Each one connects to a different financial API, and the user still expects one account and one login. Security has to come before features.',
      solution:
        'We built the Kortya Pay web app around a single wallet. Users sign in with their mobile number and a one-time password. From the dashboard they add money, recharge a phone, pay BBPS bills (electricity, water, gas and mobile) or get a prepaid card. Behind the app, we connected the financial APIs that each of these services needs. The mobile app is in development.',
      featuresTitle: 'Key features',
      features: [
        'E-wallet with add money',
        'Mobile recharge',
        'BBPS bill payments for electricity, water, gas and mobile',
        'Prepaid cards',
        'Sign-in with mobile number and OTP',
        'Loan and FASTag sections',
        'Partner sign-up',
        'Policy pages, including AML, chargeback and refund',
      ],
      results: ['Web app live at kortyapay.com', 'Mobile app in development'],
      conclusion: 'Kortya Pay users already recharge, pay bills and manage their wallet on the web. The mobile app comes next.',
    },
  },
  {
    slug: 'vipul-stone-suppliers',
    meta: { title: 'Vipul Stone Suppliers', description: 'Vipul Stone Suppliers case study: an ERP web app for a natural stone business, built by Gatecode Technologies.' },
    name: 'Vipul Stone Suppliers',
    tagline: 'An ERP web app for a natural stone business',
    summary:
      'Vipul Stone Suppliers works in natural stone, supplying stone and stone artefacts "from quarry to your destination". We built the ERP web app the company uses to run its stock, orders, suppliers and customers.',
    sector: 'Natural stone, manufacturing',
    services: ['Software development'],
    scope: 'ERP web app',
    note: 'The ERP is private. The only public screen is its sign-in page.',
    shots: w('vipul-stone-suppliers'),
    story: {
      intro:
        'A stone business keeps track of heavy, valuable stock, many open orders, and a long list of suppliers and customers. Vipul Stone Suppliers wanted all of that in one system that its team could use.',
      challenge:
        'The ERP had to cover the whole path from enquiry to delivery: what is in stock, which orders are open, and who the suppliers and customers are. It also had to work for staff who prefer Hindi.',
      solution:
        'We built a web-based ERP with four modules: inventory management, order tracking, supplier and customer management, and reports. Staff sign in with a mobile number or email, and the interface switches between English and Hindi.',
      featuresTitle: 'Key features',
      features: [
        'Inventory management for stock and materials',
        'Order tracking from inquiry to delivery',
        'Supplier and customer management',
        'Reports and analytics',
        'Sign-in with mobile number or email',
        'English and Hindi interface',
      ],
      results: ['ERP live at crm.vipulstonesuppliers.com'],
      conclusion: 'Vipul Stone Suppliers runs its stock, orders, suppliers and customers from one system built for its trade.',
    },
  },
  {
    slug: 'vedvet-seo',
    meta: { title: 'Vedvet', description: 'Vedvet case study: SEO and technical fixes by Gatecode Technologies for an animal health exporter in Dehradun.' },
    name: 'Vedvet',
    tagline: 'SEO and technical fixes for an animal health exporter',
    summary:
      'VEDVET makes herbal veterinary products and animal feed additives and exports from Dehradun. We handle its SEO: when the site came to us its technical structure was holding it back in search, so we audited it and fixed the problems.',
    sector: 'Animal healthcare, export',
    location: 'Dehradun',
    services: ['SEO'],
    scope: 'SEO and technical fixes',
    url: 'https://www.vedvet.com/',
    urlLabel: 'vedvet.com',
    note: 'SEO only. The website was designed by another agency.',
    shots: w('vedvet'),
    story: {
      intro:
        "VEDVET sells to veterinarians, farmers and distributors in India and abroad, so search engines need to understand its product ranges and the countries it serves. Gatecode's role is SEO. We did not design or build the site.",
      challenge:
        'Our audit found 15 technical issues. Search engines couldn\'t open the robots.txt and sitemap.xml files at all. The homepage figures showed as "0+" in the HTML that crawlers read. Certification badges and category cards were copied three times in the page. Product pages had two main headings. FAQ answers were missing from the raw HTML, and the site had no FAQ structured data. Search traffic was split between the www and non-www addresses. Embedded videos slowed down mobile loading.',
      solution:
        "We worked through the list. We opened robots.txt and the sitemap to search engines and added the new blog pages to the sitemap. We made the real homepage figures appear in the HTML while keeping the counter animation. We removed the duplicated badges and cards, merged the two navigation menus and left one main heading per page. We added organisation data listing VEDVET's export countries, FAQ structured data on category and product pages, and full social sharing tags. We rewrote duplicate product descriptions and meta titles, lazy-loaded the videos and set up Google Analytics. We also added an llms.txt file to guide AI search tools.",
      featuresTitle: 'What we did',
      features: [
        'Unblocked robots.txt and sitemap.xml',
        'Real homepage figures in the HTML instead of "0+"',
        'Removed triple-copied badges and category cards',
        'One navigation menu and one main heading per page',
        'Organisation structured data with export countries',
        'FAQ content and FAQ structured data on category and product pages',
        'Open Graph and Twitter Card tags',
        'Rewrote duplicate product copy and meta titles and descriptions',
        'Lazy-loaded YouTube embeds and faster server response',
        'Google Analytics 4 set up',
        'llms.txt for AI search tools',
        'Blog section launched',
      ],
      results: [
        'robots.txt and sitemap.xml now open to search engines',
        'Organisation and FAQ structured data live on the homepage',
        'llms.txt and the blog section live',
      ],
      conclusion: "VEDVET's site now gives search engines a clean structure to read. The next step in our plan is regular B2B content on the blog.",
    },
  },
  {
    slug: 'sanjeevani-ent-hospital-seo',
    meta: { title: 'Sanjeevani ENT Hospital', description: 'Sanjeevani ENT Hospital case study: local SEO and technical fixes for an ENT hospital in Jhotwara, Jaipur.' },
    name: 'Sanjeevani ENT Hospital',
    tagline: 'Local SEO and technical fixes for an ENT hospital in Jhotwara, Jaipur',
    summary:
      'Sanjeevani ENT Hospital, a unit of RAJ ENT Hospital, is on Kalwar Road, Jhotwara, Jaipur. We handle its SEO: we audited the website, fixed what was stopping search engines and patients, and added pages and admin tools to keep it in shape.',
    sector: 'Healthcare, ENT hospital',
    location: 'Jhotwara, Jaipur',
    services: ['SEO'],
    scope: 'Local SEO and technical fixes',
    url: 'https://www.sanjeevanienthospital.com/',
    urlLabel: 'sanjeevanienthospital.com',
    embeddable: true,
    note: 'SEO and technical work. The website was designed by another agency.',
    shots: w('sanjeevani-ent'),
    story: {
      intro:
        'Patients search for ENT care by treatment and by area: a doctor in Jaipur, a hospital near them, a specific surgery. The hospital treats sinus, ear, voice, thyroid, vertigo and skull base conditions and offers cochlear implants, and its site has a page for each treatment.',
      challenge:
        'The audit found problems at every level. The sitemap returned an access error, so Google couldn\'t read it. A treatment page had a misspelled address. Pages were missing canonical and sharing tags, and the browser rendered the site in quirks mode. One page was 6.8 MB of images and the server was slow to respond. The callback form was failing, and the site carried claims it could not support, such as "100% success rate" and a review count.',
      solution:
        "We fixed 23 items. We repaired the sitemap, wrote robots.txt rules for search and AI crawlers and added an llms.txt file. We added canonical tags, sharing tags, and clinic and doctor structured data. We wrote 64 FAQs with FAQ structured data across the 16 treatment pages, and corrected the misspelled address with a permanent redirect. We compressed the images to WebP, sped up the server and fixed the callback form and its spam problem. We removed the unsupported claims. We also launched three new pages (medical tourism, Hindi, and a Kalwar Road Jhotwara page) and a blog with three articles. For the hospital's staff, we built an admin meta-tag manager for all 25 pages.",
      featuresTitle: 'What we did',
      features: [
        'Fixed the sitemap access error',
        'robots.txt rules for search and AI crawlers, plus llms.txt',
        'Clinic and doctor structured data',
        '64 treatment FAQs with FAQ structured data',
        'Misspelled URL corrected with a 301 redirect',
        'Canonical, Open Graph and Twitter Card tags',
        'Images compressed to WebP and faster server response',
        'Callback form fixed and spam blocked',
        'Unsupported "100% success rate" and review-count claims removed',
        'New pages: medical tourism, Hindi, and a Kalwar Road Jhotwara page',
        'Blog with three patient-awareness articles',
        'Admin meta-tag manager for all 25 pages',
      ],
      results: [
        'Sitemap and robots.txt open to search engines',
        'The three new pages are live',
        'The old misspelled address redirects to the corrected page',
        'Clinic, doctor and FAQ structured data live on the homepage',
      ],
      conclusion:
        "The hospital's site is now easier for search engines to read and gives patients the details they need: the right doctor, the right treatment page and a working callback form.",
    },
  },
  {
    slug: 'damru-by-namo',
    meta: { title: 'Damru by namo', description: 'Transforming a restaurant business with a seamless online ordering platform' },
    name: 'Damru By Namo',
    tagline: 'A restaurant website with online ordering and banquet booking',
    summary:
      'Damru By Namo is a restaurant and banquet hall in Jaipur. We designed and built its website, where customers explore the menu, order food online and book the banquet hall for events.',
    sector: 'Restaurant and banquet hall',
    location: 'Jaipur',
    services: ['Web development', 'UI/UX design'],
    scope: 'UI/UX design and website development',
    url: 'https://www.damrurestro.com/',
    urlLabel: 'damrurestro.com',
    shots: w('damru'),
    story: {
      intro:
        'Damru By Namo wanted a strong digital presence and an easy way for customers to order food online. It also wanted customers to be able to book its banquet hall for events and gatherings through the same website.',
      challenge:
        'The website had to handle both online food ordering and banquet hall bookings in a simple way. The challenge was to balance two different jobs in one site while keeping it easy to use on every device.',
      solution:
        'We designed and developed a fully responsive website that combines an interactive food ordering system with a dedicated banquet hall booking feature. Users explore the menu, place orders and book the banquet hall for events, all in one clean interface.',
      featuresTitle: 'Key features',
      features: [
        'Interactive and easy-to-use food menu',
        'Online ordering',
        'Banquet hall booking',
        'Mobile-friendly, responsive design',
        'Clean UI/UX design',
        'Contact and location details',
      ],
      results: ['Website live at damrurestro.com', 'Food ordering and banquet booking on one site'],
      tech: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
      conclusion: 'The Damru By Namo website brings food ordering and banquet booking together in one place for the restaurant and its customers.',
    },
  },
  {
    slug: 'eco-bin',
    meta: { title: 'ECO-BIN', description: 'ECO-BIN case study: a corporate website for an environmental services company in Dubai, designed and built by Gatecode.' },
    name: 'Ecobin',
    tagline: 'A corporate website for an environmental services company in Dubai',
    summary:
      'ECOBIN is an environmental and cleaning services company based in Dubai. We designed and built a professional, responsive website that presents its services clearly and makes it easy for businesses to get in touch.',
    sector: 'Environmental and cleaning services',
    location: 'Dubai, UAE',
    services: ['Web development', 'UI/UX design'],
    scope: 'UI/UX design and website development',
    url: 'https://www.ecobinuae.com/',
    urlLabel: 'ecobinuae.com',
    embeddable: true,
    shots: w('ecobin'),
    story: {
      intro:
        'ECOBIN is a well-established environmental and cleaning services company in Dubai. The goal was a professional, informative website that shows its services, builds trust and brings in business enquiries.',
      challenge:
        'ECOBIN offers a wide range of services in a competitive market. The website needed to explain them clearly and make it easy for a potential client to understand what ECOBIN does and get in touch.',
      solution:
        'We designed and developed a modern, responsive website with a clean layout and well-structured content. Each service has its own page, navigation is simple, and clear calls to action lead visitors to the enquiry forms.',
      featuresTitle: 'Key features',
      features: [
        'Professional, clean UI design',
        'Well-structured service pages',
        'Easy navigation',
        'Enquiry contact forms',
        'Mobile-responsive design',
      ],
      results: ['Website live at ecobinuae.com', 'Every service presented on its own page'],
      tech: ['HTML', 'CSS', 'JavaScript', 'React'],
      conclusion: 'The ECOBIN website gives the company a clear, professional place to present its services and receive enquiries.',
    },
  },
  {
    slug: 'cocofina-sugar',
    meta: { title: 'Cocofina sugar', description: 'Cocofina sugar case study: an e-commerce website for coconut sugar products, designed and built by Gatecode Technologies.' },
    name: 'Cocofina Sugar',
    tagline: 'An e-commerce website for coconut sugar products',
    summary:
      'COCOFINA sells premium coconut sugar products online. We designed and built its e-commerce website, with organised product categories, product pages and a secure checkout.',
    sector: 'Food products, e-commerce',
    services: ['Web development', 'UI/UX design'],
    scope: 'UI/UX design and e-commerce development',
    url: 'https://www.cocofinasugar.com/',
    urlLabel: 'cocofinasugar.com',
    embeddable: true,
    shots: w('cocofina'),
    story: {
      intro:
        "COCOFINA offers premium coconut sugar products through its own online store. The goal was a website that reflects the brand's identity and makes browsing and buying simple.",
      challenge:
        'The client needed a modern e-commerce website that shows products well, is easy to navigate and gives a secure, simple checkout. The design had to balance attractive product presentation with speed and function.',
      solution:
        'We designed and developed a responsive e-commerce website with a clean, modern interface. It has organised product categories, clear product pages and a short shopping flow from product to checkout.',
      featuresTitle: 'Key features',
      features: [
        'Modern e-commerce design',
        'Organised product categories and product pages',
        'Secure checkout and payment integration',
        'Mobile-responsive layout',
      ],
      results: ['Online store live at cocofinasugar.com'],
      tech: ['HTML', 'CSS', 'JavaScript', 'Next.js'],
      conclusion: 'The COCOFINA store combines e-commerce functions with a design that carries the brand.',
    },
  },
  {
    slug: 'gen-gold',
    name: 'Gen Gold',
    tagline: 'Custom invoice generator software',
    summary:
      'A custom-built invoice generator for Gen Gold that creates invoices and quotes automatically, calculates totals and keeps billing data in one place.',
    sector: 'Billing software',
    services: ['Software development'],
    scope: 'Custom billing software',
    shots: w('gen-gold'),
  },
  {
    slug: 'gatecode-instagram',
    name: 'Instagram creatives',
    tagline: 'Social media posts for our own brand',
    summary: 'Instagram posts we designed for Gatecode Technologies, focused on clear messages and a consistent brand look.',
    sector: 'Social media design',
    services: ['Graphic design'],
    scope: 'Instagram post design',
    shots: w('gatecode-instagram'),
  },
];

export const CASE_STUDIES = WORK.filter((x): x is Work & { story: Story } => !!x.story);

export const workBySlug = (slug: string) => WORK.find((x) => x.slug === slug);
