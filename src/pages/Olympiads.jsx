import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { getOlympiads } from '../lib/sanity'
import OlympiadCard from '../components/OlympiadCard'
import './Olympiads.css'

function Olympiads() {
    const { t } = useTranslation()
    const [olympiads, setOlympiads] = useState([])
    const [filteredOlympiads, setFilteredOlympiads] = useState([])
    const [loading, setLoading] = useState(true)
    const [selectedCategory, setSelectedCategory] = useState('All')
    const [showPast, setShowPast] = useState(false)

    useEffect(() => {
        async function fetchOlympiads() {
            try {
                const data = await getOlympiads()
                setOlympiads(data)
                setFilteredOlympiads(data)
            } catch (error) {
                console.error('Error fetching olympiads:', error)
            } finally {
                setLoading(false)
            }
        }
        fetchOlympiads()
    }, [])

    useEffect(() => {
        let filtered = olympiads

        // Filter by category
        if (selectedCategory !== 'All') {
            filtered = filtered.filter(olympiad => olympiad.category === selectedCategory)
        }

        // Filter by time (upcoming vs past)
        const now = new Date()
        if (!showPast) {
            filtered = filtered.filter(olympiad => new Date(olympiad.date) >= now)
        } else {
            filtered = filtered.filter(olympiad => new Date(olympiad.date) < now)
        }

        setFilteredOlympiads(filtered)
    }, [selectedCategory, showPast, olympiads])

    // Get unique categories
    const categories = ['All', ...new Set(olympiads.map(o => o.category).filter(Boolean))]

    // Separate upcoming and past
    const upcomingCount = olympiads.filter(o => new Date(o.date) >= new Date()).length
    const pastCount = olympiads.filter(o => new Date(o.date) < new Date()).length

    return (
        <div className="olympiads-page">
            {/* Header */}
            <section className="olympiads-header">
                <div className="container">
                    <h1 className="page-title">{t('olympiads.title')}</h1>
                    <p className="page-description">
                        {t('olympiads.description')}
                    </p>
                </div>
            </section>

            {/* Filters */}
            <section className="olympiads-filters-section">
                <div className="container">
                    <div className="filters-container">
                        {/* Time Filter */}
                        <div className="time-filters">
                            <button
                                onClick={() => setShowPast(false)}
                                className={`time-btn ${!showPast ? 'active' : ''}`}
                            >
                                {t('olympiads.upcoming')} ({upcomingCount})
                            </button>
                            <button
                                onClick={() => setShowPast(true)}
                                className={`time-btn ${showPast ? 'active' : ''}`}
                            >
                                {t('olympiads.past')} ({pastCount})
                            </button>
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

            {/* Olympiads Grid */}
            <section className="section">
                <div className="container">
                    {loading ? (
                        <div className="grid grid-3">
                            {[1, 2, 3, 4, 5, 6].map((i) => (
                                <div key={i} className="skeleton" style={{ height: '450px' }}></div>
                            ))}
                        </div>
                    ) : filteredOlympiads.length > 0 ? (
                        <>
                            <div className="results-count">
                                {t('olympiads.showing')} {filteredOlympiads.length} {showPast ? t('olympiads.past').toLowerCase() : t('olympiads.upcoming').toLowerCase()} {filteredOlympiads.length === 1 ? t('olympiads.olympiad') : t('olympiads.olympiads')}
                            </div>
                            <div className="grid grid-3">
                                {filteredOlympiads.map((olympiad) => (
                                    <OlympiadCard key={olympiad._id} olympiad={olympiad} />
                                ))}
                            </div>
                        </>
                    ) : (
                        <div className="empty-state">
                            <div className="empty-icon">🏆</div>
                            <h3>{t('olympiads.noneFound')}</h3>
                            <p>
                                {selectedCategory !== 'All'
                                    ? t('olympiads.adjustFilters')
                                    : showPast
                                        ? t('olympiads.noPast')
                                        : t('olympiads.noUpcoming')}
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    )
}

export default Olympiads
