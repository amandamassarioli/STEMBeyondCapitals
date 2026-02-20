import { useTranslation } from 'react-i18next'
import './About.css'

function About() {
    const { t } = useTranslation()
    return (
        <div className="about">
            {/* Hero Section */}
            <section className="about-hero">
                <div className="container">
                    <div className="about-hero-content animate-fade-in">
                        <h1 className="about-title">{t('about.hero.title')}</h1>
                        <p className="about-subtitle">
                            {t('about.hero.subtitle')}
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="section">
                <div className="container">
                    <div className="about-content">
                        <div className="about-card">
                            <div className="card-icon">🎯</div>
                            <h2>{t('about.mission.title')}</h2>
                            <p>
                                {t('about.mission.description')}
                            </p>
                        </div>

                        <div className="about-card">
                            <div className="card-icon">🔭</div>
                            <h2>{t('about.vision.title')}</h2>
                            <p>
                                {t('about.vision.description')}
                            </p>
                        </div>

                        <div className="about-card">
                            <div className="card-icon">💡</div>
                            <h2>{t('about.values.title')}</h2>
                            <p>
                                {t('about.values.description')}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* What We Do */}
            <section className="section what-we-do-section">
                <div className="container">
                    <h2 className="section-title text-center">{t('about.whatWeDo.title')}</h2>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">📚</div>
                            <h3>{t('about.whatWeDo.education.title')}</h3>
                            <p>
                                {t('about.whatWeDo.education.description')}
                            </p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">🏆</div>
                            <h3>{t('about.whatWeDo.olympiads.title')}</h3>
                            <p>
                                {t('about.whatWeDo.olympiads.description')}
                            </p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">🤝</div>
                            <h3>{t('about.whatWeDo.community.title')}</h3>
                            <p>
                                {t('about.whatWeDo.community.description')}
                            </p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">🎓</div>
                            <h3>{t('about.whatWeDo.mentorship.title')}</h3>
                            <p>
                                {t('about.whatWeDo.mentorship.description')}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Story */}
            <section className="section our-story-section">
                <div className="container">
                    <div className="story-content">
                        <h2 className="section-title">{t('about.story.title')}</h2>
                        <div className="story-text">
                            <p>{t('about.story.p1')}</p>
                            <p>{t('about.story.p2')}</p>
                            <p>{t('about.story.p3')}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Impact Stats */}
            <section className="section impact-section">
                <div className="container">
                    <h2 className="section-title text-center">{t('about.impact.title')}</h2>
                    <div className="impact-grid">
                        <div className="impact-card">
                            <div className="impact-number">500+</div>
                            <div className="impact-label">{t('about.impact.students')}</div>
                            <p className="impact-description">
                                {t('about.impact.countries')}
                            </p>
                        </div>
                        <div className="impact-card">
                            <div className="impact-number">50+</div>
                            <div className="impact-label">{t('about.impact.olympiads')}</div>
                            <p className="impact-description">
                                {t('about.impact.subjects')}
                            </p>
                        </div>
                        <div className="impact-card">
                            <div className="impact-number">100+</div>
                            <div className="impact-label">{t('about.impact.articles')}</div>
                            <p className="impact-description">
                                {t('about.impact.resources')}
                            </p>
                        </div>
                        <div className="impact-card">
                            <div className="impact-number">95%</div>
                            <div className="impact-label">{t('about.impact.satisfaction')}</div>
                            <p className="impact-description">
                                {t('about.impact.members')}
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default About
