import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { getArticles } from '../lib/sanity'
import ArticleCard from '../components/ArticleCard'
import './Articles.css'

function Articles() {
    const { t } = useTranslation()
    const [articles, setArticles] = useState([])
    const [filteredArticles, setFilteredArticles] = useState([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('All')

    useEffect(() => {
        async function fetchArticles() {
            try {
                const data = await getArticles()
                setArticles(data)
                setFilteredArticles(data)
            } catch (error) {
                console.error('Error fetching articles:', error)
            } finally {
                setLoading(false)
            }
        }
        fetchArticles()
    }, [])

    useEffect(() => {
        let filtered = articles

        // Filter by category
        if (selectedCategory !== 'All') {
            filtered = filtered.filter(article => article.category === selectedCategory)
        }

        // Filter by search query
        if (searchQuery) {
            filtered = filtered.filter(article =>
                article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (article.excerpt && article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()))
            )
        }

        setFilteredArticles(filtered)
    }, [searchQuery, selectedCategory, articles])

    // Get unique categories
    const categories = ['All', ...new Set(articles.map(a => a.category).filter(Boolean))]

    return (
        <div className="articles-page">
            {/* Header */}
            <section className="articles-header">
                <div className="container">
                    <h1 className="page-title">{t('articles.title')}</h1>
                    <p className="page-description">
                        {t('articles.description')}
                    </p>
                </div>
            </section>

            {/* Filters */}
            <section className="articles-filters-section">
                <div className="container">
                    <div className="filters-container">
                        {/* Search */}
                        <div className="search-box">
                            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <circle cx="11" cy="11" r="8" />
                                <path d="m21 21-4.35-4.35" />
                            </svg>
                            <input
                                type="text"
                                placeholder={t('articles.search')}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="search-input"
                            />
                        </div>

                        {/* Category Filter */}
                        <div className="category-filters">
                            {categories.map(category => (
                                <button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Articles Grid */}
            <section className="section">
                <div className="container">
                    {loading ? (
                        <div className="grid grid-3">
                            {[1, 2, 3, 4, 5, 6].map((i) => (
                                <div key={i} className="skeleton" style={{ height: '400px' }}></div>
                            ))}
                        </div>
                    ) : filteredArticles.length > 0 ? (
                        <>
                            <div className="results-count">
                                {t('articles.showing')} {filteredArticles.length} {filteredArticles.length === 1 ? t('articles.article') : t('articles.articles')}
                            </div>
                            <div className="grid grid-3">
                                {filteredArticles.map((article) => (
                                    <ArticleCard key={article._id} article={article} />
                                ))}
                            </div>
                        </>
                    ) : (
                        <div className="empty-state">
                            <div className="empty-icon">📚</div>
                            <h3>{t('articles.noneFound')}</h3>
                            <p>
                                {searchQuery || selectedCategory !== 'All'
                                    ? t('articles.adjustFilters')
                                    : t('articles.checkBack')}
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    )
}

export default Articles
