import type { BlogArticle } from './types';

// Vite glob import: all .md files under public/articles/
const articleModules = import.meta.glob<string>('/public/articles/*.md', {
  query: '?raw',
  import: 'default',
});

function parseFrontmatter(raw: string): { meta: Omit<BlogArticle, 'content'>; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    throw new Error('Missing frontmatter block');
  }

  const fm: Record<string, string> = {};
  for (const line of match[1].split('\n')) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim();
    fm[key] = val;
  }

  return {
    meta: {
      slug: fm.slug ?? '',
      title: fm.title ?? '',
      description: fm.description ?? '',
      date: fm.date ?? '',
      tags: fm.tags ? fm.tags.split(',').map(t => t.trim()) : [],
      category: fm.category ?? '',
      readTime: Number(fm.readTime) || 5,
    },
    body: match[2].trim(),
  };
}

// Cache parsed results
let parsedCache: { meta: Omit<BlogArticle, 'content'>; path: string }[] | null = null;

async function loadAllMeta() {
  if (parsedCache) return parsedCache;

  const entries: { meta: Omit<BlogArticle, 'content'>; path: string }[] = [];

  for (const [path, loader] of Object.entries(articleModules)) {
    try {
      const raw = (await loader()) as string;
      const { meta } = parseFrontmatter(raw);
      if (!meta.slug) {
        meta.slug = path.split('/').pop()!.replace('.md', '');
      }
      entries.push({ meta, path });
    } catch {
      // Skip malformed articles
    }
  }

  entries.sort((a, b) => new Date(b.meta.date).getTime() - new Date(a.meta.date).getTime());
  parsedCache = entries;
  return entries;
}

export async function getArticles(): Promise<Omit<BlogArticle, 'content'>[]> {
  const all = await loadAllMeta();
  return all.map(e => e.meta);
}

export async function getArticleBySlug(slug: string): Promise<BlogArticle | null> {
  const all = await loadAllMeta();
  const entry = all.find(e => e.meta.slug === slug);
  if (!entry) return null;

  try {
    const loader = articleModules[entry.path];
    if (!loader) return null;
    const raw = await loader();
    const { meta, body } = parseFrontmatter(raw);
    return { ...meta, content: body };
  } catch {
    return null;
  }
}
