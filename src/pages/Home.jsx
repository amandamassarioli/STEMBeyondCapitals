import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getFeaturedArticles, getUpcomingOlympiads } from '../lib/sanity'
import ArticleCard from '../components/ArticleCard'
import OlympiadCard from '../components/OlympiadCard'
import './Home.css'

function Home() {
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
                            Empowering students to excel in STEM education and olympiad competitions
                        </p>
                        <p className="hero-description">
                            Discover resources, articles, and opportunities to advance your journey in Science, Technology, Engineering, and Mathematics.
                        </p>
                        <div className="hero-actions">
                            <Link to="/articles" className="btn btn-primary">
                                Explore Articles
                            </Link>
                            <Link to="/olympiads" className="btn btn-secondary">
                                View Olympiads
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="section mission-section">
                <div className="container">
                    <div className="mission-content">
                        <h2 className="section-title text-center">Our Mission</h2>
                        <p className="section-description text-center">
                            We believe that every student deserves access to quality STEM education and opportunities,
                            regardless of their location. Our platform connects students with resources, competitions,
                            and a community of like-minded individuals passionate about science and technology.
                        </p>
                        <div className="mission-stats">
                            <div className="stat-card">
                                <div className="stat-number">500+</div>
                                <div className="stat-label">Students Reached</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-number">50+</div>
                                <div className="stat-label">Olympiads Featured</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-number">100+</div>
                                <div className="stat-label">Articles Published</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Articles */}
            <section className="section featured-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Featured Articles</h2>
                        <Link to="/articles" className="section-link">
                            View All Articles →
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
                            <p>No featured articles yet. Check back soon!</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Upcoming Olympiads */}
            <section className="section olympiads-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Upcoming Olympiads</h2>
                        <Link to="/olympiads" className="section-link">
                            View All Olympiads →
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
                            <p>No upcoming olympiads at the moment. Check back soon!</p>
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="section cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2 className="cta-title">Ready to Start Your STEM Journey?</h2>
                        <p className="cta-description">
                            Join our community and get access to exclusive resources, articles, and olympiad opportunities.
                        </p>
                        <Link to="/about" className="btn btn-primary">
                            Learn More About Us
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home
