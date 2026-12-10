import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/frontend/Flow/page/kit';
import CaseStory from '@/components/frontend/Flow/work/CaseStory';
import { sized } from '@/components/frontend/Flow/work/Frames';
import FlowContact from '@/components/frontend/Flow/FlowContact';
import Shell from '@/components/frontend/Flow/page/Shell';
import { CASE_STUDIES } from '@/content/work';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((s) => ({ slug: s.slug }));
}

const find = (slug: string) => CASE_STUDIES.find((s) => s.slug === slug);

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const study = find(slug);
  if (!study) return {};

  const title = `${study.meta?.title || study.name} | Gatecode Technologies`;
  const description = study.meta?.description || study.tagline;
  const url = `https://www.gatecode.in/case-study/${slug}`;
  const image = sized(study.shots.desktop.src, 1200);

  return {
    title,
    description,
    alternates: { canonical: `/case-study/${slug}` },
    openGraph: {
      type: 'article',
      title,
      description,
      url,
      siteName: 'Gatecode Technologies',
      locale: 'en_US',
      images: [{ url: image, alt: study.name }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export default async function CaseStudyDetailPage({ params }: Params) {
  const { slug } = await params;
  const i = CASE_STUDIES.findIndex((s) => s.slug === slug);
  if (i < 0) notFound();
  const study = CASE_STUDIES[i];
  const next = CASE_STUDIES[(i + 1) % CASE_STUDIES.length];

  return (
    <Shell
      chapter="Case study"
      hero={
        <PageHero
          variant="center"
          shape="growth"
          chapter="Case study"
          crumbs={[
            { name: 'Home', href: '/' },
            { name: 'Case studies', href: '/case-study' },
          ]}
          eyebrow={`Case study · ${study.services.join(' + ')}`}
          title={study.name}
          lead={study.tagline}
        />
      }
      after={<FlowContact index="02" title="Want a project like this?" />}
    >
      <CaseStory work={study} story={study.story} next={next.slug !== study.slug ? next : undefined} />
    </Shell>
  );
}
