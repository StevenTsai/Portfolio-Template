import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import { getArticleBySlug } from '../blogData';
import type { BlogArticle } from '../types';
import { ArrowLeft, Clock, Tag } from 'lucide-react';
import BlogLayout from './BlogLayout';
import 'highlight.js/styles/github-dark.css';

export default function BlogDetail() {
  const { t } = useTranslation(['common']);
  const { slug } = useParams<{ slug: string }>();
  const [article, setArticle] = useState<BlogArticle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setError(false);
    getArticleBySlug(slug)
      .then(data => {
        setArticle(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return (
      <BlogLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-on-surface-variant">{t('common:loading')}</div>
        </div>
      </BlogLayout>
    );
  }

  if (!article) {
    return (
      <BlogLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="text-on-surface-variant mb-4">
              {error ? t('common:blog.loadError') : t('common:blog.notFound')}
            </div>
            <Link to="/blog" className="text-secondary hover:underline">
              {t('common:blog.backToList')}
            </Link>
          </div>
        </div>
      </BlogLayout>
    );
  }

  return (
    <BlogLayout>
      <div className="max-w-4xl mx-auto px-6 pb-20">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-on-surface-variant hover:text-on-surface mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          {t('common:blog.backToList')}
        </Link>

        <article className="bg-surface-container/30 backdrop-blur border border-outline-variant rounded-xl p-10">
          <header className="mb-8 pb-8 border-b border-outline-variant">
            <h1 className="text-4xl font-bold text-on-surface mb-4">{article.title}</h1>
            <p className="text-on-surface-variant text-lg mb-6">{article.description}</p>

            <div className="flex items-center gap-6 text-sm text-outline mb-4">
              <span>{article.date}</span>
              <span className="flex items-center gap-1">
                <Clock size={14} />
                {article.readTime} min
              </span>
              <span className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs">
                {article.category}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Tag size={14} className="text-outline-variant" />
              {article.tags.map(tag => (
                <span key={tag} className="text-xs text-outline-variant">#{tag}</span>
              ))}
            </div>
          </header>

          <div className="prose max-w-none">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[
                rehypeHighlight,
                rehypeSlug,
                [rehypeAutolinkHeadings, { behavior: 'wrap' }]
              ]}
            >
              {article.content}
            </ReactMarkdown>
          </div>
        </article>
      </div>
    </BlogLayout>
  );
}
