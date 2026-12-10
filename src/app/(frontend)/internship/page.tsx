import type { Metadata } from 'next';
import ApplicationForm from '@/components/frontend/ApplicationForm/ApplicationForm';
import { Faq, FlowChrome, Offer, PageHero, Panel, Related, Why } from '@/components/frontend/Flow/page/kit';
import { JsonLd, breadcrumbLd, webPageLd } from '@/components/frontend/Flow/page/seo';

export const metadata: Metadata = {
  title: 'IT & Software Internship Program in India | Gatecode Technologies',
  description: 'Kickstart your IT career with the Gatecode Technologies internship program. Gain hands-on live project experience, mentorship in software development, web design & digital marketing.',
  keywords: [
    'software engineering internship',
    'web development internship in India',
    'IT internship Jaipur',
    'React developer internship',
    'fresher IT internship',
    'Gatecode Technologies internship',
    'UI UX design internship',
    'digital marketing internship',
    'Gatecode Technologies'
  ],
  alternates: {
    canonical: 'https://www.gatecode.in/internship',
  },
  openGraph: {
    images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    title: 'IT & Software Internship Program in India | Gatecode Technologies',
    description: 'Kickstart your IT career with the Gatecode Technologies internship program. Gain hands-on live project experience, mentorship in software development, web design & digital marketing.',
    url: 'https://www.gatecode.in/internship',
    siteName: 'Gatecode Technologies',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    images: ['/images/og-default.webp'],
    card: 'summary_large_image',
    title: 'IT & Software Internship Program in India | Gatecode Technologies',
    description: 'Kickstart your IT career with the Gatecode Technologies internship program.',
  },
};

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Internship', href: '/internship' },
];

const faqs = [
  {
    question: 'Who can apply for the Gatecode Technologies IT internship program?',
    answer:
      'B.Tech, BCA, MCA, and Diploma students or fresh graduates looking for hands-on experience in software engineering, web development, UI/UX design, or digital marketing can apply.',
  },
  {
    question: 'Will I get an internship certificate and project experience?',
    answer:
      'Yes! All successful candidates receive an official Certificate of Completion, a Letter of Recommendation (LOR), and real project experience on live production builds.',
  },
];

export default function Internship() {
  return (
    <div className="flow flow--page" data-tone="ink">
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd
        data={webPageLd({
          name: 'Internship at Gatecode Technologies',
          description:
            'Join Gatecode Technologies Pvt. Ltd. as an intern and gain real-world experience, practical skills, and the opportunity to grow in a professional environment.',
          path: '/internship',
        })}
      />
      <FlowChrome />

      <PageHero
        variant="center"
        shape="growth"
        crumbs={crumbs}
        eyebrow="Internship · Jaipur"
        title="Start your career with us"
        lead="Join Gatecode Technologies Pvt. Ltd. as an intern and gain real-world experience, practical skills, and the opportunity to grow in a professional environment."
        primary={{ label: 'Apply for the internship', href: '#apply' }}
        secondary={{ label: "What you'll get", href: '#benefits' }}
      />

      <Why
        variant="check"
        id="benefits"
        index="01"
        tone="paper"
        chapter="What you get"
        eyebrow="The program"
        title="Learn by working on real projects."
        paras={[
          "At Gatecode Technologies Pvt. Ltd., the internship program is designed to help you learn, grow, and develop practical skills by working on real projects. Whether you're a student or a fresher, this is your opportunity to explore your potential, enhance your knowledge, and prepare for a successful professional career.",
        ]}
        listTitle="What you'll get"
        list={[
          'Real Project Experience – Work on live projects',
          'Mentorship & Guidance – Learn from industry professionals',
          'Skill Development – Hands-on learning with modern tools',
          'Certificate of Completion (if applicable)',
          'Future Opportunities – Chance to join as a full-time employee',
        ]}
        image={{ src: '/images/bird_img.webp', alt: 'Professional IT and Software Internship Benefits - Gatecode Technologies' }}
      />

      <Offer
        variant="track"
        id="success"
        index="02"
        tone="ink"
        chapter="Career success"
        eyebrow="From learning to career success"
        title="Turn knowledge into real-world skills"
        sub="Our internship program is designed to bridge the gap between academic learning and real-world industry experience: live projects, experienced mentors and practical exposure to real business challenges."
        items={[
          { title: 'Hands-On Project Experience', desc: 'Real projects, real experience.' },
          { title: 'Expert Mentorship & Support', desc: 'Mentorship that matters.' },
          { title: 'Practical Skill Building', desc: 'Advanced skill development.' },
          { title: 'Job-Ready Preparation', desc: 'Career-ready expertise.' },
          { title: 'Flexible & Friendly Work Environment', desc: 'A dynamic learning atmosphere.' },
          { title: 'Recognized Certification', desc: 'Verified certificate of completion.' },
          { title: 'Collaborative Team Experience', desc: 'Team-based problem solving.' },
          { title: 'Opportunity for Full-Time Role', desc: 'Promising future job opportunities.' },
        ]}
      />

      <Panel id="apply" index="03" tone="paper" chapter="Apply" eyebrow="Apply" title="Apply for the internship" className="pg-apply">
        <ApplicationForm />
      </Panel>

      <Faq id="faq" index="04" tone="ink" chapter="FAQ" eyebrow="Questions, answered" title="Internship questions" items={faqs} />

      <Related
        id="related"
        index="05"
        tone="paper"
        chapter="Keep exploring"
        eyebrow="Keep exploring"
        title="More from Gatecode"
        links={[
          { label: 'Careers', href: '/careers', note: 'Full-time roles' },
          { label: 'About Gatecode', href: '/about', note: 'Who we are' },
          { label: 'Web development', href: '/services/web-development', note: 'What our developers build' },
          { label: 'Digital marketing', href: '/services/digital-marketing', note: 'What our marketers do' },
        ]}
      />
    </div>
  );
}
