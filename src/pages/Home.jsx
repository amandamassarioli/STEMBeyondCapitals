import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getFeaturedArticles, getUpcomingOlympiads } from '../lib/sanity'
import ArticleCard from '../components/ArticleCard'
import OlympiadCard from '../components/OlympiadCard'
import { useTranslation } from 'react-i18next'
import './Home.css'

function Home() {
    const { t } = useTranslation()
    const [featuredArticles, setFeaturedArticles] = useState([])
    const [upcomingOlympiads, setUpcomingOlympiads] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchData() {
            try {
                const [articles, olympiads] = await Promise.all([
                    getFeaturedArticles(3),
                    getUpcomingOlympiads(3)
                ])
                setFeaturedArticles(articles)
                setUpcomingOlympiads(olympiads)
            } catch (error) {
                console.error('Error fetching data:', error)
            } finally {
                setLoading(false)
            }
        }
        fetchData()
    }, [])

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="section-hero">
                <div className="container">
                    <div className="hero-content animate-fade-in">
                        <h1 className="hero-title">
                            STEM Beyond Capitals
                        </h1>
                        <p className="hero-subtitle">
                            {t('home.hero.subtitle')}
                        </p>
                        <p className="hero-description">
                            {t('home.hero.description')}
                        </p>
                        <div className="hero-actions">
                            <Link to="/articles" className="btn btn-primary">
                                {t('home.hero.exploreArticles')}
                            </Link>
                            <Link to="/olympiads" className="btn btn-secondary">
                                {t('home.hero.viewOlympiads')}
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="section mission-section">
                <div className="container">
                    <div className="mission-content">
                        <h2 className="section-title text-center">{t('home.mission.title')}</h2>
                        <p className="section-description text-center">
                            {t('home.mission.description')}
                        </p>
                        <div className="mission-stats">
                            <div className="stat-card">
                                <div className="stat-number">500+</div>
                                <div className="stat-label">{t('home.mission.studentsReached')}</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-number">50+</div>
                                <div className="stat-label">{t('home.mission.olympiadsFeatured')}</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-number">100+</div>
                                <div className="stat-label">{t('home.mission.articlesPublished')}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Articles */}
            <section className="section featured-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">{t('home.featured.title')}</h2>
                        <Link to="/articles" className="section-link">
                            {t('home.featured.viewAll')}
                        </Link>
                    </div>
                    {loading ? (
                        <div className="grid grid-3">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="skeleton" style={{ height: '400px' }}></div>
                            ))}
                        </div>
                    ) : featuredArticles.length > 0 ? (
                        <div className="grid grid-3">
                            {featuredArticles.map((article) => (
                                <ArticleCard key={article._id} article={article} />
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <p>{t('home.featured.empty')}</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Upcoming Olympiads */}
            <section className="section olympiads-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">{t('home.upcoming.title')}</h2>
                        <Link to="/olympiads" className="section-link">
                            {t('home.upcoming.viewAll')}
                        </Link>
                    </div>
                    {loading ? (
                        <div className="grid grid-3">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="skeleton" style={{ height: '400px' }}></div>
                            ))}
                        </div>
                    ) : upcomingOlympiads.length > 0 ? (
                        <div className="grid grid-3">
                            {upcomingOlympiads.map((olympiad) => (
                                <OlympiadCard key={olympiad._id} olympiad={olympiad} />
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <p>{t('home.upcoming.empty')}</p>
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="section cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2 className="cta-title">{t('home.cta.title')}</h2>
                        <p className="cta-description">
                            {t('home.cta.description')}
                        </p>
                        <Link to="/about" className="btn btn-primary">
                            {t('home.cta.button')}
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home
