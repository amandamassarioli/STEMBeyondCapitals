import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import './Footer.css'

function Footer() {
    const { t } = useTranslation()
    const currentYear = new Date().getFullYear()

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3 className="footer-title">STEM Beyond Capitals</h3>
                        <p className="footer-description">
                            {t('footer.description', { defaultValue: 'Empowering students to excel in STEM education and olympiad competitions.' })}
                        </p>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-heading">{t('footer.links')}</h4>
                        <div className="footer-links">
                            <Link to="/" className="footer-link">{t('navbar.home')}</Link>
                            <Link to="/about" className="footer-link">{t('navbar.about')}</Link>
                            <Link to="/articles" className="footer-link">{t('navbar.articles')}</Link>
                            <Link to="/olympiads" className="footer-link">{t('navbar.olympiads')}</Link>
                        </div>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-heading">{t('footer.followUs')}</h4>
                        <div className="footer-social">
                            <a href="#" className="social-link" aria-label="Twitter">
                                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                                </svg>
                            </a>
                            <a href="#" className="social-link" aria-label="LinkedIn">
                                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                                    <circle cx="4" cy="4" r="2" />
                                </svg>
                            </a>
                            <a href="#" className="social-link" aria-label="Instagram">
                                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="footer-copyright">
                        © {currentYear} STEM Beyond Capitals. {t('footer.rights')}
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
