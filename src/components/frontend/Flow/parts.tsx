import { Fragment, type CSSProperties, type ReactNode } from 'react';

export type CSSVars = CSSProperties & Record<`--${string}`, string | number>;

/** Splits text into masked words for the `data-reveal="words"` animation. */
export function Words({ text, start = 0, accent = [] }: { text: string; start?: number; accent?: number[] }) {
  const words = text.split(' ');
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="w">
            <span style={{ '--i': start + i } as CSSVars} className={accent.includes(i) ? 'fl-accent' : undefined}>
              {w}
            </span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </>
  );
}

export function Eyebrow({ index, children }: { index?: string; children: ReactNode }) {
  return (
    <p className="fl-eyebrow" data-reveal="fade">
      {index ? <span className="fl-eyebrow__idx">( {index} )</span> : null}
      <span className="fl-eyebrow__rule" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export function Arrow({ className = 'fl-arrow' }: { className?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpRight({ className = 'fl-arrow' }: { className?: string }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M4 10L10 4M5 4h5v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
