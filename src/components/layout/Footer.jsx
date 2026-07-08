import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './Footer.css';

const Footer = () => {
    const { t } = useTranslation();
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-main">
                    <div className="footer-brand">
                        <div className="footer-logo">
                            <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
                                <rect width="40" height="40" rx="10" fill="url(#footerGradient)" />
                                <path d="M12 28V16L20 12L28 16V28L20 24L12 28Z" fill="white" fillOpacity="0.9" />
                                <path d="M20 12V24" stroke="white" strokeWidth="2" />
                                <defs>
                                    <linearGradient id="footerGradient" x1="0" y1="0" x2="40" y2="40">
                                        <stop stopColor="#3B82F6" />
                                        <stop offset="1" stopColor="#22C55E" />
                                    </linearGradient>
                                </defs>
                            </svg>
                            <span className="footer-brand-text">GovScheme Mapper</span>
                        </div>
                        <p className="footer-tagline">
                            {t('footer.tagline', 'Connecting citizens with government welfare schemes they deserve.')}
                        </p>
                    </div>

                    <div className="footer-links">
                        <div className="footer-section">
                            <h4>{t('footer.quickLinks', 'Quick Links')}</h4>
                            <ul>
                                <li><Link to="/">{t('nav.home', 'Home')}</Link></li>
                                <li><Link to="/schemes">{t('nav.schemes', 'All Schemes')}</Link></li>
                                <li><Link to="/dashboard">{t('nav.dashboard', 'Dashboard')}</Link></li>
                            </ul>
                        </div>

                        <div className="footer-section">
                            <h4>{t('footer.categories', 'Categories')}</h4>
                            <ul>
                                <li><Link to="/schemes?category=Education">Education</Link></li>
                                <li><Link to="/schemes?category=Health">Health</Link></li>
                                <li><Link to="/schemes?category=Agriculture">Agriculture</Link></li>
                                <li><Link to="/schemes?category=Women">Women & Child</Link></li>
                            </ul>
                        </div>

                        <div className="footer-section">
                            <h4>{t('footer.support', 'Support')}</h4>
                            <ul>
                                <li><Link to="/help">Help Center</Link></li>
                                <li><Link to="/contact">Contact Us</Link></li>
                                <li><Link to="/faq">FAQs</Link></li>
                                <li><Link to="/feedback">Feedback</Link></li>
                            </ul>
                        </div>

                        <div className="footer-section">
                            <h4>{t('footer.legal', 'Legal')}</h4>
                            <ul>
                                <li><Link to="/privacy">Privacy Policy</Link></li>
                                <li><Link to="/terms">Terms of Service</Link></li>
                                <li><Link to="/accessibility">Accessibility</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="footer-copyright">
                        © {currentYear} GovScheme Mapper. {t('footer.rights', 'All rights reserved.')}
                    </p>
                    <div className="footer-badges">
                        <span className="footer-badge">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                            </svg>
                            Secure
                        </span>
                        <span className="footer-badge">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M12 16v-4M12 8h.01" />
                            </svg>
                            Verified Data
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
