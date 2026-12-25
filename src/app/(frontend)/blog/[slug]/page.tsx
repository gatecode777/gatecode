// @ts-nocheck
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/frontend/Flow/page/kit';
import FlowContact from '@/components/frontend/Flow/FlowContact';
import Shell from '@/components/frontend/Flow/page/Shell';
import '@/components/frontend/Blog/BlogDetail.css';
import '@/components/frontend/Blog/Blog.css';
import '@/components/frontend/Flow/data/Article.css';
import connectDB from '@/lib/db';
import BlogPost from '@/models/BlogPost';
import BlogCategory from '@/models/BlogCategory';
import BlogDetailSidebarClient from '@/components/frontend/Blog/BlogDetailSidebarClient';
import BlogBlockFaq from '@/components/frontend/Blog/BlogBlockFaq';

export const dynamic = 'force-dynamic';

// No database configured (e.g. a local preview): show the 404 page instead of crashing.
// A real outage still errors, so search engines retry rather than drop the page.
function dbMissing(error: unknown): never {
  if (!process.env.MONGODB_URI) notFound();
  throw error;
}

function plain(data) {
  return JSON.parse(JSON.stringify(data));
}

// The admin "canonical URL" field may only point at a non-blog page on this site.
// Anything else (another domain, a missing post, pasted markdown) would tell Google
// not to index the post, so the post's own address is used instead.
function canonicalFor(slug: string, stored?: string): string {
  const own = `/blog/${slug}`;
  const match = stored?.trim().match(/^(?:https?:\/\/(?:www\.)?gatecode\.in)?(\/[a-z0-9\-\/]*)$/i);
  if (!match || /^\/(?:\/|blog(?:\/|$))/i.test(match[1])) return own;
  return match[1];
}

export async function generateMetadata({ params }): Promise<Metadata> {
  const { slug } = await params;
  await connectDB().catch(dbMissing);
  const post = await BlogPost.findOne({ slug, status: 'published', isActive: true }).lean();

  if (!post) {
    notFound();
  }

  const title = post.metaTitle?.trim() || post.title;
  const description = post.metaDescription?.trim() || post.subtitle || 'Read our latest blog post.';
  const canonical = canonicalFor(slug, post.canonicalUrl);
  const keywords = Array.isArray(post.metaKeywords)
    ? post.metaKeywords.map((k: string) => String(k).trim()).filter(Boolean)
    : [];
  const url = `https://www.gatecode.in/blog/${slug}`;
  // Admin-set OG image first, then the cover image, then the site-wide card
  const image = post.ogImage || post.coverImage || '/images/og-default.webp';
  const images = [{ url: image, alt: post.coverImageAlt || post.title }];

  return {
    title,
    description,
    ...(keywords.length ? { keywords } : {}),
    alternates: {
      canonical,
    },
    openGraph: {
      type: 'article',
      title,
      description,
      url,
      siteName: 'Gatecode Technologies',
      locale: 'en_US',
      images,
      publishedTime: (post.publishedAt || post.createdAt)?.toISOString?.(),
      modifiedTime: post.updatedAt?.toISOString?.(),
      authors: post.authorName ? [post.authorName] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

async function getBlogCategories() {
  const [categories, totalCount, categoryCounts] = await Promise.all([
    BlogCategory.find({ isActive: true }).sort({ order: 1, name: 1 }).select('_id name slug').lean(),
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

function parseFormattedText(text: string) {
  if (!text) return null;
  let html = text.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
  );
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/__([^_]+)__/g, '<strong>$1</strong>');
  // The page title is the only h1: demote any h1 the author put in the body, drop empty headings
  html = html.replace(/<(\/?)h1\b/gi, '<$1h2');
  html = html.replace(/<h([1-6])[^>]*>\s*(?:&nbsp;|<br\s*\/?>|\s)*<\/h\1>/gi, '');

  if (/<[a-z][\s\S]*>/i.test(html)) {
    return <span dangerouslySetInnerHTML={{ __html: html }} />;
  }
  return text;
}

function BlockParagraph({ data }) {
  if (!data?.text) return null;
  const hasBlockHtml = /<(?:div|figure|blockquote|table|ul|ol|p)/i.test(data.text);
  if (hasBlockHtml) {
    return <div className="wp-rich-text-block">{parseFormattedText(data.text)}</div>;
  }
  return <p>{parseFormattedText(data.text)}</p>;
}

function BlockHeading({ data }) {
  if (!data?.text) return null;
  const Tag = data.level === 'h1' ? 'h2' : (data.level || 'h3'); // the page title is the only h1
  return <Tag className={data.style === 'yellow' ? 'yellow-text' : ''}>{parseFormattedText(data.text)}</Tag>;
}

function BlockBulletList({ data }) {
  const items = data?.items || [];
  if (!items.length) return null;
  return (
    <>
      {data?.title && <p className="list-section-title">{parseFormattedText(data.title)}</p>}
      <ul>
        {items.map((item, i) => <li key={i}>{parseFormattedText(item)}</li>)}
      </ul>
    </>
  );
}

function BlockNumberedList({ data }) {
  const items = data?.items || [];
  if (!items.length) return null;
  return (
    <>
      {data?.title && <p className="list-section-title">{parseFormattedText(data.title)}</p>}
      <ol>
        {items.map((item, i) => (
          <li key={i}>{parseFormattedText(item)}</li>
        ))}
      </ol>
    </>
  );
}

function BlockNumberedSection({ data }) {
  const subItems = data?.subItems || [];
  const numStr = data?.number ? (String(data.number).endsWith('.') ? `${data.number} ` : `${data.number}. `) : '';

  return (
    <div className="numbered-section-block">
      <div className="numbered-section-header">
        <strong>{numStr}{parseFormattedText(data?.title)}</strong>
      </div>
      {data?.body && <p>{parseFormattedText(data.body)}</p>}
      {subItems.length > 0 && (
        <ul>
          {subItems.map((item, i) => <li key={i}>{parseFormattedText(item)}</li>)}
        </ul>
      )}
    </div>
  );
}

function BlockImageGrid({ data }) {
  const images = data?.images || [];
  if (!images.length) return null;
  const imgClasses = ['img-handshake', 'img-tablet', 'img-vr', 'img-tall'];
  return (
    <div className="article-images">
      {images.map((img, i) => (
        <img
          key={i}
          src={img.url || img}
          alt={img.alt || `Image ${i + 1}`}
          className={imgClasses[i] || imgClasses[imgClasses.length - 1]}
        />
      ))}
    </div>
  );
}

function BlockSingleImage({ data }) {
  if (!data?.url) return null;
  return (
    <div className="article-banner" style={{ margin: '24px 0' }}>
      <img src={data.url} alt={data.alt || ''} />
      {data.caption && <p style={{ textAlign: 'center', fontSize: 13, color: '#888', marginTop: 6 }}>{parseFormattedText(data.caption)}</p>}
    </div>
  );
}

function BlockQuote({ data }) {
  if (!data?.text) return null;
  return (
    <blockquote style={{ borderLeft: '4px solid #f0c300', paddingLeft: 16, margin: '20px 0', fontStyle: 'italic', color: '#555' }}>
      <p>{parseFormattedText(data.text)}</p>
      {data.author && <footer style={{ fontSize: 13, color: '#888', marginTop: 4 }}>- {parseFormattedText(data.author)}</footer>}
    </blockquote>
  );
}

function BlockCallout({ data }) {
  if (!data?.text) return null;
  const styles = {
    info: { background: '#e8f4fd', borderLeft: '4px solid #2196f3', color: '#0d47a1' },
    tip: { background: '#f0fdf4', borderLeft: '4px solid #4caf50', color: '#1b5e20' },
    warning: { background: '#fff8e1', borderLeft: '4px solid #ff9800', color: '#e65100' },
  };
  const st = styles[data.style] || styles.info;
  return (
    <div style={{ ...st, padding: '12px 16px', borderRadius: 6, margin: '16px 0', fontSize: 14 }}>
      {parseFormattedText(data.text)}
    </div>
  );
}

function BlockTable({ data }) {
  const headers = data?.headers || [];
  const rows = data?.rows || [];
  if (!headers.length && !rows.length) return null;

  return (
    <div className="table-responsive-wrapper">
      <table className="article-table">
        {headers.length > 0 && (
          <thead>
            <tr>
              {headers.map((h: string, i: number) => (
                <th key={i}>{parseFormattedText(h)}</th>
              ))}
            </tr>
          </thead>
        )}
        {rows.length > 0 && (
          <tbody>
            {rows.map((row: string[], rIdx: number) => (
              <tr key={rIdx}>
                {row.map((cell: string, cIdx: number) => (
                  <td key={cIdx}>{parseFormattedText(cell)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        )}
      </table>
    </div>
  );
}

function renderBlock(block, i) {
  if (!block.isVisible) return null;
  const data = block.data;
  switch (block.type) {
    case 'paragraph': return <BlockParagraph key={i} data={data} />;
    case 'heading': return <BlockHeading key={i} data={data} />;
    case 'bulletList': return <BlockBulletList key={i} data={data} />;
    case 'numberedList': return <BlockNumberedList key={i} data={data} />;
    case 'numberedSection': return <BlockNumberedSection key={i} data={data} />;
    case 'table': return <BlockTable key={i} data={data} />;
    case 'faq': return <BlogBlockFaq key={i} data={data} />;
    case 'imageGrid': return <BlockImageGrid key={i} data={data} />;
    case 'singleImage': return <BlockSingleImage key={i} data={data} />;
    case 'quote': return <BlockQuote key={i} data={data} />;
    case 'callout': return <BlockCallout key={i} data={data} />;
    case 'divider': return <hr key={i} style={{ margin: '24px 0', border: 'none', borderTop: '1px solid #eee' }} />;
    default: return null;
  }
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;

  await connectDB().catch(dbMissing);

  const post = await BlogPost.findOneAndUpdate(
    { slug, status: 'published', isActive: true },
    { $inc: { viewCount: 1 } },
    { returnDocument: 'after' }
  ).populate('categoryId', 'name slug').lean();

  if (!post) {
    notFound();
  }

  const categories = await getBlogCategories();

  const blogPost = plain(post);
  const sidebarCats = plain(categories);
  const blocks = [...(blogPost.contentBlocks || [])].sort((a, b) => a.order - b.order);
  const catName = blogPost.categoryId?.name || '';
  const authorName = blogPost.authorName || 'Admin';
  const authorImg = blogPost.authorImage || '/images/user-pro.webp';
  const authorRole = blogPost.authorRole || 'Content Writer';
  const coverImg = blogPost.coverImage || '';

  const words = collectText(blocks).split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(2, Math.round(words / 220));
  const date = blogPost.publishedAt
    ? new Date(blogPost.publishedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    : '';
  const catSlug = blogPost.categoryId?.slug || '';

  return (
    <Shell
      tone="ink"
      chapter={catName || 'Article'}
      hero={
        <PageHero
          variant="center"
          shape="doc"
          chapter="Article"
          crumbs={[
            { name: 'Home', href: '/' },
            { name: 'Blog', href: '/blog' },
            ...(catName && catSlug ? [{ name: catName, href: `/blog/category/${catSlug}` }] : []),
          ]}
          eyebrow={[catName, date, `${minutes} min read`].filter(Boolean).join(' · ')}
          title={blogPost.title}
          lead={blogPost.subtitle || blogPost.metaDescription || ''}
        />
      }
      after={<FlowContact index="02" title="Have a project in mind?" />}
    >
      <div className="ar">
        {coverImg && (
          <figure className="ar-cover" data-reveal="clip">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={coverImg} alt={blogPost.coverImageAlt || blogPost.title} width={1200} height={630} />
          </figure>
        )}
        <div className="ar-grid">
          <article className="ar-body article-body">
            {blocks.map((block, i) => renderBlock(block, i))}

            {authorName && (
              <div className="ar-author">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={authorImg} alt="" width={56} height={56} loading="lazy" />
                <div>
                  <span className="ar-author__name">{authorName}</span>
                  <span className="ar-author__role">{authorRole}</span>
                </div>
              </div>
            )}
          </article>

          <aside className="ar-side">
            <nav className="ar-cats" aria-label="Blog categories">
              <p className="ar-side__label">Browse topics</p>
              <ul>
                {sidebarCats.map((cat) => (
                  <li key={cat._id}>
                    <Link
                      href={cat.slug && cat.slug !== 'all' ? `/blog/category/${cat.slug}` : '/blog'}
                      aria-current={cat.name === catName ? 'page' : undefined}
                    >
                      <span>{cat.name}</span>
                      <sup>{cat.count ?? 0}</sup>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <BlogDetailSidebarClient categories={sidebarCats} activeCategory={catName} slug={slug} hideCategories />
          </aside>
        </div>
      </div>
    </Shell>
  );
}

/** All readable text in the post's blocks (for the reading-time estimate). */
function collectText(value) {
  if (typeof value === 'string') return value.replace(/<[^>]+>/g, ' ');
  if (Array.isArray(value)) return value.map(collectText).join(' ');
  if (value && typeof value === 'object') {
    return Object.entries(value)
      .filter(([k]) => !/^(_id|type|order|isVisible|url|src|image|icon|style|level)$/i.test(k))
      .map(([, v]) => collectText(v))
      .join(' ');
  }
  return '';
}
