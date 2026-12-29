import GithubSlugger from 'github-slugger';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export type Category = 'case-study' | 'strategy' | 'platform' | 'agency';

export type Post = {
  slug: string;
  title: string;
  description: string;
  /** Google title in full, when it should differ from the H1 (e.g. to fit ~60 characters). */
  seoTitle?: string;
  /** Google description, when it should differ from the on-page standfirst. */
  seoDescription?: string;
  publishedAt: string;
  updatedAt?: string;
  author: string;
  category: Category;
  tags: string[];
  readingTime: string;
  featured?: boolean;
  coverImage?: string;
  content: string;
};

export type Author = {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  /** Profiles that identify the author to search engines (schema.org sameAs). */
  sameAs?: string[];
};

export const AUTHORS: Record<string, Author> = {
  sarah: {
    name: 'Sarah Adams',
    role: 'Creative Strategist @ The Social Vision',
    bio: 'Sarah leads creative strategy at The Social Vision, turning brand briefs into organic content engines. She has developed the street interview and platform-native formats behind some of our highest-performing campaigns.',
    avatar: '/team/sarah-adams.png',
  },
  zahira: {
    name: 'Zahira Jaigirdar',
    role: 'Founder & Creative Director',
    bio: 'Zahira founded The Social Vision to help brands build real audiences through short-form content. She has overseen campaigns generating over 500M views across TikTok, Instagram Reels, and YouTube Shorts.',
    avatar: '/authors/zahira.jpg',
    sameAs: ['https://www.linkedin.com/in/zahirajaigirdar/'],
  },
  elisa: {
    name: 'Elisa Brookes',
    role: 'Account Manager @ The Social Vision',
    bio: 'Elisa manages client accounts at The Social Vision, working closely with brands to build and execute their short-form content strategy across TikTok and Instagram Reels.',
    avatar: '/authors/elisa.jpg',
  },
  tsv: {
    name: 'TSV Team',
    role: 'The Social Vision',
    bio: 'The Social Vision is a London-based short-form content agency. We build and run your entire short-form content engine: strategy, production, and posting.',
    avatar: '/logos/tsv-logo.jpeg',
  },
};

export const CATEGORIES: Record<Category, { label: string; color: string; bg: string }> = {
  'case-study': { label: 'Case Study',  color: '#E820A4', bg: 'rgba(232,32,164,0.12)' },
  'strategy':   { label: 'Strategy',    color: '#7C01FF', bg: 'rgba(124,1,255,0.12)'  },
  'platform':   { label: 'Platform',    color: '#08F683', bg: 'rgba(8,246,131,0.12)'  },
  'agency':     { label: 'Agency',      color: '#FFD600', bg: 'rgba(255,214,0,0.12)'  },
};

const CONTENT_DIR = path.join(process.cwd(), 'content/blog');

function calcReadingTime(content: string): string {
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / 200);
  return `${minutes} min read`;
}

function parsePost(slug: string): Post {
  const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);
  const raw = fs.readFileSync(filePath, 'utf-8');
  const { data, content } = matter(raw);
  return {
    slug,
    title: data.title ?? '',
    description: data.description ?? '',
    seoTitle: data.seoTitle,
    seoDescription: data.seoDescription,
    publishedAt: data.publishedAt ?? '',
    updatedAt: data.updatedAt,
    author: data.author ?? 'tsv',
    category: data.category ?? 'strategy',
    tags: data.tags ?? [],
    readingTime: calcReadingTime(content),
    featured: data.featured ?? false,
    coverImage: data.coverImage,
    content,
  };
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter(f => f.endsWith('.mdx'))
    .map(f => parsePost(f.replace('.mdx', '')))
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export function getPostBySlug(slug: string): Post | null {
  const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  return parsePost(slug);
}

/**
 * Related posts, scored by shared tags (+1 for the same category). Picks are
 * made for every post at once, oldest first, and each pick makes a post a
 * little less likely to be picked again, so older posts still get links
 * instead of the newest three in a category taking them all.
 */
export function getRelatedPosts(slug: string, _category: Category, limit = 3): Post[] {
  const posts = getAllPosts();
  const used = new Map<string, number>();
  const picks = new Map<string, Post[]>();
  const oldestFirst = [...posts].sort((a, b) =>
    a.publishedAt === b.publishedAt ? a.slug.localeCompare(b.slug) : a.publishedAt.localeCompare(b.publishedAt));
  for (const post of oldestFirst) {
    const score = (p: Post) =>
      p.tags.filter(t => post.tags.includes(t)).length
      + (p.category === post.category ? 1 : 0)
      - 0.75 * (used.get(p.slug) ?? 0);
    const chosen = posts
      .filter(p => p.slug !== post.slug)
      .map(p => ({ p, s: score(p) }))
      .sort((a, b) => b.s - a.s || b.p.publishedAt.localeCompare(a.p.publishedAt) || b.p.slug.localeCompare(a.p.slug))
      .slice(0, limit)
      .map(x => x.p);
    chosen.forEach(p => used.set(p.slug, (used.get(p.slug) ?? 0) + 1));
    picks.set(post.slug, chosen);
  }
  return picks.get(slug) ?? [];
}

export function extractHeadings(content: string): { id: string; text: string; level: number }[] {
  const headings: { id: string; text: string; level: number }[] = [];
  const regex = /^(#{2,3})\s+(.+)$/gm;
  let match;
  const slugger = new GithubSlugger(); // the same ids rehype-slug puts on the headings
  while ((match = regex.exec(content)) !== null) {
    const text = match[2].replace(/\*\*/g, '').replace(/`/g, '');
    const id = slugger.slug(text);
    headings.push({ id, text, level: match[1].length });
  }
  return headings;
}

/**
 * The "## Quick answers" section at the end of a post, as question/answer
 * pairs: each question is a bold line, its answer the lines after it. Used
 * for FAQPage schema, so assistants can quote the answers directly.
 */
export function extractQuickAnswers(content: string): { q: string; a: string }[] {
  const section = content.split(/^## Quick answers\s*$/m)[1];
  if (!section) return [];
  const body = section.split(/^## /m)[0];
  const pairs: { q: string; a: string }[] = [];
  const regex = /^\*\*(.+?)\*\*\s*\n([\s\S]*?)(?=\n\s*\n|$)/gm;
  let m;
  while ((m = regex.exec(body)) !== null) {
    const a = m[2].replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\s+/g, ' ').trim();
    if (a) pairs.push({ q: m[1].trim(), a });
  }
  return pairs;
}

// The live site serves from www (the bare domain redirects there), so every
// canonical, sitemap entry and schema URL must use it too.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.thesocialvision.co.uk';

// Schema ids, so every page points at the same company and founder records
// instead of describing them afresh (the company record is in app/layout.tsx,
// the founder's on /about).
export const ORG_ID = `${SITE_URL}/#organization`;
export const FOUNDER_ID = `${SITE_URL}/about#zahira`;

/**
 * The agencies in a "best agencies" list post, read from the post itself:
 * "## 1. The Social Vision: ..." first, then each "**2. Name** ... *Best for: ...*"
 * under its section heading. Feeds the "At a glance" table and ItemList schema,
 * so neither can drift from the entries.
 */
export function extractListItems(content: string): { name: string; type: string; bestFor: string }[] {
  const items: { name: string; type: string; bestFor: string }[] = [];
  let section = '';
  const plain = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\.$/, '').trim();
  const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
  for (const line of content.split('\n')) {
    const h = line.match(/^## (.+)$/);
    if (h) {
      const first = h[1].match(/^1\. (.+?):/);
      if (first) items.push({ name: first[1], type: 'Short-form video, organic and paid', bestFor: '' });
      section = h[1];
      continue;
    }
    const mine = line.match(/^\*\*Best for:\*\* (.+)$/);
    if (mine && items.length === 1) { items[0].bestFor = cap(plain(mine[1])); continue; }
    const entry = line.match(/^\*\*\d+\. (.+?)\*\*.*\*Best for: (.+?)\*/);
    if (entry && items.length > 0) items.push({ name: entry[1].replace(/\.$/, ''), type: section, bestFor: cap(plain(entry[2])) });
  }
  return items.length > 2 ? items : [];
}
