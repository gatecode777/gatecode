import type { ReactNode } from 'react';
import './Data.css';

/* Case-study detail body, built from the admin's content blocks (see models/CaseStudy.ts).
   Each chapter: a sticky numbered heading on the left, the content on the right. */

type Block = { _id?: string; type: string; order: number; isVisible?: boolean; data: Record<string, unknown> };
type Btn = { label?: string; url?: string; openInNewTab?: boolean; style?: string };

const pad = (n: number) => String(n).padStart(2, '0');
const str = (v: unknown) => (typeof v === 'string' ? v : '');
const list = (v: unknown) => (Array.isArray(v) ? v : []);
// bullet items are stored as { id, text } (older ones may be plain strings)
const itemText = (v: unknown) => (typeof v === 'string' ? v : str((v as { text?: unknown } | null)?.text));
// section titles are often typed in capitals ("KEY FEATURES"); show them in sentence case
const sentence = (t: string) => (t && t === t.toUpperCase() ? t.charAt(0) + t.slice(1).toLowerCase() : t);

function Rich({ html, className = 'ss-rich' }: { html: string; className?: string }) {
  if (!html) return null;
  // admin-authored HTML, same as the previous renderer
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

function Chapter({ n, kicker, title, children }: { n: number; kicker: string; title: string; children: ReactNode }) {
  return (
    <section className="ss-ch">
      <header className="ss-ch__head" data-reveal>
        <span className="ss-ch__num" aria-hidden="true">
          {pad(n)}
        </span>
        <p className="ss-ch__kicker">{kicker}</p>
        <h2 className="ss-ch__title">{title}</h2>
      </header>
      <div className="ss-ch__body" data-reveal>
        {children}
      </div>
    </section>
  );
}

function Img({ src, alt, className }: { src: string; alt: string; className?: string }) {
  if (!src) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={className} loading="lazy" decoding="async" />;
}

export default function StudyStory({ blocks, title, cover, summary }: { blocks: Block[]; title: string; cover?: string; summary?: string }) {
  const sorted = [...blocks].filter((b) => b.isVisible !== false).sort((a, b) => a.order - b.order);
  const hero = sorted.find((b) => b.type === 'hero');
  const coverSrc = str(hero?.data?.bannerImage) || cover || '';
  let n = 0;
  const out: ReactNode[] = [];

  sorted.forEach((b, i) => {
    const d = b.data || {};
    const key = b._id || i;
    switch (b.type) {
      case 'hero':
        return;
      case 'text':
        if (str(d.title)) {
          out.push(
            <Chapter key={key} n={++n} kicker="Overview" title={sentence(str(d.title))}>
              <Rich html={str(d.body)} />
            </Chapter>
          );
        } else out.push(<Rich key={key} html={str(d.body)} className="ss-rich ss-rich--lead" />);
        return;
      case 'challenge':
        out.push(
          <Chapter key={key} n={++n} kicker="The challenge" title={sentence(str(d.title)) || 'What needed solving'}>
            <Rich html={str(d.body)} />
          </Chapter>
        );
        return;
      case 'solution':
        out.push(
          <Chapter key={key} n={++n} kicker="What we built" title={sentence(str(d.title)) || 'Our approach'}>
            <Rich html={str(d.body)} />
            <Img src={str(d.image)} alt={`${title}: solution`} className="ss-shot" />
          </Chapter>
        );
        return;
      case 'keyFeatures':
        out.push(
          <Chapter key={key} n={++n} kicker="Inside the build" title={sentence(str(d.title)) || 'Key features'}>
            <ol className="ss-feats">
              {list(d.items)
                .map(itemText)
                .filter(Boolean)
                .map((t, k) => (
                  <li key={k}>
                    <span aria-hidden="true">{pad(k + 1)}</span>
                    {t}
                  </li>
                ))}
            </ol>
          </Chapter>
        );
        return;
      case 'results':
        out.push(
          <Chapter key={key} n={++n} kicker="Outcome" title={sentence(str(d.title)) || 'Results'}>
            <ul className="ss-results">
              {list(d.items)
                .map(itemText)
                .filter(Boolean)
                .map((t, k) => (
                  <li key={k}>{t}</li>
                ))}
            </ul>
          </Chapter>
        );
        return;
      case 'technologies':
        out.push(
          <Chapter key={key} n={++n} kicker="Stack" title={sentence(str(d.title)) || 'Technologies used'}>
            <ul className="ss-tech">
              {list(d.items).map((it, k) => {
                const t = (it || {}) as { name?: string; icon?: string };
                return (
                  <li key={k}>
                    {t.icon ? <Img src={t.icon} alt="" /> : null}
                    <span>{t.name}</span>
                  </li>
                );
              })}
            </ul>
          </Chapter>
        );
        return;
      case 'image':
        if (!str(d.url)) return;
        out.push(
          <figure key={key} className={`ss-figure ss-figure--${str(d.width) || 'full'}`} data-reveal="clip">
            <Img src={str(d.url)} alt={str(d.alt) || str(d.caption) || title} />
            {str(d.caption) ? <figcaption>{str(d.caption)}</figcaption> : null}
          </figure>
        );
        return;
      case 'buttons':
        out.push(
          <div key={key} className="ss-buttons">
            {list(d.buttons).map((x, k) => {
              const btn = (x || {}) as Btn;
              if (!btn.url) return null;
              return (
                <a
                  key={k}
                  href={btn.url}
                  className={btn.style === 'primary' ? 'fl-btn fl-btn--solid' : 'fl-btn'}
                  target={btn.openInNewTab ? '_blank' : undefined}
                  rel={btn.openInNewTab ? 'noopener noreferrer' : undefined}
                  data-magnetic="0.2"
                >
                  <span>{btn.label || 'View'}</span>
                </a>
              );
            })}
          </div>
        );
        return;
      case 'divider':
        out.push(<hr key={key} className="ss-hr" />);
        return;
      case 'twoColumn':
        out.push(
          <div key={key} className="ss-two">
            <Rich html={str(d.leftBody)} />
            {str(d.rightImage) ? <Img src={str(d.rightImage)} alt={title} className="ss-shot" /> : <Rich html={str(d.rightBody)} />}
          </div>
        );
        return;
      default:
        return;
    }
  });

  return (
    <div className="ss">
      {coverSrc ? (
        <figure className="ss-cover" data-reveal="clip">
          <Img src={coverSrc} alt={`${title} website by Gatecode Technologies`} />
        </figure>
      ) : null}
      {out.length ? out : summary ? <p className="ss-rich ss-rich--lead">{summary}</p> : null}
    </div>
  );
}
