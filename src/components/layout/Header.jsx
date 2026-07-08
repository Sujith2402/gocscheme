import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTranslation } from 'react-i18next';
import './Header.css';

const Header = () => {
    const { user, logout, userProfile } = useAuth();
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [langMenuOpen, setLangMenuOpen] = useState(false);

    const languages = [
        { code: 'en', name: 'English' },
        { code: 'hi', name: 'हिंदी' },
        { code: 'ta', name: 'தமிழ்' },
        { code: 'te', name: 'తెలుగు' },
        { code: 'ml', name: 'മലയാളം' }
    ];

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    const changeLanguage = (code) => {
        i18n.changeLanguage(code);
        setLangMenuOpen(false);
    };

    const isActive = (path) => location.pathname === path;

    return (
        <header className="header">
            <div className="header-container">
                <Link to="/" className="header-logo">
                    <div className="logo-icon">
                        <svg viewBox="0 0 40 40" fill="none">
                            <rect width="40" height="40" rx="10" fill="url(#logoGradient)" />
                            <path d="M12 28V16L20 12L28 16V28L20 24L12 28Z" fill="white" fillOpacity="0.9" />
                            <path d="M20 12V24" stroke="white" strokeWidth="2" />
                            <defs>
                                <linearGradient id="logoGradient" x1="0" y1="0" x2="40" y2="40">
                                    <stop stopColor="#3B82F6" />
                                    <stop offset="1" stopColor="#22C55E" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                    <span className="logo-text">
                        <span className="logo-primary">Gov</span>
                        <span className="logo-secondary">Scheme</span>
                    </span>
                </Link>

                <nav className={`header-nav ${mobileMenuOpen ? 'mobile-open' : ''}`}>
                    <Link
                        to="/"
                        className={`nav-link ${isActive('/') ? 'active' : ''}`}
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        {t('nav.home')}
                    </Link>
                    <Link
                        to="/schemes"
                        className={`nav-link ${isActive('/schemes') ? 'active' : ''}`}
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        {t('nav.schemes')}
                    </Link>
                    {user && (
                        <Link
                            to="/dashboard"
                            className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {t('nav.dashboard')}
                        </Link>
                    )}
                </nav>

                <div className="header-actions">
                    {/* Language Selector */}
                    <div className="lang-dropdown">
                        <button
                            className="lang-btn"
                            onClick={() => setLangMenuOpen(!langMenuOpen)}
                            aria-label="Select language"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
                            </svg>
                            <span>{languages.find(l => l.code === i18n.language)?.name || 'English'}</span>
                        </button>
                        {langMenuOpen && (
                            <div className="lang-menu">
                                {languages.map((lang) => (
                                    <button
                                        key={lang.code}
                                        className={`lang-option ${i18n.language === lang.code ? 'active' : ''}`}
                                        onClick={() => changeLanguage(lang.code)}
                                    >
                                        {lang.name}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {user ? (
                        <div className="user-menu">
                            <Link to="/profile" className="user-avatar">
                                {userProfile?.name?.charAt(0)?.toUpperCase() || user.email?.charAt(0)?.toUpperCase()}
                            </Link>
                            <button onClick={handleLogout} className="logout-btn">
                                {t('nav.logout')}
                            </button>
                        </div>
                    ) : (
                        <div className="auth-buttons">
                            <Link to="/login" className="btn-login">{t('nav.login')}</Link>
                            <Link to="/register" className="btn-register">{t('nav.register')}</Link>
                        </div>
                    )}

                    <button
                        className="mobile-menu-btn"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? (
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M18 6L6 18M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M3 12h18M3 6h18M3 18h18" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
