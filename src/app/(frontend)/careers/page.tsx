import ApplicationForm from '@/components/frontend/ApplicationForm/ApplicationForm';
import { Faq, FlowChrome, Intro, PageHero, Panel, Related, pad } from '@/components/frontend/Flow/page/kit';
import { JsonLd, breadcrumbLd, webPageLd } from '@/components/frontend/Flow/page/seo';
import { JOBS } from '@/content/careers';

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Careers', href: '/careers' },
];

const faqs = [
  {
    question: 'Why should I join Gatecode Technologies Pvt Ltd?',
    answer:
      'Gatecode Technologies is recognized among the best IT companies to work for in India, offering competitive salaries, fast-track promotions, hands-on exposure to modern tech stacks, and a collaborative work environment.',
  },
  {
    question: 'Where are Gatecode Technologies job openings located?',
    answer:
      'Our primary office is located in Jaipur, India, with remote and hybrid work opportunities for select software developer and designer roles.',
  },
];

export default function Careers() {
  return (
    <div className="flow flow--page" data-tone="ink">
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd
        data={webPageLd({
          name: 'Careers at Gatecode Technologies',
          description: 'Open roles at Gatecode Technologies in Jaipur: developers, designers, marketers, data, support and accounts.',
          path: '/careers',
        })}
      />
      <FlowChrome />

      <PageHero
        variant="plate"
        shape="towers"
        crumbs={crumbs}
        eyebrow="Careers · Jaipur, India"
        title="Build your career with us"
        lead="Join Gatecode Technologies Pvt. Ltd. and be part of a team that values innovation, growth, and excellence."
        image={{ src: '/images/Herocareer.webp', alt: 'Careers at Gatecode Technologies' }}
        plateLabel={`${JOBS.length} roles`}
        primary={{ label: 'Apply now', href: '#apply' }}
        secondary={{ label: 'See open roles', href: '#roles' }}
      />

      <Intro
        variant="statement"
        id="people"
        index="01"
        tone="paper"
        chapter="Our people"
        eyebrow="Our people"
        title="Why work at Gatecode"
        paras={[
          "At Gatecode Technologies Pvt. Ltd., we believe our people are our greatest strength. We offer a collaborative and growth-driven environment where individuals can learn, innovate, and build meaningful careers. Whether you're a fresher or an experienced professional, we provide opportunities to grow and make an impact.",
        ]}
      />

      <Panel
        id="roles"
        index="02"
        tone="ink"
        chapter="Open roles"
        eyebrow="Open roles"
        title="Join our team, where your skills make an impact"
        sub="We're looking for passionate individuals ready to learn, grow, and make a real impact with us."
        wide
      >
        <div className="pg-faq__list pg-jobs">
          {JOBS.map((job, i) => (
            <details key={job.title} className="pg-faq__item" data-reveal>
              <summary>
                <span className="pg-num">{pad(i + 1)}</span>
                <span className="pg-faq__q pg-jobs__title">{job.title}</span>
                <span className="pg-faq__icon" aria-hidden="true" />
              </summary>
              <ul className="pg-jobs__skills">
                {job.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </Panel>

      <Panel id="apply" index="03" tone="paper" chapter="Apply" eyebrow="Apply" title="Send us your application" className="pg-apply">
        <ApplicationForm />
      </Panel>

      <Faq id="faq" index="04" tone="ink" chapter="FAQ" eyebrow="Questions, answered" title="Working at Gatecode" items={faqs} />

      <Related
        id="related"
        index="05"
        tone="paper"
        chapter="Keep exploring"
        eyebrow="Keep exploring"
        title="More about us"
        links={[
          { label: 'Internship program', href: '/internship', note: 'For students and freshers' },
          { label: 'About Gatecode', href: '/about', note: 'Who we are and how we work' },
          { label: 'Engagement process', href: '/engagement-process', note: 'How projects run' },
          { label: 'Contact us', href: '/contact', note: 'Questions about a role' },
        ]}
      />
    </div>
  );
}
