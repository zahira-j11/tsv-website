import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Compare, Page, PageCta } from '../../PageParts';
import TrackedLink from '../../case-studies/TrackedLink';
import { BOOK_CALL_HREF } from '@/lib/caseStudies';
import { MDXRemote } from 'next-mdx-remote/rsc';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import {
  getPostBySlug,
  getAllPosts,
  getRelatedPosts,
  extractHeadings,
  extractQuickAnswers,
  extractListItems,
  CATEGORIES,
  AUTHORS,
  SITE_URL,
  ORG_ID,
  FOUNDER_ID,
  type Post,
} from '@/lib/blog';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllPosts().map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  const author = AUTHORS[post.author] ?? AUTHORS.tsv;
  return {
    title: { absolute: post.seoTitle ?? `${post.title} | The Social Vision` },
    description: post.seoDescription ?? post.description,
    authors: [{ name: author.name }],
    openGraph: {
      title: post.title,
      description: post.description,
      url: `${SITE_URL}/blog/${slug}`,
      siteName: 'The Social Vision',
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      authors: [author.name],
      tags: post.tags,
      images: [{ url: `${SITE_URL}/blog/${slug}/opengraph-image` }],
    },
    twitter: { card: 'summary_large_image', title: post.title, description: post.description },
    alternates: { canonical: `${SITE_URL}/blog/${slug}` },
  };
}

function JsonLd({ post }: { post: Post }) {
  const author = AUTHORS[post.author] ?? AUTHORS.tsv;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: post.author === 'tsv'
      ? { '@id': ORG_ID }
      : {
          '@type': 'Person',
          ...(post.author === 'zahira' && { '@id': FOUNDER_ID }),
          name: author.name,
          jobTitle: author.role.split(' @ ')[0],
          url: `${SITE_URL}/about`,
          worksFor: { '@id': ORG_ID },
          sameAs: author.sameAs,
        },
    publisher: { '@id': ORG_ID },
    url: `${SITE_URL}/blog/${post.slug}`,
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    image: post.coverImage
      ? [`${SITE_URL}${post.coverImage}`, `${SITE_URL}/blog/${post.slug}/opengraph-image`]
      : `${SITE_URL}/blog/${post.slug}/opengraph-image`,
    keywords: post.tags.join(', '),
    isPartOf: { '@id': `${SITE_URL}/blog#blog` },
  };
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: `${SITE_URL}/blog/${post.slug}` },
    ],
  };
  const answers = extractQuickAnswers(post.content);
  const faq = answers.length > 0 && {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: answers.map(x => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
  };
  const items = extractListItems(post.content);
  const list = items.length > 0 && {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: post.title,
    numberOfItems: items.length,
    itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([schema, breadcrumbs, faq, list].filter(Boolean)) }} />;
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const headings = extractHeadings(post.content);
  const related = getRelatedPosts(slug, post.category, 3);
  const author = AUTHORS[post.author] ?? AUTHORS.tsv;

  const day = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const updated = post.updatedAt && post.updatedAt !== post.publishedAt ? ` · Updated ${day(post.updatedAt)}` : '';

  // Tables for posts. <AtAGlance /> sums up a list post from its own entries;
  // <Table rows="..." /> takes one row per line, cells split by |, headings first.
  const mdxComponents = {
    AtAGlance: () => (
      <div className="pg-glance">
        <Compare head={['Agency', 'Type', 'Best for']} rows={extractListItems(post.content).map(x => [x.name, x.type, x.bestFor])} />
      </div>
    ),
    Table: ({ rows }: { rows: string }) => {
      const [head, ...body] = rows.trim().split('\n').map(r => r.split('|').map(c => c.trim()));
      return <div className="pg-plain"><Compare head={head} rows={body} /></div>;
    },
  };

  const by = (line: string) => (
    <div className="pg-by">
      {author.avatar ? <img src={author.avatar} alt="" /> : <i>{author.name.charAt(0)}</i>}
      <span><b>{author.name}</b>{line}</span>
    </div>
  );

  return (
    <Page active="blog">
      <JsonLd post={post} />
      <main className="pg-main">
        <div className="pg-article">
          <article>
            <Link href="/blog" className="pg-back">All posts</Link>
            <header>
              <span className="pg-meta"><b>{CATEGORIES[post.category].label}</b> · {post.readingTime}</span>
              <h1>{post.title}</h1>
              <p>{post.description}</p>
              {by(`${day(post.publishedAt)}${updated}`)}
            </header>

            {post.coverImage && <div className="pg-pic"><img src={post.coverImage} alt={post.title} fetchPriority="high" /></div>}

            <div className="pg-prose pg-text">
              <MDXRemote
                source={post.content}
                components={mdxComponents}
                options={{
                  mdxOptions: {
                    rehypePlugins: [rehypeSlug, [rehypeAutolinkHeadings, { behavior: 'wrap' }]],
                  },
                }}
              />
            </div>

            <div className="pg-bio">
              {by(author.role)}
              <p>{author.bio}</p>
            </div>
          </article>

          <aside className="pg-side">
            {headings.length > 0 && (
              <nav aria-label="Contents">
                <b>Contents</b>
                {headings.map(h => <a key={h.id} href={`#${h.id}`} data-sub={h.level === 3}>{h.text}</a>)}
              </nav>
            )}
            <div>
              <b>Want to know what we&apos;d build for your brand?</b>
              <TrackedLink href={BOOK_CALL_HREF} location={`blog_sidebar_${post.slug}`} className="pg-btn">Book a call</TrackedLink>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section>
            <h2 className="pg-h">Related posts</h2>
            <div className="pg-posts">
              {related.map(rel => (
                <Link key={rel.slug} href={`/blog/${rel.slug}`}>
                  {rel.coverImage && <span className="pg-pic"><img src={rel.coverImage} alt="" loading="lazy" /></span>}
                  <span className="pg-meta"><b>{CATEGORIES[rel.category].label}</b> · {rel.readingTime}</span>
                  <h3>{rel.title}</h3>
                </Link>
              ))}
            </div>
          </section>
        )}

        <PageCta title="Your brand deserves more than 300 views." location={`blog_end_${post.slug}`}>
          Tell us where your social is stuck and we&rsquo;ll show you what we&rsquo;d change.
        </PageCta>
      </main>
    </Page>
  );
}
