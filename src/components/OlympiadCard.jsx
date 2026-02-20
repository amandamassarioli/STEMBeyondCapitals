import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import './OlympiadCard.css'

function OlympiadCard({ olympiad }) {
    const { t, i18n } = useTranslation()
    const [timeLeft, setTimeLeft] = useState('')

    useEffect(() => {
        if (!olympiad.date) return

        const calculateTimeLeft = () => {
            const difference = new Date(olympiad.date) - new Date()

            if (difference > 0) {
                const days = Math.floor(difference / (1000 * 60 * 60 * 24))
                const hours = Math.floor((difference / (1000 * 60 * 60)) % 24)

                if (days > 0) {
                    setTimeLeft(t('olympiads.card.daysLeft', { count: days }))
                } else if (hours > 0) {
                    setTimeLeft(t('olympiads.card.hoursLeft', { count: hours }))
                } else {
                    setTimeLeft(t('olympiads.card.startingSoon'))
                }
            } else {
                setTimeLeft(t('olympiads.card.eventPassed'))
            }
        }

        calculateTimeLeft()
        const timer = setInterval(calculateTimeLeft, 60000) // Update every minute

        return () => clearInterval(timer)
    }, [olympiad.date])

    const formatDate = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleDateString(i18n.language === 'pt' ? 'pt-BR' : 'en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
    }

    const isPast = new Date(olympiad.date) < new Date()

    return (
        <article className={`olympiad-card ${isPast ? 'past' : ''}`}>
            {olympiad.imageUrl && (
                <div className="olympiad-image">
                    <img src={olympiad.imageUrl} alt={olympiad.name} />
                    {!isPast && timeLeft && (
                        <div className="olympiad-countdown">{timeLeft}</div>
                    )}
                </div>
            )}
            <div className="olympiad-content">
                {olympiad.category && (
                    <span className="olympiad-category">{olympiad.category}</span>
                )}
                <h3 className="olympiad-title">{olympiad.name}</h3>
                {olympiad.description && (
                    <p className="olympiad-description">{olympiad.description}</p>
                )}
                <div className="olympiad-details">
                    {olympiad.date && (
                        <div className="olympiad-detail">
                            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                <line x1="16" y1="2" x2="16" y2="6" />
                                <line x1="8" y1="2" x2="8" y2="6" />
                                <line x1="3" y1="10" x2="21" y2="10" />
                            </svg>
                            <span>{formatDate(olympiad.date)}</span>
                        </div>
                    )}
                    {olympiad.deadline && (
                        <div className="olympiad-detail">
                            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <circle cx="12" cy="12" r="10" />
                                <polyline points="12 6 12 12 16 14" />
                            </svg>
                            <span>{t('olympiads.card.deadline')}: {formatDate(olympiad.deadline)}</span>
                        </div>
                    )}
                </div>
                {olympiad.registrationLink && !isPast && (
                    <a
                        href={olympiad.registrationLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="olympiad-register-btn"
                    >
                        {t('olympiads.card.register')}
                    </a>
                )}
            </div>
        </article>
    )
}

export default OlympiadCard
