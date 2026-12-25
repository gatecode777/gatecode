import Link from 'next/link';
import './Data.css';

type Post = {
  _id: string;
  slug?: string;
  title: string;
  metaDescription?: string;
  subtitle?: string;
  coverImage?: string;
  image?: string;
  coverImageAlt?: string;
  publishedAt?: string;
  categoryId?: { name?: string } | null;
};

const fmt = (iso?: string) =>
  iso ? new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '';

/** Blog card for the listing. The title is the link; the whole tile is clickable. */
export default function PostTile({ post, lead = false }: { post: Post; lead?: boolean }) {
  const href = post.slug ? `/blog/${post.slug}` : '/blog';
  const img = post.coverImage || post.image || '/images/blog-default.webp';
  const cat = post.categoryId?.name || '';
  const date = fmt(post.publishedAt);
  return (
    <article className={`bl-tile${lead ? ' bl-tile--lead' : ''}`}>
      <div className="bl-tile__media" data-cursor="Read">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img} alt={post.coverImageAlt || ''} title={post.coverImageAlt || ''} loading={lead ? 'eager' : 'lazy'} decoding="async" width={800} height={500} />
      </div>
      <div className="bl-tile__body">
        <p className="bl-tile__meta">
          {cat && <span>{cat}</span>}
          {date && <time dateTime={post.publishedAt}>{date}</time>}
        </p>
        <h3 className="bl-tile__title">
          <Link href={href} className="bl-tile__link">
            {post.title}
          </Link>
        </h3>
        {(post.metaDescription || post.subtitle) && <p className="bl-tile__text">{post.metaDescription || post.subtitle}</p>}
        <span className="bl-tile__more" aria-hidden="true">
          Read article →
        </span>
      </div>
    </article>
  );
}
