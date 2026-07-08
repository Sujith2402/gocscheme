import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useSchemes } from '../../context/SchemeContext';
import { useAuth } from '../../context/AuthContext';
import { getEligibilityBreakdown } from '../../utils/eligibility/eligibilityEngine';
import Button from '../../components/common/Button';
import './SchemeDetail.css';

const SchemeDetail = () => {
    const { id } = useParams();
    const { t } = useTranslation();
    const { getSchemeById } = useSchemes();
    const { userProfile } = useAuth();
    const [scheme, setScheme] = useState(null);
    const [loading, setLoading] = useState(true);
    const [eligibility, setEligibility] = useState(null);

    useEffect(() => {
        const fetchScheme = async () => {
            setLoading(true);
            const data = await getSchemeById(id);
            setScheme(data);
            if (data && userProfile) {
                setEligibility(getEligibilityBreakdown(userProfile, data));
            }
            setLoading(false);
        };
        fetchScheme();
    }, [id, getSchemeById, userProfile]);

    if (loading) {
        return (
            <div className="scheme-detail-page">
                <div className="container">
                    <div className="skeleton" style={{ height: '400px' }}></div>
                </div>
            </div>
        );
    }

    if (!scheme) {
        return (
            <div className="scheme-detail-page">
                <div className="container">
                    <div className="not-found">
                        <h2>Scheme not found</h2>
                        <Link to="/schemes"><Button>Browse All Schemes</Button></Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="scheme-detail-page">
            <div className="container">
                <Link to="/schemes" className="back-link">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                    Back to Schemes
                </Link>

                <div className="scheme-detail-layout">
                    <main className="scheme-main">
                        <header className="scheme-header">
                            <span className="badge badge-primary">{scheme.category}</span>
                            <h1>{scheme.name}</h1>
                            <p className="scheme-description">{scheme.description}</p>
                        </header>

                        <section className="detail-section highlight-section">
                            <h2>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                </svg>
                                {t('scheme.benefits')}
                            </h2>
                            <div className="detail-content">{scheme.benefits || 'Benefits information available on official portal.'}</div>
                        </section>

                        <section className="detail-section">
                            <h2>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                                    <path d="M22 4L12 14.01l-3-3" />
                                </svg>
                                {t('scheme.eligibility')}
                            </h2>
                            <ul className="criteria-list">
                                {scheme.ageRange && <li><strong>Age:</strong> {scheme.ageRange.min} - {scheme.ageRange.max} years</li>}
                                {scheme.incomeRange && <li><strong>Income Limit:</strong> ₹{(scheme.incomeRange.max).toLocaleString('en-IN')}</li>}
                                {scheme.targetCategories?.length > 0 && <li><strong>Category:</strong> {scheme.targetCategories.join(', ')}</li>}
                                {scheme.targetGenders?.length > 0 && <li><strong>Gender:</strong> {scheme.targetGenders.join(', ')}</li>}
                                {scheme.targetStates?.length > 0 && <li><strong>State:</strong> {scheme.targetStates.join(', ')}</li>}
                            </ul>
                        </section>

                        <section className="detail-section">
                            <h2>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                                    <path d="M14 2v6h6M16 13H8M16 17H8M16 21H8" />
                                </svg>
                                {t('scheme.documents')}
                            </h2>
                            <ul className="documents-list">
                                {scheme.documents?.map((doc, idx) => <li key={idx}>• {doc}</li>) || <li>Refer to official guidelines</li>}
                            </ul>
                        </section>

                        <section className="detail-section">
                            <h2>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="10" />
                                    <path d="M12 8v4M12 16h.01" />
                                </svg>
                                {t('scheme.howToApply')}
                            </h2>
                            <div className="detail-content">{scheme.applicationProcess || 'Visit the official portal to apply.'}</div>
                        </section>
                    </main>

                    <aside className="scheme-sidebar">
                        <div className="action-card">
                            {scheme.officialLink && (
                                <a href={scheme.officialLink} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                                    <Button fullWidth size="lg">
                                        Visit Official Website ↗
                                    </Button>
                                </a>
                            )}
                            <div className="meta-info">
                                <span>👁 {scheme.views || 0} views</span>
                            </div>
                        </div>

                        {eligibility && (
                            <div className="eligibility-card">
                                <div className={`eligibility-status ${eligibility.eligible ? 'eligible' : 'not-eligible'}`}>
                                    {eligibility.eligible ? '✓ You are Eligible' : '✗ Not Eligible'}
                                </div>
                                <ul className="eligibility-breakdown">
                                    {eligibility.criteria.map((c, idx) => (
                                        <li key={idx} className={c.met ? 'met' : 'not-met'}>
                                            <span>{c.met ? '✓' : '✗'}</span>
                                            <div>
                                                <strong>{c.label}</strong>
                                                <small>Your value: {c.userValue}</small>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default SchemeDetail;
