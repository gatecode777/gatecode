import type { CSSProperties } from 'react';
import type { Shot } from '@/content/work-images';

/**
 * Device frames for client work. Images are real, unedited captures of the
 * client's live site. ImageKit images are resized on ImageKit's side.
 */

/** ImageKit resize (other hosts and local files pass through unchanged). */
export function sized(src: string, width: number) {
  if (!src.includes('ik.imagekit.io')) return src;
  return `${src}${src.includes('?') ? '&' : '?'}tr=w-${width},c-at_max,q-82,f-auto`;
}

function srcSet(src: string, widths: number[]) {
  if (!src.includes('ik.imagekit.io')) return undefined;
  return widths.map((w) => `${sized(src, w)} ${w}w`).join(', ');
}

type ImgProps = { shot: Shot; alt: string; widths: number[]; sizes: string; eager?: boolean; className?: string };

export function Pic({ shot, alt, widths, sizes, eager, className }: ImgProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={sized(shot.src, widths[widths.length - 1])}
      srcSet={srcSet(shot.src, widths)}
      sizes={sizes}
      alt={alt} title={alt}
      width={shot.w}
      height={shot.h}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      className={className}
    />
  );
}

/** Seconds for the hover scroll, so long pages move at a readable speed. */
const scrollTime = (shot: Shot) => `${Math.min(14, Math.max(3, (shot.h / shot.w) * 1.6)).toFixed(1)}s`;

/**
 * Browser window. `mode="hover"`: a top-cropped capture that scrolls to the
 * bottom of the page on hover. `mode="scroll"`: the whole page in a scrollable
 * viewport the visitor can scroll themselves.
 */
export function Browser({
  shot,
  label,
  alt,
  mode = 'hover',
  eager,
  sizes = '(max-width: 900px) 92vw, 46vw',
}: {
  shot: Shot;
  label?: string;
  alt: string;
  mode?: 'hover' | 'scroll' | 'still';
  eager?: boolean;
  sizes?: string;
}) {
  const tall = shot.h / shot.w > 0.8;
  return (
    <div className={`wx-browser wx-browser--${mode}`} style={{ '--dur': scrollTime(shot) } as CSSProperties}>
      <div className="wx-browser__bar" aria-hidden="true">
        <i />
        <i />
        <i />
        {label ? <span>{label}</span> : null}
      </div>
      <div
        className={`wx-browser__view${tall ? ' wx-browser__view--tall' : ''}`}
        tabIndex={mode === 'scroll' ? 0 : undefined}
        role={mode === 'scroll' ? 'region' : undefined}
        aria-label={mode === 'scroll' ? `${alt}, scrollable` : undefined}
      >
        <Pic shot={shot} alt={alt} widths={[640, 768, 960, 1440, 2000]} sizes={sizes} eager={eager} />
      </div>
    </div>
  );
}

export function Phone({ shot, alt, mode = 'hover', sizes = '200px' }: { shot: Shot; alt: string; mode?: 'hover' | 'scroll' | 'still'; sizes?: string }) {
  const tall = shot.h / shot.w > 2.4;
  return (
    <div className={`wx-phone wx-phone--${mode}`} style={{ '--dur': scrollTime(shot) } as CSSProperties}>
      <div
        className={`wx-phone__view${tall ? ' wx-phone__view--tall' : ''}`}
        tabIndex={mode === 'scroll' ? 0 : undefined}
        role={mode === 'scroll' ? 'region' : undefined}
        aria-label={mode === 'scroll' ? `${alt}, scrollable` : undefined}
      >
        <Pic shot={shot} alt={alt} widths={[280, 390, 780]} sizes={sizes} />
      </div>
    </div>
  );
}
