import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import { useSchemes } from '../../context/SchemeContext';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import './Home.css';

const Home = () => {
    const { t } = useTranslation();
    const { user } = useAuth();
    const { trendingSchemes, loading } = useSchemes();

    const features = [
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                </svg>
            ),
            title: t('home.features.step1'),
            description: t('home.features.step1Desc')
        },
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                    <path d="M22 4L12 14.01l-3-3" />
                </svg>
            ),
            title: t('home.features.step2'),
            description: t('home.features.step2Desc')
        },
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                    <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
                </svg>
            ),
            title: t('home.features.step3'),
            description: t('home.features.step3Desc')
        }
    ];

    const stats = [
        { value: '500+', label: t('home.stats.schemes') },
        { value: '10L+', label: t('home.stats.users') },
        { value: '28', label: t('home.stats.states') },
        { value: '15+', label: t('home.stats.categories') }
    ];

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-bg">
                    <div className="hero-gradient"></div>
                    <div className="hero-pattern"></div>
                </div>
                <div className="container hero-content">
                    <div className="hero-text">
                        <span className="hero-badge">🇮🇳 Digital India Initiative</span>
                        <h1 className="hero-title">
                            {t('home.title')}
                        </h1>
                        <p className="hero-subtitle">
                            {t('home.subtitle')}
                        </p>
                        <div className="hero-actions">
                            {user ? (
                                <Link to="/dashboard">
                                    <Button size="lg">{t('dashboard.welcome')}</Button>
                                </Link>
                            ) : (
                                <>
                                    <Link to="/register">
                                        <Button size="lg">{t('home.getStarted')}</Button>
                                    </Link>
                                    <Link to="/schemes">
                                        <Button variant="outline" size="lg">{t('home.exploreSchemes')}</Button>
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                    <div className="hero-visual">
                        <div className="hero-card-stack">
                            <div className="hero-card hero-card-1">
                                <div className="mini-badge">Education</div>
                                <div className="mini-title">Scholarship Program</div>
                                <div className="mini-tag badge-success">Eligible</div>
                            </div>
                            <div className="hero-card hero-card-2">
                                <div className="mini-badge">Health</div>
                                <div className="mini-title">Insurance Scheme</div>
                                <div className="mini-tag badge-success">Eligible</div>
                            </div>
                            <div className="hero-card hero-card-3">
                                <div className="mini-badge">Agriculture</div>
                                <div className="mini-title">Farmer Support</div>
                                <div className="mini-tag badge-primary">95% Match</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid">
                        {stats.map((stat, index) => (
                            <div key={index} className="stat-card">
                                <span className="stat-value">{stat.value}</span>
                                <span className="stat-label">{stat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">{t('home.features.title')}</h2>
                    </div>
                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <div key={index} className="feature-card">
                                <div className="feature-number">{index + 1}</div>
                                <div className="feature-icon">{feature.icon}</div>
                                <h3 className="feature-title">{feature.title}</h3>
                                <p className="feature-description">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trending Schemes */}
            <section className="trending-section">
                <div className="container">
                    <div className="section-header">
                        <div>
                            <h2 className="section-title">{t('dashboard.trending')}</h2>
                            <p className="section-subtitle">{t('dashboard.trendingDesc')}</p>
                        </div>
                        <Link to="/schemes" className="view-all-link">
                            {t('dashboard.viewAll')}
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>
                    {loading ? (
                        <div className="loading-grid">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="skeleton scheme-skeleton"></div>
                            ))}
                        </div>
                    ) : (
                        <div className="schemes-grid">
                            {trendingSchemes.slice(0, 3).map((scheme) => (
                                <Card key={scheme.id} scheme={scheme} />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            {!user && (
                <section className="cta-section">
                    <div className="container">
                        <div className="cta-card">
                            <div className="cta-content">
                                <h2>Ready to find schemes you're eligible for?</h2>
                                <p>Create your profile in just 2 minutes and unlock access to hundreds of welfare programs.</p>
                            </div>
                            <Link to="/register">
                                <Button size="lg" variant="secondary">
                                    Create Free Account
                                </Button>
                            </Link>
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
};

export default Home;
