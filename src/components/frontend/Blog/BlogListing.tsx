// @ts-nocheck
import type { Metadata } from 'next';
import Link from 'next/link';
import FlowContact from '@/components/frontend/Flow/FlowContact';
import { PageHero } from '@/components/frontend/Flow/page/kit';
import Shell from '@/components/frontend/Flow/page/Shell';
import { notFound } from 'next/navigation';
import './Blog.css';
import PostTile from '@/components/frontend/Flow/data/PostTile';
import connectDB from '@/lib/db';
import BlogPost from '@/models/BlogPost';
import BlogCategory from '@/models/BlogCategory';

export const SITE_URL = 'https://www.gatecode.in';
export const postsPerPage = 6;

const DEFAULT_TITLE = 'IT, Software & Web Development Blog | Gatecode Technologies';
const DEFAULT_DESC =
  'Explore the latest insights, trends, and expert articles on software development, web engineering, digital marketing, UI/UX design, and IT outsourcing.';

function plain(data) {
  return JSON.parse(JSON.stringify(data));
}

/** Clean, crawlable URL for a category + page. "all" / undefined => /blog */
export function blogHref(page, categorySlug) {
  const base = categorySlug && categorySlug !== 'all' ? `/blog/category/${categorySlug}` : '/blog';
  return page > 1 ? `${base}/page/${page}` : base;
}

async function getBlogCategories() {
  const [categories, totalCount, categoryCounts] = await Promise.all([
    BlogCategory.find({ isActive: true }).sort({ order: 1, name: 1 }).select('_id name slug description').lean(),
    BlogPost.countDocuments({ status: 'published', isActive: true }),
    BlogPost.aggregate([
      { $match: { status: 'published', isActive: true, categoryId: { $ne: null } } },
      { $group: { _id: '$categoryId', count: { $sum: 1 } } },
    ]),
  ]);

  const countMap = new Map(categoryCounts.map(item => [String(item._id), item.count]));

  return [
    { _id: 'all', name: 'All', slug: 'all', count: totalCount },
    ...categories.map(category => ({
      ...category,
      _id: String(category._id),
      count: countMap.get(String(category._id)) || 0,
    })),
  ];
}

function getPageNumbers(currentPage, totalPages) {
  const maxVisible = 5;
  const pages = [];

  if (totalPages <= maxVisible) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
    return pages;
  }

  let start = Math.max(2, currentPage - 1);
  let end = Math.min(totalPages - 1, currentPage + 1);

  if (currentPage <= 3) {
    start = 2;
    end = 4;
  } else if (currentPage >= totalPages - 2) {
    start = totalPages - 3;
    end = totalPages - 1;
  }

  pages.push(1);
  if (start > 2) pages.push('...');
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < totalPages - 1) pages.push('...');
  pages.push(totalPages);

  return pages;
}

/**
 * Metadata for /blog and /blog/category/<slug> (with optional /page/<n>).
 * Every variant gets a unique title and a self-referencing canonical.
 */
export async function getBlogListingMetadata({ categorySlug = 'all', page = 1 }): Promise<Metadata> {
  try {
    await connectDB();
  } catch {
    return { title: DEFAULT_TITLE, description: DEFAULT_DESC, alternates: { canonical: `${SITE_URL}${blogHref(page, categorySlug)}` } };
  }

  let title = DEFAULT_TITLE;
  let description = DEFAULT_DESC;

  if (categorySlug !== 'all') {
    const category = await BlogCategory.findOne({ slug: categorySlug, isActive: true })
      .select('name description')
      .lean();
    if (!category) return { title: 'Category not found', robots: { index: false, follow: false } };

    title = `${category.name} Articles & Insights | Gatecode Technologies Blog`;
    description =
      category.description?.trim() ||
      `Read the latest ${category.name} articles, insights and guides from the Gatecode Technologies team.`;
  }

  if (page > 1) title = title.replace(' | ', ` - Page ${page} | `);

  const path = blogHref(page, categorySlug);
  const url = `${SITE_URL}${path}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Gatecode Technologies',
      locale: 'en_US',
      type: 'website',
      images: [{ url: '/images/og-default.webp', width: 1200, height: 630, alt: 'Gatecode Technologies' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/images/og-default.webp'] },
  };
}

export default async function BlogListing({ categorySlug = 'all', currentPage = 1 }) {
  // If the database is unreachable, still render /blog (with no posts) instead of an error.
  let categories;
  let offline = false;
  try {
    await connectDB();
    categories = await getBlogCategories();
  } catch (error) {
    console.error('blog: database unavailable', error);
    offline = true;
    categories = [{ _id: 'all', name: 'All', slug: 'all', count: 0 }];
  }
  const activeCat = categories.find(cat => cat.slug === categorySlug);
  if (!activeCat) notFound();

  const filter = { status: 'published', isActive: true };
  if (activeCat._id !== 'all') filter.categoryId = activeCat._id;

  const [posts, totalPosts] = offline
    ? [[], 0]
    : await Promise.all([
        BlogPost.find(filter)
          .populate('categoryId', 'name slug')
          .sort({ publishedAt: -1, createdAt: -1 })
          .skip((currentPage - 1) * postsPerPage)
          .limit(postsPerPage)
          .select('-contentBlocks')
          .lean(),
        BlogPost.countDocuments(filter),
      ]);

  const totalPages = Math.max(1, Math.ceil(totalPosts / postsPerPage));
  // Out-of-range pages are real 404s, not soft-404 empty lists
  if (currentPage > totalPages) notFound();

  const pageNumbers = getPageNumbers(currentPage, totalPages);
  const visiblePosts = plain(posts);
  const sidebarCats = plain(categories);
  const isCategory = activeCat.slug !== 'all';

  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Company', item: `${SITE_URL}/about` },
    { '@type': 'ListItem', position: 3, name: 'Blog', item: `${SITE_URL}/blog` },
  ];
  if (isCategory) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 4,
      name: activeCat.name,
      item: `${SITE_URL}${blogHref(1, activeCat.slug)}`,
    });
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  };

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: isCategory ? `${activeCat.name} - Gatecode Technologies Blog` : 'Gatecode Technologies Tech Blog',
    description: 'Latest insights on software engineering, web development, UI/UX design, digital marketing, and cloud tech.',
    publisher: {
      '@type': 'Organization',
      name: 'Gatecode Technologies Pvt. Ltd.',
      url: SITE_URL,
    },
  };

  return (
    <Shell
      chapter={isCategory ? activeCat.name : 'Articles'}
      hero={
        <PageHero
          variant="center"
          shape="doc"
          crumbs={[
            { name: 'Home', href: '/' },
            { name: 'Blog', href: '/blog' },
            ...(isCategory ? [{ name: activeCat.name, href: blogHref(1, activeCat.slug) }] : []),
          ]}
          eyebrow={currentPage > 1 ? `Blog · page ${currentPage}` : 'Blog · insights'}
          title={isCategory ? activeCat.name : 'Our blogs & insights'}
          lead={
            isCategory && activeCat.description
              ? activeCat.description
              : 'Explore expert articles, tech insights, and industry trends on software engineering, web development, UI/UX, and IT outsourcing.'
          }
        />
      }
      after={<FlowContact index="02" title="Have a project in mind?" />}
    >
    <div className="bl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }} />

      <nav className="bl-rail" aria-label="Blog categories">
        {sidebarCats.map(cat => (
          <Link key={cat._id} href={blogHref(1, cat.slug)} aria-current={activeCat.slug === cat.slug ? 'page' : undefined}>
            {cat.name}
            <sup>{cat.count ?? 0}</sup>
          </Link>
        ))}
      </nav>

      <div className="bl-head">
        <h2>{isCategory ? `${activeCat.name} articles` : 'Latest articles'}</h2>
        <p>{totalPosts} {totalPosts === 1 ? 'article' : 'articles'}</p>
      </div>

      {visiblePosts.length === 0 ? (
        <p className="wk-empty">No articles here yet. New posts are on the way.</p>
      ) : (
        <div className="bl-grid">
          {visiblePosts.map((post, i) => (
            <PostTile key={post._id} post={post} lead={i === 0 && currentPage === 1} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav className="bl-pages" aria-label="Blog pages">
          {currentPage === 1 ? (
            <span aria-disabled="true">&#8592;</span>
          ) : (
            <Link href={blogHref(currentPage - 1, activeCat.slug)} rel="prev" aria-label="Previous page">&#8592;</Link>
          )}
          {pageNumbers.map((page, idx) =>
            page === '...' ? (
              <span key={`e-${idx}`} className="bl-gap">&hellip;</span>
            ) : (
              <Link key={page} href={blogHref(page, activeCat.slug)} aria-current={currentPage === page ? 'page' : undefined}>
                {page}
              </Link>
            )
          )}
          {currentPage === totalPages ? (
            <span aria-disabled="true">&#8594;</span>
          ) : (
            <Link href={blogHref(currentPage + 1, activeCat.slug)} rel="next" aria-label="Next page">&#8594;</Link>
          )}
        </nav>
      )}
    </div>
    </Shell>
  );
}
