import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import './ArticleCard.css'

function ArticleCard({ article }) {
    const { t, i18n } = useTranslation()
    const formatDate = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleDateString(i18n.language === 'pt' ? 'pt-BR' : 'en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
    }

    return (
        <article className="article-card">
            {article.imageUrl && (
                <div className="article-image">
                    <img src={article.imageUrl} alt={article.title} />
                </div>
            )}
            <div className="article-content">
                {article.category && (
                    <span className="article-category">{article.category}</span>
                )}
                <h3 className="article-title">{article.title}</h3>
                {article.excerpt && (
                    <p className="article-excerpt">{article.excerpt}</p>
                )}
                <div className="article-meta">
                    {article.author && (
                        <span className="article-author">{t('article.by', { author: article.author, defaultValue: `By ${article.author}` })}</span>
                    )}
                    {article.publishedAt && (
                        <span className="article-date">{formatDate(article.publishedAt)}</span>
                    )}
                </div>
                {article.slug && (
                    <Link to={`/articles/${article.slug.current || article.slug}`} className="article-link">
                        {t('article.readMore', { defaultValue: 'Read More →' })}
                    </Link>
                )}
            </div>
        </article>
    )
}

export default ArticleCard
