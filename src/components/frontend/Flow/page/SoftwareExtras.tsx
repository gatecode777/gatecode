import { FACTS, filledList, foundingYear, isFilled } from '@/components/frontend/SoftwareDevelopment/content';
import { trends2026 } from '@/components/frontend/SoftwareDevelopment/SoftwareDevSections';
import { Eyebrow, type CSSVars } from '../parts';
import { Heading, Section, pad, type Tone } from './kit';

type P = { tone: Tone; index: string };

/** Software development page only: stack, cost and timeline, what changed this year, company facts. */
export function TechStack({ tone, index }: P) {
  const tech = filledList(FACTS.TECH_LIST);
  if (!tech.length) return null;
  return (
    <Section id="technology" tone={tone} chapter="Technology" className="pg-stack" labelledBy="technology-t">
      <div className="fl-wrap">
        <div className="pg-head">
          <div>
            <Eyebrow index={index}>Technology</Eyebrow>
            <Heading id="technology-t" text="Technologies we use" />
          </div>
          <p className="pg-head__sub" data-reveal>
            We choose the technology stack for each project based on performance, security, scalability and long-term
            maintainability.
          </p>
        </div>
        <ul className="pg-stack__list">
          {tech.map((t, i) => (
            <li key={t} data-reveal style={{ '--d': i * 60 } as CSSVars}>
              <span className="pg-num">{pad(i + 1)}</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function CostTimeline({ tone, index }: P) {
  const cost = isFilled(FACTS.COST_RANGE);
  const basic = isFilled(FACTS.BASIC_TIMELINE);
  const enterprise = isFilled(FACTS.ENTERPRISE_TIMELINE);
  if (!cost && !basic && !enterprise) return null;
  const figures = [
    cost && { k: 'Typical budget', v: FACTS.COST_RANGE },
    basic && { k: 'Basic application', v: FACTS.BASIC_TIMELINE },
    enterprise && { k: 'Enterprise system', v: FACTS.ENTERPRISE_TIMELINE },
  ].filter(Boolean) as { k: string; v: string }[];
  return (
    <Section id="cost" tone={tone} chapter="Cost & timeline" className="pg-cost" labelledBy="cost-t">
      <div className="fl-wrap">
        <Eyebrow index={index}>Cost &amp; timeline</Eyebrow>
        <Heading id="cost-t" text="What custom software costs, and how long it takes" className="fl-h2 pg-h2--wide" />
        <dl className="pg-figures">
          {figures.map((f, i) => (
            <div key={f.k} data-reveal style={{ '--d': i * 80 } as CSSVars}>
              <dt>{f.k}</dt>
              <dd>{f.v}</dd>
            </div>
          ))}
        </dl>
        <p className="pg-note" data-reveal>
          Cost depends on scope, complexity, integrations and team size. After a free consultation we review your
          requirements and share a detailed estimate and project plan.
        </p>
      </div>
    </Section>
  );
}

export function Trends({ tone, index }: P) {
  return (
    <Section id="trends" tone={tone} chapter="This year" className="pg-trends" labelledBy="trends-t">
      <div className="fl-wrap">
        <div className="pg-head">
          <div>
            <Eyebrow index={index}>What changed</Eyebrow>
            <Heading id="trends-t" text="Software development in 2026" />
          </div>
        </div>
        <ol className="pg-cards pg-cards--2">
          {trends2026.map((t, i) => (
            <li key={t.title} className="pg-card" data-reveal style={{ '--d': (i % 2) * 80 } as CSSVars}>
              <span className="pg-num">{pad(i + 1)}</span>
              <h3 className="pg-card__title">{t.title}</h3>
              <p className="pg-card__desc">{t.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

export function CompanyFacts({ tone, index }: P) {
  const address = isFilled(FACTS.ADDRESS) ? FACTS.ADDRESS : null;
  const year = foundingYear();
  const certification = isFilled(FACTS.CERTIFICATION) ? FACTS.CERTIFICATION : null;
  const countries = filledList(FACTS.COUNTRIES);
  const facts = [
    address && { k: 'Office address', v: address },
    year && { k: 'Founded', v: String(year) },
    certification && { k: 'Certification', v: certification },
    countries.length && { k: 'Countries we serve', v: countries.join(', ') },
  ].filter(Boolean) as { k: string; v: string }[];
  if (!facts.length) return null;
  return (
    <Section id="company" tone={tone} chapter="Company" className="pg-company" labelledBy="company-t">
      <div className="fl-wrap">
        <Eyebrow index={index}>Company</Eyebrow>
        <Heading id="company-t" text="About Gatecode Technologies" className="fl-h2 pg-h2--wide" />
        <dl className="pg-figures pg-figures--facts">
          {facts.map((f, i) => (
            <div key={f.k} data-reveal style={{ '--d': i * 80 } as CSSVars}>
              <dt>{f.k}</dt>
              <dd>{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
