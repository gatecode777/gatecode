import Link from 'next/link';
import type { Work } from '@/content/work';
import { Browser, Phone } from './Frames';
import './Work.css';

const pad = (n: number) => String(n).padStart(2, '0');

/** Case-study index: one large row per client, linking to the full story. */
export default function CaseIndex({ studies }: { studies: Work[] }) {
  return (
    <ol className="wx wx-index">
      {studies.map((x, i) => {
        const href = `/case-study/${x.slug}`;
        return (
          <li className={`wx-row${i % 2 ? ' wx-row--flip' : ''}`} key={x.slug}>
            <Link href={href} className="wx-row__media" tabIndex={-1} aria-hidden="true" data-cursor="Read">
              <Browser shot={x.shots.full || x.shots.desktop} label={x.urlLabel} alt="" mode={x.shots.full ? 'hover' : 'still'} eager={i === 0} sizes="(max-width: 900px) 92vw, 52vw" />
              {x.shots.mobile ? <Phone shot={x.shots.mobileFull || x.shots.mobile} alt="" mode={x.shots.mobileFull ? 'hover' : 'still'} sizes="160px" /> : null}
            </Link>
            <div className="wx-row__body" data-reveal>
              <span className="wx-row__num" aria-hidden="true">
                {pad(i + 1)}
              </span>
              <p className="wx-row__sector">
                {x.sector}
                {x.location ? ` · ${x.location}` : ''}
              </p>
              <h2 className="wx-row__title">
                <Link href={href}>{x.name}</Link>
              </h2>
              <p className="wx-row__lead">{x.tagline}</p>
              <ul className="wx-chips" aria-label="Services">
                {x.services.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <Link href={href} className="wx-link wx-link--solid">
                Read the case study<span className="sr-only">: {x.name}</span>
                <span aria-hidden="true"> →</span>
              </Link>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
