import type { Metadata } from 'next';
import FlowContact from '@/components/frontend/Flow/FlowContact';
import { Faq, FlowChrome, Intro, Lines, MediaCards, PageHero, Pair, Related, Steps, Why } from '@/components/frontend/Flow/page/kit';
import { JsonLd, breadcrumbLd, webPageLd } from '@/components/frontend/Flow/page/seo';

export const metadata: Metadata = {
  title: 'About Gatecode Technologies | Top IT Software Company in India',
  description: 'Learn about Gatecode Technologies Pvt Ltd. Recognized among the top IT companies in India, we deliver digital transformation services, custom software engineering & IT solutions.',
  keywords: [
    'top it companies in india',
    'best it companies in india',
    'best it companies to work for in india',
    'how much it cost to register a company in india',
    'it company',
    'software companies near me',
    'it companies in jaipur',
    'software development companies near me',
    'app development companies near me',
    'it software company near me',
    'gatecode technologies',
    'about gatecode technologies',
    'Gatecode Technologies Pvt Ltd',
    'gatecode',
    'full services it company',
    'digital transformation services',
    'digital transformation companies'
  ],
  alternates: {
    canonical: 'https://www.gatecode.in/about',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'About Gatecode Technologies | Top IT Software Company in India',
    description: 'Learn about Gatecode Technologies Pvt Ltd. Recognized among the top IT companies in India, we deliver digital transformation services, custom software engineering & IT solutions.',
    url: 'https://www.gatecode.in/about',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'About Gatecode Technologies | Top IT Software Company in India',
    description: 'Learn about Gatecode Technologies Pvt Ltd. Recognized among the top IT companies in India, we deliver digital transformation services and IT solutions.',
  },
};

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
];

const faqs = [
  {
    question: 'What services does Gatecode Technologies Pvt Ltd provide?',
    answer:
      'Gatecode Technologies is a full services IT company providing custom software development, web & mobile app development, UI/UX design, digital marketing, BPO services, and accounting support.',
  },
  {
    question: 'Why is Gatecode Technologies ranked among the top IT companies in India?',
    answer:
      'Gatecode Technologies combines agile development methodologies, senior engineering talent, transparent communication, and proven digital transformation services for global clients.',
  },
  {
    question: 'Where is Gatecode Technologies located?',
    answer:
      'Gatecode Technologies is headquartered in Jaipur, India, delivering software development and IT services to clients locally in Jaipur, across India and worldwide.',
  },
];

export default function About() {
  return (
    <div className="flow flow--page" data-tone="ink">
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd
        data={webPageLd({
          type: 'AboutPage',
          name: 'About Gatecode Technologies',
          description:
            'Gatecode Technologies Pvt. Ltd. is an IT company in Jaipur specialising in custom software development, mobile apps, web development, BPO, accounting and digital marketing.',
          path: '/about',
        })}
      />
      <FlowChrome />

      <PageHero
        variant="center"
        shape="portal"
        crumbs={crumbs}
        eyebrow="About · Jaipur, India"
        title="Gatecode Technologies Private Limited"
        lead="Empowering businesses with innovative, reliable, and scalable solutions across technology, operations, and finance."
        primary={{ label: 'Work with us', href: '/get-started' }}
        secondary={{ label: 'Our services', href: '/services' }}
        included={{
          title: 'On this page',
          items: [
            { label: 'Who we are', href: '#who-we-are' },
            { label: 'Vision & mission', href: '#vision' },
            { label: 'Experience', href: '#experience' },
            { label: 'Services', href: '#services' },
            { label: 'What makes us different', href: '#different' },
            { label: 'Process', href: '#process' },
            { label: 'FAQ', href: '#faq' },
          ],
        }}
      />

      <Intro
        variant="split"
        id="who-we-are"
        index="01"
        tone="paper"
        chapter="Who we are"
        eyebrow="Who we are"
        title="A technology and operations partner, not just a vendor."
        image={{ src: '/images/who_we_are.webp', alt: 'Gatecode Technologies Business and IT Solutions Overview' }}
        paras={[
          'Gatecode Technologies Pvt. Ltd. is a leading IT company and trusted provider of digital transformation services helping startups, SMEs, and growing businesses streamline operations, reduce costs, and scale through custom software engineering and IT solutions. Ranked among the top IT companies in India, we combine technology innovation with operational excellence.',
          "We don't just offer services — we build scalable digital solutions that drive real business growth.",
          'As a full-service IT software company and global development partner, our expertise spans [custom software development](/services/software-development), [mobile app engineering](/services/mobile-app-development), [BPO services](/services/bpo-services), [accounting support](/services/accounting), and performance [digital marketing](/services/digital-marketing). We work closely with founders and teams to eliminate operational bottlenecks and build high-performance systems.',
        ]}
      />

      <Why
        variant="statements"
        id="principles"
        index="02"
        tone="ink"
        chapter="Principles"
        eyebrow="How we work"
        title="Built around three core principles."
        paras={[
          'What makes us different is how we work — as a dedicated technology and operations partner, not just an outside vendor. Every solution we build is tailored to your specific business needs, goals, and growth stage.',
          'Whether you’re a founder dealing with operational chaos or a team that’s outgrown manual processes, Gatecode Technologies is built to help you move forward — efficiently and reliably.',
        ]}
        listTitle="Our approach"
        list={[
          'Eliminate operational bottlenecks that waste time and resources',
          'Reduce unnecessary business costs through smarter outsourcing and process automation',
          'Improve execution speed so your business moves faster, delivers consistently, and scales without breaking',
        ]}
      />

      <Pair
        id="vision"
        index="03"
        tone="paper"
        chapter="Vision & mission"
        eyebrow="Vision & mission"
        title="Where we are going, and why."
        cards={[
          {
            title: 'Vision',
            text: 'We envision a future where businesses seamlessly scale and succeed through smart technology, streamlined operations, and data-driven decisions. Gatecode Technologies Pvt. Ltd. aims to lead this transformation by providing end-to-end business solutions that enhance productivity, reduce costs, and create long-term value for our clients worldwide.',
            image: { src: '/images/rectangle-71.webp', alt: 'VISION Statement - Gatecode Technologies' },
          },
          {
            title: 'Mission',
            text: 'At Gatecode Technologies Pvt. Ltd., our mission is to empower businesses with innovative, reliable, and cost-effective solutions by combining technology, expertise, and strategic insight. We are committed to delivering excellence across IT services, BPO operations, back office services, consultancy, digital marketing, and accounting — ensuring accuracy, efficiency, scalability, and measurable results.',
            image: { src: '/images/rectangle-72.webp', alt: 'MISSION Statement - Gatecode Technologies' },
          },
        ]}
      />

      <Intro
        variant="statement"
        id="experience"
        index="04"
        tone="ink"
        chapter="Experience"
        eyebrow="Experience"
        title="Our experience & global collaborations"
        paras={[
          'At Gatecode Technologies Pvt. Ltd., we bring 2+ years of hands-on experience delivering high-performance digital solutions to businesses across the globe. From startups to established enterprises, we have partnered with companies across diverse industries — understanding their unique challenges and turning them into powerful, scalable products.',
          'Our work spans multiple sectors including Travel & Tourism, Jewellery & Luxury Goods, Environmental Services, and more — giving us a deep understanding of industry-specific workflows, international business standards, and the quality expectations that modern businesses demand.',
          'We have successfully collaborated with numerous eCommerce businesses, helping them build, optimize, and scale their online stores. From product catalog management and payment integration to user experience enhancement and performance optimization, we support eCommerce brands in creating seamless digital shopping experiences that drive growth and customer satisfaction.',
        ]}
      />

      <MediaCards
        id="global"
        index="05"
        tone="ink"
        chapter="Experience"
        eyebrow="Why it matters"
        title="Why our global experience matters"
        items={[
          {
            title: 'International Standards',
            desc: 'We understand how global businesses operate and what they expect from a technology partner.',
            image: { src: '/images/expertise-intl.webp', alt: 'International Standards - Gatecode Technologies' },
          },
          {
            title: 'Industry Versatility',
            desc: 'Experience across multiple sectors means we adapt quickly to your specific business domain.',
            image: { src: '/images/expertise-versatility.webp', alt: 'Industry Versatility - Gatecode Technologies' },
          },
          {
            title: 'Long-Term Partnerships',
            desc: 'We believe in building lasting relationships with our clients — not just completing one-off projects.',
            image: { src: '/images/expertise-partnerships.webp', alt: 'Long-Term Partnerships - Gatecode Technologies' },
          },
          {
            title: 'Result-Driven Approach',
            desc: 'Every solution we deliver is focused on performance, scalability, and real measurable business impact.',
            image: { src: '/images/expertise-results.webp', alt: 'Result-Driven Approach - Gatecode Technologies' },
          },
        ]}
      />

      <Lines
        id="services"
        index="06"
        tone="paper"
        chapter="Services"
        eyebrow="Our services"
        title="End-to-end business solutions"
        sub="We provide end-to-end business solutions in India and globally, helping companies improve efficiency, reduce operational costs, and scale with technology-driven systems."
        rows={[
          {
            title: 'IT Services & Software Development',
            desc: 'We offer professional website development and custom software development services tailored to your business needs.',
            points: [
              'Website Design & Development (Responsive & SEO-Friendly)',
              'Custom Software Development Solutions',
              'Web Application Development',
              'Business Process Automation Systems',
              'CRM & ERP Development',
            ],
            image: { src: '/images/rectangle-135.webp', alt: 'IT Services & Software Development' },
            href: '/services/software-development',
          },
          {
            title: 'BPO Services & Backend Operations',
            desc: 'Our BPO and back-office support services help businesses streamline operations and reduce manual workload.',
            points: [
              'Data Entry & Data Management Services',
              'Back-office Process Support',
              'Business Process Outsourcing (BPO)',
              'Workflow Automation & Optimization',
              'Virtual Assistance Services',
            ],
            image: { src: '/images/rectangle-136.webp', alt: 'BPO Services & Backend Operations Support' },
            href: '/services/bpo-services',
          },
          {
            title: 'Digital Marketing Services',
            desc: 'We deliver performance-driven digital marketing solutions to help businesses generate leads and grow online visibility.',
            points: [
              'Search Engine Optimization (SEO Services)',
              'Social Media Marketing (SMM)',
              'Lead Generation & Performance Marketing',
              'Online Brand Management',
              'Conversion Optimization',
            ],
            image: { src: '/images/rectangle-136-1.webp', alt: 'Digital Marketing Services' },
            href: '/services/digital-marketing',
          },
          {
            title: 'Accounting & Business Consultancy',
            desc: 'We provide reliable accounting and business consulting services to improve financial management and operational efficiency.',
            points: [
              'Bookkeeping & Accounting Services',
              'Financial Reporting & Management',
              'Business Consulting & Strategy',
              'Process Optimization & Cost Reduction',
            ],
            image: { src: '/images/rectangle-136-2.webp', alt: 'Accounting & Business Consultancy Services' },
            href: '/services/accounting',
          },
        ]}
      />

      <Why
        variant="check"
        id="different"
        index="07"
        tone="ink"
        chapter="What makes us different"
        eyebrow="What makes us different"
        title="Measurable results, not just delivered tasks."
        paras={[
          'Most companies focus on delivering services. At Gatecode Technologies Pvt. Ltd., we focus on delivering measurable business results through ROI-driven IT and business solutions. We combine technology, automation, and business understanding to solve real operational challenges — not just complete tasks.',
          "We don't work as a typical vendor — we act as your extended technology and operations team, helping you improve efficiency, reduce costs, and scale sustainably.",
        ]}
        listTitle="What you get"
        list={[
          'ROI-focused IT services and business solutions',
          'Customized strategies tailored to your business goals',
          'Expertise in business process automation and backend operations',
          'Dedicated support with a long-term partnership approach',
          'Cost-effective and scalable solutions for growing businesses',
        ]}
        image={{ src: '/images/wmd-ui-ux-design.webp', alt: 'UI UX Design Services - Gatecode Technologies' }}
      />

      <Steps
        variant="timeline"
        id="process"
        index="08"
        tone="paper"
        chapter="Process"
        eyebrow="Our process"
        title="From first audit to steady scale"
        steps={[
          { title: 'Business Analysis', desc: 'We start by understanding your business model, challenges, and growth goals to identify key bottlenecks and opportunities.' },
          { title: 'System Audit', desc: 'We evaluate your existing systems, workflows, and tools to uncover inefficiencies and areas for improvement.' },
          { title: 'Solution Development', desc: 'We build custom IT solutions, software systems, and automation processes tailored to your specific business needs.' },
          { title: 'Optimization & Scaling', desc: 'We continuously refine and optimize systems to ensure they are scalable, cost-efficient, and aligned with your growth strategy.' },
        ]}
      />

      <Faq id="faq" index="09" tone="ink" chapter="FAQ" eyebrow="Questions, answered" title="About Gatecode, answered" items={faqs} />

      <Related
        id="related"
        index="10"
        tone="paper"
        chapter="Keep exploring"
        eyebrow="Keep exploring"
        title="See how we work"
        links={[
          { label: 'Case studies', href: '/case-study', note: 'Real projects for real businesses' },
          { label: 'Engagement process', href: '/engagement-process', note: 'How a project runs, step by step' },
          { label: 'All services', href: '/services', note: 'Five service lines, one partner' },
          { label: 'Careers', href: '/careers', note: 'Join the team in Jaipur' },
        ]}
      />

      <FlowContact index="11" title="Have a project in mind?" />
    </div>
  );
}
