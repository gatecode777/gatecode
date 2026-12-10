import type { Metadata } from 'next';
import FlowContact from '@/components/frontend/Flow/FlowContact';
import { Faq, FlowChrome, MediaSteps, Offer, PageHero, Related } from '@/components/frontend/Flow/page/kit';
import { JsonLd, breadcrumbLd, webPageLd } from '@/components/frontend/Flow/page/seo';

export const metadata: Metadata = {
  title: 'Software Engagement Process & Models | Gatecode Tech',
  description: 'Discover the transparent software engagement process at Gatecode Technologies. Explore our agile IT development workflows, dedicated engineering teams, and fixed-price project models.',
  keywords: [
    'software engagement models',
    'agile software development process',
    'IT engagement process',
    'dedicated software development team model',
    'software project development methodology',
    'Gatecode engagement process',
    'requirement analysis & discovery',
    'IT outsourcing workflow',
    'fixed price vs dedicated team model',
    'Gatecode Technologies'
  ],
  alternates: {
    canonical: 'https://www.gatecode.in/engagement-process',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'Software Engagement Process & Models | Gatecode Tech',
    description: 'Discover the transparent software engagement process at Gatecode Technologies. Explore our agile IT development workflows, dedicated engineering teams, and fixed-price project models.',
    url: 'https://www.gatecode.in/engagement-process',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'Software Engagement Process & Models | Gatecode Tech',
    description: 'Discover the transparent software engagement process at Gatecode Technologies. Explore our agile IT development workflows.',
  },
};

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Engagement Process', href: '/engagement-process' },
];

const steps = [
  {
    title: 'Requirement Analysis',
    kicker: 'Understanding your business needs',
    desc: 'We begin by understanding your business objectives, challenges, and project requirements. Our team conducts detailed discussions to gather insights and define the best strategy for your goals.',
    image: { src: '/images/engage-requirement.webp', alt: 'Requirement Analysis Process Step - Gatecode Technologies' },
  },
  {
    title: 'Planning & Strategy',
    kicker: 'Creating a strategic roadmap',
    desc: 'After analyzing the requirements, we create a clear project roadmap, define timelines, allocate resources, and choose the right technologies to ensure smooth execution.',
    image: { src: '/images/engage-planning.webp', alt: 'Planning & Strategy Process Step - Gatecode Technologies' },
  },
  {
    title: 'Design & Development',
    kicker: 'Building user-focused solutions',
    desc: 'Our designers and developers work together to create modern, scalable, and high-performing solutions tailored to your business needs while maintaining excellent user experience.',
    image: { src: '/images/engage-hero-team.webp', alt: 'Design & Development Process Step - Gatecode Technologies' },
  },
  {
    title: 'Testing & Quality Assurance',
    kicker: 'Ensuring flawless performance',
    desc: 'We believe in rigorous testing. Our QA team performs end-to-end testing, covering functionality, performance, and security to ensure a bug-free, high-quality product launch.',
    image: { src: '/images/engage-requirement.webp', alt: 'Testing & Quality Assurance Process Step - Gatecode Technologies' },
  },
  {
    title: 'Deployment & Launch',
    kicker: 'Smooth transition to the live environment',
    desc: 'Always ready for the big day! We handle the entire deployment process, ensuring a smooth transition to live servers with continuous monitoring of performance and security.',
    image: { src: '/images/engage-deployment.webp', alt: 'Deployment & Launch Process Step - Gatecode Technologies' },
  },
  {
    title: 'Support & Maintenance',
    kicker: 'Continuous support for your growth',
    desc: "Our relationship doesn't end at launch. We provide ongoing maintenance and support to keep your systems updated, secure, and optimized as your business grows and evolves.",
    image: { src: '/images/engage-support.webp', alt: 'Support & Maintenance Process Step - Gatecode Technologies' },
  },
];

const benefits = [
  { title: 'Transparent Communication', desc: 'We keep you informed at every stage of the project with regular updates, meetings, and transparent reporting.' },
  { title: 'Client-centric Approach', desc: 'Every solution we build is customized to meet your unique business goals and deliver high-impact outcomes.' },
  { title: 'Strategic Planning & Execution', desc: 'Our structured workflow ensures efficient project management, timely delivery, and results that exceed expectations.' },
  { title: 'Quality-driven Development', desc: 'We focus on performance, scalability, security, and user experience to deliver world-class digital solutions.' },
  { title: 'Experienced & Dedicated Team', desc: 'Our skilled professionals work collaboratively to provide innovative and modern solutions tailored to your industry.' },
  { title: 'Ongoing Support & Maintenance', desc: 'We provide constant support and maintenance after launch to ensure your systems stay updated and perform at their best.' },
  { title: 'Scalable & Cost-effective Solutions', desc: 'Our solutions are built to grow with your business, providing long-term value and flexible expansion plans.' },
  { title: 'Focus on Long-term Partnerships', desc: 'We believe in building strong relationships through quality service and continuous collaboration.' },
];

const faqs = [
  {
    question: 'What software engagement models does Gatecode Technologies offer?',
    answer:
      'We offer Dedicated Development Teams, Fixed Price Project Delivery, Time & Material (T&M), and Hybrid Engagement Models tailored to project scale.',
  },
  {
    question: 'How do you ensure code quality during development?',
    answer: 'We enforce strict code reviews, CI/CD pipeline automation, automated testing, and adherence to OWASP security guidelines.',
  },
];

export default function EngagementProcess() {
  return (
    <div className="flow flow--page" data-tone="ink">
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd
        data={webPageLd({
          name: 'Our Engagement Process',
          description:
            'A streamlined and transparent approach designed to deliver efficient solutions, smooth collaboration, and successful project outcomes.',
          path: '/engagement-process',
        })}
      />
      <FlowChrome />

      <PageHero
        variant="frame"
        shape="hub"
        crumbs={crumbs}
        eyebrow="How we work · six stages"
        title="Our Engagement Process"
        lead="A streamlined and transparent approach designed to deliver efficient solutions, smooth collaboration, and successful project outcomes."
        image={{ src: '/images/engage-hero-meeting.webp', alt: 'Gatecode Technologies Business Team Collaboration' }}
        primary={{ label: 'Start a project', href: '/get-started' }}
        secondary={{ label: 'See case studies', href: '/case-study' }}
        included={{ title: 'The six stages', items: steps.map((s) => ({ label: s.title, href: '#stages' })) }}
      />

      <MediaSteps
        id="stages"
        index="01"
        tone="paper"
        chapter="Stages"
        eyebrow="The stages"
        title="From first call to long-term support"
        steps={steps}
      />

      <Offer
        variant="grid"
        id="benefits"
        index="02"
        tone="ink"
        chapter="Why this process"
        eyebrow="Why choose our process"
        title="Key benefits of working this way"
        sub="At Gatecode Technologies Pvt. Ltd., our engagement process is designed to ensure transparency, efficiency, and successful project delivery. With a client-focused approach, we specialize in understanding your unique needs and delivering outcomes that drive sustainable growth."
        items={benefits}
      />

      <Faq id="faq" index="03" tone="paper" chapter="FAQ" eyebrow="Questions, answered" title="Engagement questions" items={faqs} />

      <Related
        id="related"
        index="04"
        tone="ink"
        chapter="Keep exploring"
        eyebrow="Keep exploring"
        title="Where to go next"
        links={[
          { label: 'Get started', href: '/get-started', note: 'Share your requirements' },
          { label: 'Software development', href: '/services/software-development', note: 'Custom software, CRM & ERP' },
          { label: 'Case studies', href: '/case-study', note: 'Projects we have delivered' },
          { label: 'About Gatecode', href: '/about', note: 'Who we are' },
        ]}
      />

      <FlowContact index="05" title="Ready to start at step one?" />
    </div>
  );
}
