import Link from 'next/link';
import './Data.css';

type Study = { _id: string; slug: string; title: string; shortDesc?: string; description?: string; thumbnail?: string };

const pad = (n: number) => String(n).padStart(2, '0');
// Titles are stored in capitals ("DAMRU BY NAMO"); show them in normal case.
const display = (t: string) =>
  t === t.toUpperCase() ? t.toLowerCase().replace(/(^|[\s-])(\p{L})/gu, (_, a: string, b: string) => a + b.toUpperCase()) : t;

/** Case-study index: large alternating rows, each a real link to the full story. */
export default function StudyList({ studies }: { studies: Study[] }) {
  if (!studies.length) {
    return <p className="wk-empty">Case studies are being written up. Ask us for examples from your industry.</p>;
  }
  return (
    <ol className="sl">
      {studies.map((s, i) => {
        const href = `/case-study/${s.slug}`;
        const name = display(s.title);
        return (
          <li className={`sl-row${i % 2 ? ' sl-row--flip' : ''}`} key={s._id}>
            <Link href={href} className="sl-media" data-cursor="Read" tabIndex={-1} aria-hidden="true" data-reveal="clip">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.thumbnail || '/images/portfolio-1.webp'} alt="" loading={i ? 'lazy' : 'eager'} decoding="async" width={900} height={620} />
            </Link>
            <div className="sl-body" data-reveal>
              <span className="sl-num" aria-hidden="true">
                {pad(i + 1)}
              </span>
              <h2 className="sl-title">
                <Link href={href}>{name}</Link>
              </h2>
              {s.shortDesc && <p className="sl-lead">{s.shortDesc}</p>}
              {s.description && s.description !== s.shortDesc && <p className="sl-text">{s.description}</p>}
              <Link href={href} className="sl-more">
                Read how we did it<span className="sr-only">: {name}</span>
                <span aria-hidden="true"> →</span>
              </Link>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
