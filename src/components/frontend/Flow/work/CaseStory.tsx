import Link from 'next/link';
import type { Story, Work } from '@/content/work';
import { Pic } from './Frames';
import Showcase from './Showcase';
import './Work.css';

const pad = (n: number) => String(n).padStart(2, '0');

/** Case-study detail body: facts, the site itself, then the story. */
export default function CaseStory({ work, story, next }: { work: Work; story: Story; next?: Work }) {
  return (
    <div className="wx wx-case">
      <dl className="wx-facts" data-reveal>
        <div>
          <dt>Client</dt>
          <dd>{work.name}</dd>
        </div>
        <div>
          <dt>Sector</dt>
          <dd>{work.sector}</dd>
        </div>
        {work.location ? (
          <div>
            <dt>Location</dt>
            <dd>{work.location}</dd>
          </div>
        ) : null}
        <div>
          <dt>What we did</dt>
          <dd>{work.scope}</dd>
        </div>
        <div>
          <dt>Services</dt>
          <dd>
            <ul className="wx-chips">
              {work.services.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </dd>
        </div>
        {work.url ? (
          <div>
            <dt>Website</dt>
            <dd>
              <a href={work.url} target="_blank" rel="noopener noreferrer">
                {work.urlLabel}
                <span aria-hidden="true"> ↗</span>
              </a>
            </dd>
          </div>
        ) : null}
      </dl>
      {work.note ? <p className="wx-note">{work.note}</p> : null}

      <Showcase work={work} />

      <p className="wx-lead" data-reveal>
        {story.intro}
      </p>

      <div className="wx-pair">
        <article className="wx-panel" data-reveal>
          <p className="wx-kicker">
            <span>01</span> The challenge
          </p>
          <p>{story.challenge}</p>
        </article>
        <article className="wx-panel wx-panel--accent" data-reveal>
          <p className="wx-kicker">
            <span>02</span> What we did
          </p>
          <p>{story.solution}</p>
        </article>
      </div>

      <section className="wx-block" aria-labelledby="wx-feats">
        <header className="wx-block__head" data-reveal>
          <p className="wx-kicker">
            <span>03</span> Inside the work
          </p>
          <h2 id="wx-feats">{story.featuresTitle}</h2>
        </header>
        <ol className="wx-feats">
          {story.features.map((f, i) => (
            <li key={f} data-reveal>
              <span aria-hidden="true">{pad(i + 1)}</span>
              {f}
            </li>
          ))}
        </ol>
      </section>

      {story.results?.length || story.tech?.length ? (
        <section className="wx-block wx-block--split" aria-label="Where it stands">
          {story.results?.length ? (
            <div data-reveal>
              <p className="wx-kicker">
                <span>04</span> Where it stands
              </p>
              <ul className="wx-results">
                {story.results.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          ) : null}
          {story.tech?.length ? (
            <div data-reveal>
              <p className="wx-kicker">
                <span>{story.results?.length ? '05' : '04'}</span> Built with
              </p>
              <ul className="wx-chips wx-chips--big">
                {story.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      ) : null}

      {story.conclusion ? (
        <p className="wx-close" data-reveal>
          {story.conclusion}
        </p>
      ) : null}

      {next ? (
        <Link href={`/case-study/${next.slug}`} className="wx-next" data-cursor="Next">
          <span className="wx-next__label">Next case study</span>
          <span className="wx-next__name">
            {next.name}
            <span aria-hidden="true"> →</span>
          </span>
          <span className="wx-next__line">{next.tagline}</span>
          <span className="wx-next__img" aria-hidden="true">
            <Pic shot={next.shots.desktop} alt="" widths={[480, 800]} sizes="320px" />
          </span>
        </Link>
      ) : null}
    </div>
  );
}
