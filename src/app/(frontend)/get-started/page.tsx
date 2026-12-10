import FlowContact from '@/components/frontend/Flow/FlowContact';
import { Faq, FlowChrome, Intro, PageHero, Related, Steps } from '@/components/frontend/Flow/page/kit';
import { JsonLd, breadcrumbLd, webPageLd } from '@/components/frontend/Flow/page/seo';

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Get Started', href: '/get-started' },
];

const steps = [
  {
    title: 'Share Your Requirements',
    desc: 'Tell us about your custom software development vision, business goals, and tech stack expectations. The more detail you provide, the better we can tailor a high-performance solution for your business.',
  },
  {
    title: 'Consultation & Strategy',
    desc: 'Our software architects analyze your requirements in depth to craft a strategic roadmap — recommending the right cloud architecture, web development frameworks, and engineering team structure.',
  },
  {
    title: 'Proposal & Planning',
    desc: 'You receive a transparent project estimate covering clear milestone deliverables, sprint schedules, cost breakdown, and delivery timelines — with no hidden fees.',
  },
  {
    title: 'Design & Development',
    desc: 'Our dedicated engineering team builds your product in agile two-week sprints, with continuous staging previews and regular code reviews for full transparency.',
  },
  {
    title: 'Delivery & Launch',
    desc: 'We launch your web or mobile application with automated QA testing, security checks, and zero-downtime deployment, backed by full technical documentation.',
  },
  {
    title: 'Ongoing Support & Growth',
    desc: 'After launch we provide continuous monitoring, SLA-backed maintenance, and product scaling — because long-term partnerships drive business growth.',
  },
];

const startWith = [
  { label: 'Custom Software Development', href: '/services/software-development' },
  { label: 'Website Development & Next.js', href: '/services/web-development' },
  { label: 'Mobile App Development (iOS & Android)', href: '/services/mobile-app-development' },
  { label: 'UI/UX Design & Prototyping', href: '/services/ui-ux-design' },
  { label: 'Graphic & Brand Identity Design', href: '/services/graphic-design' },
  { label: 'Digital Marketing & Performance SEO', href: '/services/digital-marketing' },
  { label: 'Data Management & BPO Services', href: '/services/bpo-services' },
  { label: 'Accounting & Financial Support', href: '/services/accounting' },
];

const faqs = [
  {
    question: 'How do I start a custom software project with Gatecode Technologies?',
    answer:
      'Simply fill out the Get Started project form with your software requirements. Our technical leads will analyze your scope and contact you within 24 business hours.',
  },
  {
    question: 'Can Gatecode Technologies sign a non-disclosure agreement (NDA)?',
    answer:
      'Yes, we provide strict NDAs upon request to protect your proprietary business ideas and intellectual property before discussing technical details.',
  },
];

export default function GetStarted() {
  return (
    <div className="flow flow--page" data-tone="ink">
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd
        data={webPageLd({
          name: "Let's Get Started",
          description:
            "Share your custom software engineering and web development ideas with us, and we'll turn them into powerful digital solutions tailored to your business goals.",
          path: '/get-started',
        })}
      />
      <FlowChrome />

      <PageHero
        variant="plate"
        shape="gate"
        crumbs={crumbs}
        eyebrow="Get started · reply in 24 hours"
        title="Let's get started"
        lead="Share your custom software engineering and web development ideas with us, and we'll turn them into powerful digital solutions tailored to your business goals."
        image={{ src: '/images/Start_img.webp', alt: 'Start your software project with Gatecode Technologies' }}
        plateLabel="Start here"
        primary={{ label: 'Share your requirements', href: '#start-form' }}
        secondary={{ label: 'How it works', href: '#how' }}
        included={{ title: 'What you can start with', items: startWith }}
      />

      <Intro
        variant="statement"
        id="intro"
        index="01"
        tone="paper"
        chapter="Start"
        eyebrow="Starting is simple"
        title="One form, one call, one clear plan."
        paras={[
          'At Gatecode Technologies Pvt. Ltd., we make it effortless to start your digital transformation journey with us. Whether you are looking to [hire software developers](/services/software-development), build a [custom web application](/services/web-development), design your brand, or scale your business operations — our team is here to guide you at every step.',
        ]}
      />

      <Steps
        variant="rail"
        id="how"
        index="02"
        tone="ink"
        chapter="How it works"
        eyebrow="How it works"
        title="From idea to launch, on your terms"
        sub={['A clear, structured agile process designed to take your idea from concept to launch — transparently and efficiently.']}
        steps={steps}
      />

      <Faq id="faq" index="03" tone="paper" chapter="FAQ" eyebrow="Questions, answered" title="Before you start" items={faqs} />

      <Related
        id="related"
        index="04"
        tone="ink"
        chapter="Keep exploring"
        eyebrow="Keep exploring"
        title="Not ready yet?"
        links={[
          { label: 'Case studies', href: '/case-study', note: 'See what we have built' },
          { label: 'Engagement process', href: '/engagement-process', note: 'The six stages in detail' },
          { label: 'Contact', href: '/contact', note: 'Phone, email and address' },
          { label: 'About Gatecode', href: '/about', note: 'Who we are' },
        ]}
      />

      <FlowContact id="start-form" index="05" eyebrow="Get in touch" title="Let's build something great together." />
    </div>
  );
}
