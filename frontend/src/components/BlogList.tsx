import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getArticles } from '../blogData';
import type { BlogArticle } from '../types';
import { Clock, Tag } from 'lucide-react';
import BlogLayout from './BlogLayout';

export default function BlogList() {
  const { t } = useTranslation(['common']);
  const [articles, setArticles] = useState<Omit<BlogArticle, 'content'>[]>([]);

  useEffect(() => {
    getArticles().then(setArticles);
  }, []);

  return (
    <BlogLayout>
      <div className="max-w-4xl mx-auto px-6 pb-20">
        <h1 className="text-5xl font-bold text-on-surface mb-4">{t('common:blog.title')}</h1>
        <p className="text-on-surface-variant text-lg mb-12">{t('common:blog.subtitle')}</p>

        <div className="space-y-8">
          {articles.map(article => (
            <Link
              key={article.slug}
              to={`/blog/${article.slug}`}
              className="block bg-surface-container/50 backdrop-blur border border-outline-variant rounded-xl p-8 hover:border-outline transition-all group"
            >
              <h2 className="text-2xl font-bold text-on-surface group-hover:text-secondary transition-colors mb-4">
                {article.title}
              </h2>

              <p className="text-on-surface-variant mb-6 leading-relaxed">{article.description}</p>

              <div className="flex items-center gap-6 text-sm text-outline">
                <span>{article.date}</span>
                <span className="flex items-center gap-1">
                  <Clock size={14} />
                  {article.readTime} min
                </span>
                <span className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs">
                  {article.category}
                </span>
              </div>

              <div className="flex items-center gap-2 mt-4">
                <Tag size={14} className="text-outline-variant" />
                {article.tags.map(tag => (
                  <span key={tag} className="text-xs text-outline-variant">#{tag}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </BlogLayout>
  );
}
