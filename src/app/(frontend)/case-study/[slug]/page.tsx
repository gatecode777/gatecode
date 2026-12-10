// @ts-nocheck
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/frontend/Flow/page/kit';
import StudyStory from '@/components/frontend/Flow/data/StudyStory';
import FlowContact from '@/components/frontend/Flow/FlowContact';
import Shell from '@/components/frontend/Flow/page/Shell';
import connectDB from '@/lib/db';
import CaseStudyModel from '@/models/CaseStudy';

export const dynamic = 'force-dynamic';

// No database configured (e.g. a local preview): show the 404 page instead of crashing.
// A real outage still errors, so search engines retry rather than drop the page.
function dbMissing(error: unknown): never {
  if (!process.env.MONGODB_URI) notFound();
  throw error;
}

function plain(data: any) {
  return JSON.parse(JSON.stringify(data));
}

export async function generateMetadata({ params }): Promise<Metadata> {
  const { slug } = await params;
  await connectDB().catch(dbMissing);
  const study = await CaseStudyModel.findOne({ slug, isActive: true }).lean();

  if (!study) {
    return {};
  }

  const title = `${study.title} | Gatecode Technologies`;
  const description = study.shortDesc || study.description || undefined;
  const url = `https://www.gatecode.in/case-study/${slug}`;
  const image = study.thumbnail || '/images/og-default.webp';

  return {
    title,
    description,
    alternates: {
      canonical: `/case-study/${slug}`,
    },
    openGraph: {
      type: 'article',
      title,
      description,
      url,
      siteName: 'Gatecode Technologies',
      locale: 'en_US',
      images: [{ url: image, alt: study.title }],
      publishedTime: study.createdAt?.toISOString?.(),
      modifiedTime: study.updatedAt?.toISOString?.(),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

export default async function CaseStudyDetailPage({ params }) {
  const { slug } = await params;

  await connectDB().catch(dbMissing);

  const study = await CaseStudyModel.findOne({ slug, isActive: true }).lean();

  if (!study) {
    notFound();
  }

  const data = plain(study);
  const blocks = data.contentBlocks || [];
  const heroBlock = blocks.find((b) => b.type === 'hero' && b.isVisible !== false);
  const raw = heroBlock?.data?.title || data.title;
  // titles are often stored in capitals; show them in normal case
  const name = raw === raw.toUpperCase() ? raw.toLowerCase().replace(/(^|[\s-])(\p{L})/gu, (_, a, b) => a + b.toUpperCase()) : raw;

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
          eyebrow="Case study"
          title={name}
          lead={heroBlock?.data?.subtitle || data.shortDesc || ''}
        />
      }
      after={<FlowContact index="02" title="Want results like these?" />}
    >
      <StudyStory blocks={blocks} title={name} cover={data.thumbnail} summary={data.description || data.shortDesc} />
    </Shell>
  );
}
