/**
 * Building blocks for every inner page, made from the homepage's design.
 * Server components: the only client code they pull in is the particle field
 * (lazy, WebGL) and whatever form a page adds. Scroll motion comes from the
 * shared engine through `data-*` attributes, exactly as on the homepage.
 */
import Image from 'next/image';
import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';
import { Arrow, ArrowUpRight, Eyebrow, Words, type CSSVars } from '../parts';
import SmokeField from '../SmokeField';
import { lookFor } from '../looks';
import type { ShapeName } from '../smokeShapes';
import { JsonLd, faqLd } from './seo';
import InViewVideo from './InViewVideo';

export type Tone = 'ink' | 'paper';
export type Crumb = { name: string; href: string };
export type Item = { title: string; desc: string };
export type Img = { src: string; alt: string };
export type LinkItem = { label: string; href: string; note?: string };

export const pad = (n: number) => String(n).padStart(2, '0');

/* ---------------------------------------------------------------- text */

/** Plain text with `[label](/href)` links turned into real links. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((p, i) => {
        const m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!m) return <Fragment key={i}>{p}</Fragment>;
        if (/^https?:/.test(m[2]))
          return (
            <a key={i} href={m[2]} className="pg-inline" target="_blank" rel="noopener noreferrer">
              {m[1]}
            </a>
          );
        return (
          <Link key={i} href={m[2]} className="pg-inline">
            {m[1]}
          </Link>
        );
      })}
    </>
  );
}

/** Section heading revealed word by word, last `accent` words highlighted. */
export function Heading({
  text,
  id,
  accent = 2,
  as: Tag = 'h2',
  className = 'fl-h2',
}: {
  text: string;
  id?: string;
  accent?: number;
  as?: 'h2' | 'h3';
  className?: string;
}) {
  const n = text.split(' ').length;
  const acc = Array.from({ length: Math.min(accent, n) }, (_, k) => n - 1 - k);
  return (
    <Tag id={id} className={className} data-reveal="words">
      <Words text={text} accent={acc} />
    </Tag>
  );
}

/** Page title words that rise in on load (no JS needed, so it paints at once). */
function RiseWords({ text, accent = 2, start = 2 }: { text: string; accent?: number; start?: number }) {
  const words = text.split(' ');
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className={i === words.length - 1 ? 'pg-w pg-w--mark' : 'pg-w'}>
            <span
              className={`fl-load-up${i >= words.length - accent ? ' fl-accent' : ''}`}
              style={{ '--i': start + i * 0.45 } as CSSVars}
            >
              {w}
            </span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </>
  );
}

/* ---------------------------------------------------------------- frame */

export function Section({
  id,
  tone,
  chapter,
  className = '',
  labelledBy,
  children,
  scene,
  steps,
  hx,
}: {
  id?: string;
  tone: Tone;
  chapter: string;
  className?: string;
  labelledBy?: string;
  children: ReactNode;
  scene?: 'pin' | 'center' | 'view';
  steps?: number;
  hx?: boolean;
}) {
  return (
    <section
      id={id}
      className={`pg-block ${className}`}
      data-zone={tone}
      data-chapter={chapter}
      aria-labelledby={labelledBy}
      data-scene={scene}
      data-steps={steps}
      data-hx={hx ? '' : undefined}
    >
      {children}
    </section>
  );
}

/** Dark framed particle plate (readable on both tones). */
export function Plate({
  shape,
  label,
  count = 42000,
  pitch,
  spin = 0.07,
  className = '',
  fallback,
  lookKey,
}: {
  shape: ShapeName;
  label?: string;
  count?: number;
  /** Picks the particle look; defaults to the shape name. */
  lookKey?: string;
  pitch?: number;
  spin?: number;
  className?: string;
  fallback?: Img;
}) {
  const look = lookFor(lookKey ?? shape);
  return (
    <div className={`pg-plate fl-smoke ${className}`} aria-hidden="true">
      {fallback ? (
        <div className="pg-plate__img">
          <Image src={fallback.src} alt="" fill sizes="(max-width: 900px) 92vw, 44vw" className="fl-cover" />
        </div>
      ) : null}
      <SmokeField shapes={[shape, look.mix]} auto={look.auto} count={count} pitch={pitch ?? look.pitch} spin={look.spin || spin} color={look.color} size={look.size} wave={look.wave} className="fl-smoke__canvas" />
      <span className="fl-smoke__corner fl-smoke__corner--tl" />
      <span className="fl-smoke__corner fl-smoke__corner--tr" />
      <span className="fl-smoke__corner fl-smoke__corner--br" />
      {label ? (
        <div className="pg-plate__label">
          <span>{label}</span>
        </div>
      ) : null}
    </div>
  );
}

/* ---------------------------------------------------------------- hero */

export function Crumbs({ trail }: { trail: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="pg-crumbs fl-load" style={{ '--i': 0 } as CSSVars}>
      <ol>
        {trail.map((c, i) => (
          <li key={c.href}>
            {i < trail.length - 1 ? <Link href={c.href}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export type HeroProps = {
  variant: 'plate' | 'center' | 'frame';
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  lead: string;
  shape: ShapeName;
  image?: Img;
  plateLabel?: string;
  included?: { title: string; items: LinkItem[] };
  primary?: LinkItem;
  secondary?: LinkItem;
  chapter?: string;
  tone?: Tone;
  children?: ReactNode;
};

function Ctas({ primary, secondary }: Pick<HeroProps, 'primary' | 'secondary'>) {
  if (!primary && !secondary) return null;
  return (
    <div className="pg-hero__ctas fl-load" style={{ '--i': 5 } as CSSVars}>
      {primary ? (
        <Link
          href={primary.href}
          className="fl-btn fl-btn--solid"
          data-magnetic="0.2"
          {...(primary.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          <span>{primary.label}</span>
          <Arrow />
        </Link>
      ) : null}
      {secondary ? (
        <Link href={secondary.href} className="fl-btn fl-btn--ghost">
          <span>{secondary.label}</span>
        </Link>
      ) : null}
    </div>
  );
}

function Included({ title, items, i = 6 }: { title: string; items: LinkItem[]; i?: number }) {
  return (
    <div className="pg-included fl-load" style={{ '--i': i } as CSSVars}>
      <p className="pg-included__title">{title}</p>
      <ol>
        {items.map((it, k) => (
          <li key={it.href + k}>
            <Link href={it.href}>
              <span className="pg-included__num">{pad(k + 1)}</span>
              <span>{it.label}</span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function PageHero(p: HeroProps) {
  const long = p.title.split(' ').length > 6;
  const look = lookFor(p.shape + '|' + p.title);
  const titleCls = `pg-hero__title${long ? ' pg-hero__title--long' : ''}`;
  const head = (
    <>
      <Crumbs trail={p.crumbs} />
      <p className="pg-hero__eyebrow fl-load" style={{ '--i': 1 } as CSSVars}>
        {p.eyebrow}
      </p>
      <h1 className={titleCls}>
        <RiseWords text={p.title} />
      </h1>
    </>
  );
  const lead = (
    <p className="pg-hero__lead fl-load" style={{ '--i': 4 } as CSSVars}>
      <Rich text={p.lead} />
    </p>
  );

  if (p.variant === 'center') {
    return (
      <section className="pg-hero pg-hero--center" data-zone={p.tone ?? 'ink'} data-chapter={p.chapter ?? 'Overview'} aria-label="Introduction">
        <div className="pg-hero__field" aria-hidden="true">
          <SmokeField shapes={[p.shape, look.mix]} auto={look.auto} count={48000} spin={look.spin} pitch={look.pitch} color={look.color} size={look.size} wave={look.wave} className="fl-smoke__canvas" />
        </div>
        <div className="fl-wrap pg-hero__inner">
          {head}
          {lead}
          <Ctas primary={p.primary} secondary={p.secondary} />
          {p.included ? (
            <ul className="pg-chips fl-load" style={{ '--i': 6 } as CSSVars} aria-label={p.included.title}>
              {p.included.items.map((it) => (
                <li key={it.href + it.label}>
                  <Link href={it.href}>{it.label}</Link>
                </li>
              ))}
            </ul>
          ) : null}
          {p.children}
        </div>
      </section>
    );
  }

  if (p.variant === 'frame') {
    return (
      <section className="pg-hero pg-hero--frame" data-zone={p.tone ?? 'ink'} data-chapter={p.chapter ?? 'Overview'} aria-label="Introduction">
        <div className="fl-wrap">
          <div className="pg-hero__top">
            <div>{head}</div>
            <div className="pg-hero__aside">
              {lead}
              <Ctas primary={p.primary} secondary={p.secondary} />
            </div>
          </div>
          <div className="pg-hero__media fl-load" style={{ '--i': 5 } as CSSVars}>
            {p.image ? (
              <Image src={p.image.src} alt={p.image.alt} title={p.image.alt} fill priority sizes="(max-width: 1500px) 94vw, 1440px" className="fl-cover pg-hero__img" />
            ) : null}
            <div className="pg-hero__media-smoke" aria-hidden="true">
              <SmokeField shapes={[p.shape, look.mix]} auto={look.auto} count={40000} spin={look.spin} pitch={look.pitch} color={look.color} size={look.size} wave={look.wave} className="fl-smoke__canvas" />
            </div>
            {p.included ? <Included title={p.included.title} items={p.included.items} i={7} /> : null}
          </div>
          {p.children}
        </div>
      </section>
    );
  }

  return (
    <section className="pg-hero pg-hero--plate" data-zone={p.tone ?? 'ink'} data-chapter={p.chapter ?? 'Overview'} aria-label="Introduction">
      <div className="fl-wrap pg-hero__grid">
        <div className="pg-hero__copy">
          {head}
          {lead}
          <Ctas primary={p.primary} secondary={p.secondary} />
          {p.included ? <Included title={p.included.title} items={p.included.items} /> : null}
          {p.children}
        </div>
        <div className="pg-hero__side fl-load" style={{ '--i': 3 } as CSSVars}>
          <Plate shape={p.shape} label={p.plateLabel} count={46000} fallback={p.image} lookKey={p.shape + '|' + p.title} />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- blocks */

type BlockBase = { id: string; index: string; tone: Tone; chapter: string; eyebrow: string; title: string };

/** Overview paragraphs: a large opening statement, or text beside an image. */
/** Opening sentences (about 20–45 words) for the large statement; the rest reads as body copy. */
function splitLead(text: string): [string, string] {
  const words = text.split(/\s+/).length;
  if (words <= 45) return [text, ''];
  const sentences = text.match(/[^.!?]+[.!?]+(\s+|$)/g) ?? [text];
  let lead = '';
  let k = 0;
  while (k < sentences.length && (lead.split(/\s+/).length < 20 || !lead)) lead += sentences[k++];
  const tail = sentences.slice(k).join('').trim();
  return tail ? [lead.trim(), tail] : [text, ''];
}

export function Intro({
  variant,
  paras,
  image,
  ...b
}: BlockBase & { variant: 'statement' | 'split'; paras: string[]; image?: Img }) {
  const [lead, tail] = splitLead(paras[0] ?? '');
  const first = lead;
  const rest = [tail, ...paras.slice(1)].filter(Boolean);
  if (variant === 'split') {
    return (
      <Section id={b.id} tone={b.tone} chapter={b.chapter} className="pg-intro pg-intro--split" labelledBy={`${b.id}-t`}>
        <div className="fl-wrap pg-intro__grid">
          <div className="pg-intro__media" data-reveal="clip">
            {image ? <Image src={image.src} alt={image.alt} title={image.alt} fill sizes="(max-width: 900px) 92vw, 40vw" className="fl-cover" /> : null}
          </div>
          <div>
            <Eyebrow index={b.index}>{b.eyebrow}</Eyebrow>
            <Heading id={`${b.id}-t`} text={b.title} className="fl-h2 pg-h2--sm" />
            {paras.map((t, i) => (
              <p key={i} className="pg-intro__p" data-reveal style={{ '--d': 80 + i * 60 } as CSSVars}>
                <Rich text={t} />
              </p>
            ))}
          </div>
        </div>
      </Section>
    );
  }
  return (
    <Section id={b.id} tone={b.tone} chapter={b.chapter} className="pg-intro pg-intro--statement" labelledBy={`${b.id}-t`}>
      <div className="fl-wrap">
        <Eyebrow index={b.index}>{b.eyebrow}</Eyebrow>
        <h2 id={`${b.id}-t`} className="pg-kicker" data-reveal>
          {b.title}
        </h2>
        <p className="pg-statement" data-reveal style={{ '--d': 80 } as CSSVars}>
          <Rich text={first} />
        </p>
        {rest.length ? (
          <div className="pg-intro__cols">
            {rest.map((t, i) => (
              <p key={i} data-reveal style={{ '--d': 120 + i * 60 } as CSSVars}>
                <Rich text={t} />
              </p>
            ))}
          </div>
        ) : null}
      </div>
    </Section>
  );
}

/** A list of offerings in one of four layouts. */
export function Offer({
  variant,
  items,
  sub,
  note,
  shape,
  ...b
}: BlockBase & { variant: 'grid' | 'rows' | 'sticky' | 'track'; items: Item[]; sub?: string; note?: string; shape?: ShapeName }) {
  const head = (
    <div className="pg-head">
      <div>
        <Eyebrow index={b.index}>{b.eyebrow}</Eyebrow>
        <Heading id={`${b.id}-t`} text={b.title} />
      </div>
      {sub ? (
        <p className="pg-head__sub" data-reveal style={{ '--d': 120 } as CSSVars}>
          <Rich text={sub} />
        </p>
      ) : null}
    </div>
  );
  const noteEl = note ? (
    <p className="pg-note" data-reveal>
      <Rich text={note} />
    </p>
  ) : null;

  if (variant === 'track') {
    return (
      <Section id={b.id} tone={b.tone} chapter={b.chapter} className="pg-track" labelledBy={`${b.id}-t`} scene="pin" hx>
        <div className="pg-track__stage">
          <div className="fl-wrap">{head}</div>
          <div className="pg-track__viewport">
            <ol className="pg-track__list" data-hx-track>
              {items.map((it, i) => (
                <li key={it.title} className="pg-track__card">
                  <span className="pg-num">{pad(i + 1)}</span>
                  <h3 className="pg-card__title">{it.title}</h3>
                  <p className="pg-card__desc"><Rich text={it.desc} /></p>
                </li>
              ))}
            </ol>
          </div>
          <div className="fl-wrap pg-track__progress" aria-hidden="true">
            <span className="pg-track__bar">
              <span />
            </span>
            <span className="pg-track__hint">Keep scrolling</span>
          </div>
        </div>
      </Section>
    );
  }

  if (variant === 'sticky') {
    return (
      <Section id={b.id} tone={b.tone} chapter={b.chapter} className="pg-offer pg-offer--sticky" labelledBy={`${b.id}-t`}>
        <div className="fl-wrap pg-sticky">
          <div className="pg-sticky__side">
            <Eyebrow index={b.index}>{b.eyebrow}</Eyebrow>
            <Heading id={`${b.id}-t`} text={b.title} className="fl-h2 pg-h2--sm" />
            {sub ? (
              <p className="pg-head__sub" data-reveal>
                <Rich text={sub} />
              </p>
            ) : null}
            {shape ? <Plate shape={shape} className="pg-sticky__plate" count={30000} /> : null}
          </div>
          <ol className="pg-sticky__list">
            {items.map((it, i) => (
              <li key={it.title} data-reveal style={{ '--d': (i % 2) * 60 } as CSSVars}>
                <span className="pg-big-num" aria-hidden="true">
                  {pad(i + 1)}
                </span>
                <div>
                  <h3 className="pg-card__title">{it.title}</h3>
                  <p className="pg-card__desc"><Rich text={it.desc} /></p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        {noteEl ? <div className="fl-wrap">{noteEl}</div> : null}
      </Section>
    );
  }

  if (variant === 'rows') {
    return (
      <Section id={b.id} tone={b.tone} chapter={b.chapter} className="pg-offer pg-offer--rows" labelledBy={`${b.id}-t`}>
        <div className="fl-wrap">
          {head}
          <ol className="pg-rows">
            {items.map((it, i) => (
              <li key={it.title} data-reveal style={{ '--d': (i % 3) * 50 } as CSSVars}>
                <span className="pg-num">{pad(i + 1)}</span>
                <h3 className="pg-rows__title">{it.title}</h3>
                <p className="pg-card__desc"><Rich text={it.desc} /></p>
              </li>
            ))}
          </ol>
          {noteEl}
        </div>
      </Section>
    );
  }

  return (
    <Section id={b.id} tone={b.tone} chapter={b.chapter} className="pg-offer pg-offer--grid" labelledBy={`${b.id}-t`}>
      <div className="fl-wrap">
        {head}
        <ol className="pg-cards">
          {items.map((it, i) => (
            <li key={it.title} className="pg-card" data-reveal style={{ '--d': (i % 4) * 70 } as CSSVars}>
              <span className="pg-num">{pad(i + 1)}</span>
              <h3 className="pg-card__title">{it.title}</h3>
              <p className="pg-card__desc"><Rich text={it.desc} /></p>
            </li>
          ))}
        </ol>
        {noteEl}
      </div>
    </Section>
  );
}

const Check = () => (
  <svg className="pg-check" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path d="M3.5 9.5l3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Why-us copy plus a benefits list. */
export function Why({
  variant,
  paras,
  listTitle,
  list,
  image,
  ...b
}: BlockBase & { variant: 'check' | 'statements'; paras: string[]; listTitle: string; list: string[]; image?: Img }) {
  if (variant === 'statements') {
    return (
      <Section id={b.id} tone={b.tone} chapter={b.chapter} className="pg-why pg-why--statements" labelledBy={`${b.id}-t`}>
        <div className="fl-wrap">
          <Eyebrow index={b.index}>{b.eyebrow}</Eyebrow>
          <Heading id={`${b.id}-t`} text={b.title} className="fl-h2 pg-h2--wide" />
          <div className="pg-intro__cols pg-why__paras">
            {paras.map((t, i) => (
              <p key={i} data-reveal style={{ '--d': 80 + i * 60 } as CSSVars}>
                <Rich text={t} />
              </p>
            ))}
          </div>
          <h3 className="pg-kicker pg-why__list-title" data-reveal>
            {listTitle}
          </h3>
          <ol className="pg-statements">
            {list.map((t, i) => (
              <li key={i} data-reveal style={{ '--d': (i % 3) * 70 } as CSSVars}>
                <span className="pg-num">{pad(i + 1)}</span>
                <p>{t}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>
    );
  }
  return (
    <Section id={b.id} tone={b.tone} chapter={b.chapter} className="pg-why pg-why--check" labelledBy={`${b.id}-t`}>
      <div className="fl-wrap pg-why__grid">
        <div>
          <Eyebrow index={b.index}>{b.eyebrow}</Eyebrow>
          <Heading id={`${b.id}-t`} text={b.title} className="fl-h2 pg-h2--sm" />
          {paras.map((t, i) => (
            <p key={i} className="pg-intro__p" data-reveal style={{ '--d': 80 + i * 60 } as CSSVars}>
              <Rich text={t} />
            </p>
          ))}
          {image ? (
            <div className="pg-why__media" data-reveal="clip">
              <Image src={image.src} alt={image.alt} title={image.alt} fill sizes="(max-width: 900px) 92vw, 40vw" className="fl-cover" />
            </div>
          ) : null}
        </div>
        <div className="pg-why__card" data-reveal style={{ '--d': 120 } as CSSVars}>
          <h3 className="pg-included__title">{listTitle}</h3>
          <ul className="pg-checks">
            {list.map((t, i) => (
              <li key={i}>
                <Check />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

/** Process steps: a scroll-drawn rail, a timeline, or numbered cards. */
export function Steps({
  variant,
  steps,
  sub,
  ...b
}: BlockBase & { variant: 'rail' | 'timeline' | 'cards'; steps: Item[]; sub?: string[] }) {
  const subEl = sub?.length ? (
    <div className="pg-head__sub">
      {sub.map((t, i) => (
        <p key={i} data-reveal style={{ '--d': 100 + i * 60 } as CSSVars}>
          <Rich text={t} />
        </p>
      ))}
    </div>
  ) : null;

  if (variant === 'rail') {
    return (
      <Section id={b.id} tone={b.tone} chapter={b.chapter} className="pg-steps pg-steps--rail" labelledBy={`${b.id}-t`}>
        <div className="fl-wrap pg-sticky">
          <div className="pg-sticky__side">
            <Eyebrow index={b.index}>{b.eyebrow}</Eyebrow>
            <Heading id={`${b.id}-t`} text={b.title} className="fl-h2 pg-h2--sm" />
            {subEl}
          </div>
          <ol className="pg-rail" data-scene="center" style={{ '--n': steps.length } as CSSVars}>
            <span className="pg-rail__line" aria-hidden="true">
              <span className="pg-rail__fill" />
            </span>
            {steps.map((s, i) => (
              <li key={s.title} data-reveal>
                <span className="pg-rail__dot" aria-hidden="true" />
                <span className="pg-num">Step {pad(i + 1)}</span>
                <h3 className="pg-card__title">{s.title}</h3>
                <p className="pg-card__desc"><Rich text={s.desc} /></p>
              </li>
            ))}
          </ol>
        </div>
      </Section>
    );
  }
  if (variant === 'timeline') {
    return (
      <Section id={b.id} tone={b.tone} chapter={b.chapter} className="pg-steps pg-steps--timeline" labelledBy={`${b.id}-t`}>
        <div className="fl-wrap">
          <div className="pg-head">
            <div>
              <Eyebrow index={b.index}>{b.eyebrow}</Eyebrow>
              <Heading id={`${b.id}-t`} text={b.title} />
            </div>
            {subEl}
          </div>
          <ol className="pg-timeline" data-scene="center" style={{ '--n': steps.length } as CSSVars}>
            <span className="pg-timeline__line" aria-hidden="true">
              <span className="pg-timeline__fill" />
            </span>
            {steps.map((s, i) => (
              <li key={s.title} data-reveal style={{ '--d': i * 70 } as CSSVars}>
                <span className="pg-timeline__dot" aria-hidden="true" />
                <span className="pg-num">{pad(i + 1)}</span>
                <h3 className="pg-card__title">{s.title}</h3>
                <p className="pg-card__desc"><Rich text={s.desc} /></p>
              </li>
            ))}
          </ol>
        </div>
      </Section>
    );
  }
  return (
    <Section id={b.id} tone={b.tone} chapter={b.chapter} className="pg-steps pg-steps--cards" labelledBy={`${b.id}-t`}>
      <div className="fl-wrap">
        <div className="pg-head">
          <div>
            <Eyebrow index={b.index}>{b.eyebrow}</Eyebrow>
            <Heading id={`${b.id}-t`} text={b.title} />
          </div>
          {subEl}
        </div>
        <ol className="pg-stepcards">
          {steps.map((s, i) => (
            <li key={s.title} data-reveal style={{ '--d': (i % 3) * 80 } as CSSVars}>
              <span className="pg-outline-num" aria-hidden="true">
                {pad(i + 1)}
              </span>
              <h3 className="pg-card__title">{s.title}</h3>
              <p className="pg-card__desc"><Rich text={s.desc} /></p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/** Industries: a list with an image mosaic, or a moving ticker. */
export function Industries({
  variant,
  items,
  images = [],
  ...b
}: BlockBase & { variant: 'mosaic' | 'marquee'; items: string[]; images?: Img[] }) {
  if (variant === 'marquee') {
    const row = (
      <ul className="pg-ticker__list">
        {items.map((t) => (
          <li key={t}>
            <span>{t}</span>
            <span className="pg-ticker__star" aria-hidden="true">
              /
            </span>
          </li>
        ))}
      </ul>
    );
    return (
      <Section id={b.id} tone={b.tone} chapter={b.chapter} className="pg-ind pg-ind--marquee" labelledBy={`${b.id}-t`}>
        <div className="fl-wrap">
          <Eyebrow index={b.index}>{b.eyebrow}</Eyebrow>
          <Heading id={`${b.id}-t`} text={b.title} />
        </div>
        <div className="fl-marquee pg-ticker" data-inview>
          <div className="fl-marquee__track">
            {row}
            <div aria-hidden="true">{row}</div>
          </div>
        </div>
        {images.length ? (
          <div className="fl-wrap pg-ind__strip">
            {images.slice(0, 5).map((im, i) => (
              <div key={im.src} className="pg-ind__tile" data-reveal="clip" style={{ '--d': i * 60 } as CSSVars}>
                <Image src={im.src} alt={im.alt} title={im.alt} fill sizes="(max-width: 900px) 46vw, 18vw" className="fl-cover" />
              </div>
            ))}
          </div>
        ) : null}
      </Section>
    );
  }
  return (
    <Section id={b.id} tone={b.tone} chapter={b.chapter} className="pg-ind pg-ind--mosaic" labelledBy={`${b.id}-t`}>
      <div className="fl-wrap pg-ind__grid">
        <div>
          <Eyebrow index={b.index}>{b.eyebrow}</Eyebrow>
          <Heading id={`${b.id}-t`} text={b.title} className="fl-h2 pg-h2--sm" />
          <ul className="pg-ind__list">
            {items.map((t, i) => (
              <li key={t} data-reveal style={{ '--d': i * 40 } as CSSVars}>
                <span className="pg-num">{pad(i + 1)}</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
        {images.length ? (
          <div className="pg-mosaic">
            {images.slice(0, 5).map((im, i) => (
              <div key={im.src} className={`pg-mosaic__tile pg-mosaic__tile--${i + 1}`} data-reveal="clip" style={{ '--d': i * 70 } as CSSVars}>
                <Image src={im.src} alt={im.alt} title={im.alt} fill sizes="(max-width: 900px) 46vw, 22vw" className="fl-cover" />
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </Section>
  );
}

/** Questions and answers, all in the HTML, plus matching FAQPage data. */
export function Faq({ items, ...b }: BlockBase & { items: { question: string; answer: string }[] }) {
  if (!items.length) return null;
  return (
    <Section id={b.id} tone={b.tone} chapter={b.chapter} className="pg-faq" labelledBy={`${b.id}-t`}>
      <JsonLd data={faqLd(items)} />
      <div className="fl-wrap pg-sticky">
        <div className="pg-sticky__side">
          <Eyebrow index={b.index}>{b.eyebrow}</Eyebrow>
          <Heading id={`${b.id}-t`} text={b.title} className="fl-h2 pg-h2--sm" />
        </div>
        <div className="pg-faq__list">
          {items.map((f, i) => (
            <details key={i} className="pg-faq__item" data-reveal style={{ '--d': (i % 4) * 40 } as CSSVars}>
              <summary>
                <span className="pg-num">{pad(i + 1)}</span>
                <span className="pg-faq__q">{f.question}</span>
                <span className="pg-faq__icon" aria-hidden="true" />
              </summary>
              <p className="pg-faq__a">
                <Rich text={f.answer} />
              </p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

/** "Keep exploring" links to related pages. */
export function Related({ links, places, ...b }: BlockBase & { links: LinkItem[]; places?: LinkItem[] }) {
  return (
    <Section id={b.id} tone={b.tone} chapter={b.chapter} className="pg-related" labelledBy={`${b.id}-t`}>
      <div className="fl-wrap">
        <div className="pg-head">
          <div>
            <Eyebrow index={b.index}>{b.eyebrow}</Eyebrow>
            <Heading id={`${b.id}-t`} text={b.title} />
          </div>
        </div>
        <ul className="pg-links">
          {links.map((l, i) => (
            <li key={l.href} data-reveal style={{ '--d': (i % 4) * 60 } as CSSVars}>
              <Link href={l.href} className="pg-links__a">
                <span className="pg-links__label">{l.label}</span>
                {l.note ? <span className="pg-links__note">{l.note}</span> : null}
                <ArrowUpRight className="pg-links__arrow" />
              </Link>
            </li>
          ))}
        </ul>
        {places?.length ? (
          <p className="pg-places" data-reveal>
            <span className="pg-places__label">Also serving</span>
            {places.map((p, i) => (
              <Fragment key={p.href}>
                <Link href={p.href} className="pg-inline">
                  {p.label}
                </Link>
                {i < places.length - 1 ? <span aria-hidden="true"> · </span> : null}
              </Fragment>
            ))}
          </p>
        ) : null}
      </div>
    </Section>
  );
}

/** Two large statement cards side by side (vision / mission, before / after). */
export function Pair({ cards, ...b }: BlockBase & { cards: { title: string; text: string; image?: Img }[] }) {
  return (
    <Section id={b.id} tone={b.tone} chapter={b.chapter} className="pg-pair" labelledBy={`${b.id}-t`}>
      <div className="fl-wrap">
        <Eyebrow index={b.index}>{b.eyebrow}</Eyebrow>
        <Heading id={`${b.id}-t`} text={b.title} />
        <div className="pg-pair__grid">
          {cards.map((c, i) => (
            <article key={c.title} className="pg-pair__card" data-reveal style={{ '--d': i * 100 } as CSSVars}>
              {c.image ? (
                <div className="pg-pair__media">
                  <Image src={c.image.src} alt={c.image.alt} title={c.image.alt} fill sizes="(max-width: 900px) 92vw, 44vw" className="fl-cover" />
                </div>
              ) : null}
              <h3 className="pg-pair__title">{c.title}</h3>
              <p className="pg-pair__text">
                <Rich text={c.text} />
              </p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}

/** Cards with a picture on top. */
export function MediaCards({
  items,
  sub,
  ...b
}: BlockBase & { sub?: string; items: { title: string; desc?: string; image: Img; href?: string }[] }) {
  return (
    <Section id={b.id} tone={b.tone} chapter={b.chapter} className="pg-mcards" labelledBy={`${b.id}-t`}>
      <div className="fl-wrap">
        <div className="pg-head">
          <div>
            <Eyebrow index={b.index}>{b.eyebrow}</Eyebrow>
            <Heading id={`${b.id}-t`} text={b.title} />
          </div>
          {sub ? (
            <p className="pg-head__sub" data-reveal>
              <Rich text={sub} />
            </p>
          ) : null}
        </div>
        <ul className={`pg-mcards__list pg-mcards__list--${items.length % 3 === 0 && items.length % 4 !== 0 ? 3 : Math.min(items.length, 4)}`}>
          {items.map((it, i) => {
            const body = (
              <>
                <div className="pg-mcards__media" data-reveal="clip" style={{ '--d': i * 70 } as CSSVars}>
                  <Image src={it.image.src} alt={it.image.alt} title={it.image.alt} fill sizes="(max-width: 900px) 92vw, 25vw" className="fl-cover" />
                </div>
                <span className="pg-num">{pad(i + 1)}</span>
                <h3 className="pg-card__title">{it.title}</h3>
                {it.desc ? <p className="pg-card__desc"><Rich text={it.desc} /></p> : null}
              </>
            );
            return (
              <li key={it.title} className="pg-mcards__item">
                {it.href ? (
                  <Link href={it.href} className="pg-mcards__link">
                    {body}
                  </Link>
                ) : (
                  body
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}

/** Rows with a title, a line of text, a bullet list and a picture — for service lines. */
export function Lines({
  rows,
  sub,
  ...b
}: BlockBase & { sub?: string; rows: { title: string; desc: string; points: string[]; image?: Img; href?: string }[] }) {
  return (
    <Section id={b.id} tone={b.tone} chapter={b.chapter} className="pg-lines" labelledBy={`${b.id}-t`}>
      <div className="fl-wrap">
        <div className="pg-head">
          <div>
            <Eyebrow index={b.index}>{b.eyebrow}</Eyebrow>
            <Heading id={`${b.id}-t`} text={b.title} />
          </div>
          {sub ? (
            <p className="pg-head__sub" data-reveal>
              <Rich text={sub} />
            </p>
          ) : null}
        </div>
        <ol className="pg-lines__list">
          {rows.map((r, i) => (
            <li key={r.title} className="pg-lines__row" data-reveal>
              <span className="pg-num">{pad(i + 1)}</span>
              <div className="pg-lines__text">
                <h3 className="pg-rows__title">{r.title}</h3>
                <p className="pg-card__desc"><Rich text={r.desc} /></p>
                {r.href ? (
                  <Link href={r.href} className="fl-link pg-lines__more">
                    <span>Explore {r.title.toLowerCase()}</span>
                    <Arrow />
                  </Link>
                ) : null}
              </div>
              <ul className="pg-lines__points">
                {r.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              {r.image ? (
                <div className="pg-lines__media" data-reveal="clip">
                  <Image src={r.image.src} alt={r.image.alt} title={r.image.alt} fill sizes="(max-width: 900px) 92vw, 22vw" className="fl-cover" />
                </div>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/** Steps with a photo each, joined by a rail that draws with scroll (homepage process style). */
export function MediaSteps({
  steps,
  sub,
  ...b
}: BlockBase & { sub?: string; steps: { title: string; kicker?: string; desc: string; image: Img }[] }) {
  return (
    <Section id={b.id} tone={b.tone} chapter={b.chapter} className="fl-process pg-msteps" labelledBy={`${b.id}-t`}>
      <div className="fl-wrap">
        <div className="fl-process__head">
          <Eyebrow index={b.index}>{b.eyebrow}</Eyebrow>
          <Heading id={`${b.id}-t`} text={b.title} />
          {sub ? (
            <p className="pg-head__sub" data-reveal>
              <Rich text={sub} />
            </p>
          ) : null}
        </div>
        <ol className="fl-steps" data-scene="center" style={{ '--n': steps.length } as CSSVars}>
          <span className="fl-steps__rail" aria-hidden="true">
            <span className="fl-steps__fill" />
          </span>
          {steps.map((s, i) => (
            <li key={s.title} className="fl-step" style={{ '--i': i } as CSSVars}>
              <span className="fl-step__dot" aria-hidden="true" />
              <div className="fl-step__text" data-reveal>
                <span className="fl-step__num">Step {pad(i + 1)}</span>
                <h3 className="fl-step__title">{s.title}</h3>
                {s.kicker ? <p className="pg-msteps__kicker">{s.kicker}</p> : null}
                <p className="fl-step__desc"><Rich text={s.desc} /></p>
              </div>
              <div className="fl-step__media" data-reveal="clip" style={{ '--d': 80 } as CSSVars}>
                <Image src={s.image.src} alt={s.image.alt} title={s.image.alt} fill sizes="(max-width: 900px) 92vw, 40vw" className="fl-cover" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/** A plain section with a heading and any content (forms, prose, maps). */
export function Panel({
  children,
  sub,
  className = '',
  wide = false,
  ...b
}: BlockBase & { children: ReactNode; sub?: string; className?: string; wide?: boolean }) {
  return (
    <Section id={b.id} tone={b.tone} chapter={b.chapter} className={`pg-panel ${className}`} labelledBy={`${b.id}-t`}>
      <div className="fl-wrap">
        <div className={wide ? 'pg-head' : 'pg-panel__head'}>
          <div>
            <Eyebrow index={b.index}>{b.eyebrow}</Eyebrow>
            <Heading id={`${b.id}-t`} text={b.title} />
          </div>
          {sub ? (
            <p className="pg-head__sub" data-reveal>
              <Rich text={sub} />
            </p>
          ) : null}
        </div>
        {children}
      </div>
    </Section>
  );
}

/** A big index of categories, each with its sub-pages as chips (services hub, locations hub). */
export function Directory({
  groups,
  sub,
  ...b
}: BlockBase & { sub?: string; groups: { title: string; href: string; desc: string; links: LinkItem[] }[] }) {
  return (
    <Section id={b.id} tone={b.tone} chapter={b.chapter} className="pg-dir" labelledBy={`${b.id}-t`}>
      <div className="fl-wrap">
        <div className="pg-head">
          <div>
            <Eyebrow index={b.index}>{b.eyebrow}</Eyebrow>
            <Heading id={`${b.id}-t`} text={b.title} />
          </div>
          {sub ? (
            <p className="pg-head__sub" data-reveal>
              <Rich text={sub} />
            </p>
          ) : null}
        </div>
        <ol className="pg-dir__list">
          {groups.map((g, i) => (
            <li key={g.href} className="pg-dir__row" data-reveal>
              <span className="pg-num">{pad(i + 1)}</span>
              <div className="pg-dir__main">
                <h3 className="pg-dir__title">
                  <Link href={g.href}>
                    {g.title}
                    <Arrow />
                  </Link>
                </h3>
                <p className="pg-card__desc">{g.desc}</p>
              </div>
              {g.links.length ? (
                <ul className="pg-chips pg-dir__chips">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/** Tools and technologies, grouped. */
export function Stack({ groups, sub, ...b }: BlockBase & { sub?: string; groups: { title: string; items: string[] }[] }) {
  return (
    <Section id={b.id} tone={b.tone} chapter={b.chapter} className="pg-stack2" labelledBy={`${b.id}-t`}>
      <div className="fl-wrap">
        <div className="pg-head">
          <div>
            <Eyebrow index={b.index}>{b.eyebrow}</Eyebrow>
            <Heading id={`${b.id}-t`} text={b.title} />
          </div>
          {sub ? (
            <p className="pg-head__sub" data-reveal>
              <Rich text={sub} />
            </p>
          ) : null}
        </div>
        <div className={`pg-stack2__grid pg-stack2__grid--${Math.min(groups.length, 5)}`}>
          {groups.map((g, i) => (
            <div key={g.title} className="pg-stack2__col" data-reveal style={{ '--d': i * 70 } as CSSVars}>
              <h3 className="pg-stack2__title">
                <span className="pg-num">{pad(i + 1)}</span>
                {g.title}
              </h3>
              <ul>
                {g.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/** A process shown as a looping video beside a numbered list of stages. */
export function VideoSteps({
  steps,
  video,
  poster,
  sub,
  ...b
}: BlockBase & { steps: string[]; video: string; poster: string; sub?: string }) {
  return (
    <Section id={b.id} tone={b.tone} chapter={b.chapter} className="pg-vsteps" labelledBy={`${b.id}-t`}>
      <div className="fl-wrap pg-vsteps__grid">
        <div className="pg-vsteps__copy">
          <Eyebrow index={b.index}>{b.eyebrow}</Eyebrow>
          <Heading id={`${b.id}-t`} text={b.title} />
          {sub ? (
            <p className="pg-head__sub" data-reveal>
              <Rich text={sub} />
            </p>
          ) : null}
          <ol className="pg-vsteps__list">
            {steps.map((s, i) => (
              <li key={s} data-reveal style={{ '--d': i * 60 } as CSSVars}>
                <span className="pg-num">{pad(i + 1)}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="pg-vsteps__media" data-reveal="clip">
          <InViewVideo src={video} poster={poster} label={b.title} />
        </div>
      </div>
    </Section>
  );
}

/** Three-column comparison: feature, the usual option, ours. */
export function Compare({
  rows,
  them,
  us = 'Gatecode',
  sub,
  ...b
}: BlockBase & { rows: [string, string, string][]; them: string; us?: string; sub?: string }) {
  return (
    <Section id={b.id} tone={b.tone} chapter={b.chapter} className="pg-compare" labelledBy={`${b.id}-t`}>
      <div className="fl-wrap">
        <div className="pg-head">
          <div>
            <Eyebrow index={b.index}>{b.eyebrow}</Eyebrow>
            <Heading id={`${b.id}-t`} text={b.title} />
          </div>
          {sub ? (
            <p className="pg-head__sub" data-reveal>
              <Rich text={sub} />
            </p>
          ) : null}
        </div>
        <div className="pg-compare__table" role="table" aria-label={b.title}>
          <div className="pg-compare__row pg-compare__row--head" role="row">
            <span role="columnheader">What matters</span>
            <span role="columnheader">{them}</span>
            <span role="columnheader">{us}</span>
          </div>
          {rows.map(([f, bad, good], i) => (
            <div key={f} className="pg-compare__row" role="row" data-reveal style={{ '--d': i * 60 } as CSSVars}>
              <span role="rowheader" className="pg-compare__feat">
                {f}
              </span>
              <span role="cell" className="pg-compare__bad">
                {bad}
              </span>
              <span role="cell" className="pg-compare__good">
                {good}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/** Wraps a page: tone switching, chapter label, fixed backdrop. */
export { default as FlowChrome } from '../FlowChrome';
