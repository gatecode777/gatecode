import type { ReactNode } from 'react';
import { FlowChrome, Section, type Tone } from './kit';

/**
 * Puts an existing, data-driven page (blog, case studies, portfolio) inside the
 * flow theme: tone switching, chapter label and backdrop. The page's own
 * markup and data loading stay as they were.
 */
export default function Shell({
  hero,
  chapter,
  tone = 'paper',
  after,
  children,
}: {
  hero?: ReactNode;
  chapter: string;
  tone?: Tone;
  after?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flow flow--page" data-tone={hero ? 'ink' : tone}>
      <FlowChrome />
      {hero}
      <Section tone={tone} chapter={chapter} className={`pg-legacy${hero ? '' : ' pg-legacy--top'}`}>
        {children}
      </Section>
      {after}
    </div>
  );
}
