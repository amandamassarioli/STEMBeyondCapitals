import { Link } from 'react-router-dom'
import './ArticleCard.css'

function ArticleCard({ article }) {
    const formatDate = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', {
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
                        <span className="article-author">By {article.author}</span>
                    )}
                    {article.publishedAt && (
                        <span className="article-date">{formatDate(article.publishedAt)}</span>
                    )}
                </div>
                {article.slug && (
                    <Link to={`/articles/${article.slug.current || article.slug}`} className="article-link">
                        Read More →
                    </Link>
                )}
            </div>
        </article>
    )
}

export default ArticleCard
