import type { Metadata } from 'next';
import Link from 'next/link';
import { Page, PageCta } from '../PageParts';
import { getAllPosts, CATEGORIES, SITE_URL, ORG_ID, type Post } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Blog | The Social Vision',
  description:
    'Strategy, case studies, and platform insights from the team behind 500M+ organic views. Short-form content thinking for brands that want to grow without ads.',
  openGraph: {
    title: 'Blog | The Social Vision',
    description: 'Strategy, case studies, and platform insights from The Social Vision.',
    url: 'https://www.thesocialvision.co.uk/blog',
    siteName: 'The Social Vision',
    type: 'website',
    images: ['/opengraph-image'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog | The Social Vision',
    description: 'Strategy, case studies, and platform insights from The Social Vision.',
  },
  alternates: {
    canonical: 'https://www.thesocialvision.co.uk/blog',
    types: { 'application/rss+xml': '/feed.xml' },
  },
};

const date = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const Meta = ({ post }: { post: Post }) => (
  <span className="pg-meta"><b>{CATEGORIES[post.category].label}</b> · {date(post.publishedAt)} · {post.readingTime}</span>
);

function BlogJsonLd({ posts }: { posts: Post[] }) {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      '@id': `${SITE_URL}/blog#blog`,
      name: 'The Social Vision blog',
      url: `${SITE_URL}/blog`,
      publisher: { '@id': ORG_ID },
      blogPost: posts.map(p => ({
        '@type': 'BlogPosting',
        headline: p.title,
        url: `${SITE_URL}/blog/${p.slug}`,
        datePublished: p.publishedAt,
        dateModified: p.updatedAt ?? p.publishedAt,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
      ],
    },
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export default function BlogIndex() {
  const posts = getAllPosts();
  const featured = posts.find(p => p.featured);
  const rest = posts.filter(p => !p.featured || p.slug !== featured?.slug);

  return (
    <Page active="blog">
      <BlogJsonLd posts={posts} />
      <main className="pg-main">
        <header className="pg-head">
          <h1>The TSV blog.</h1>
          <p>Everything we know about building brands through organic short-form content, written for the people doing it.</p>
        </header>

        {featured && (
          <Link href={`/blog/${featured.slug}`} className="pg-lead">
            {featured.coverImage && <span className="pg-pic"><img src={featured.coverImage} alt={featured.title} fetchPriority="high" /></span>}
            <div>
              <Meta post={featured} />
              <h2>{featured.title}</h2>
              <p>{featured.description}</p>
            </div>
          </Link>
        )}

        <div className="pg-posts">
          {rest.map(post => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              {post.coverImage && <span className="pg-pic"><img src={post.coverImage} alt={post.title} loading="lazy" /></span>}
              <Meta post={post} />
              <h2>{post.title}</h2>
              <p>{post.description}</p>
            </Link>
          ))}
        </div>

        <PageCta title="Want to know what we&rsquo;d build for your brand?" location="blog_index" />
      </main>
    </Page>
  );
}
