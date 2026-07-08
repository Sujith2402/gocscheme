import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import { useSchemes } from '../../context/SchemeContext';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { seedSchemes } from '../../utils/seedData'; // Import seeder
import './Dashboard.css';

const Dashboard = () => {
    const { t } = useTranslation();
    const { user, userProfile } = useAuth();
    const { eligibleSchemes, recommendedSchemes, trendingSchemes, loading } = useSchemes();
    const [seeding, setSeeding] = useState(false); // State for seeding

    if (!userProfile) {
        return (
            <div className="dashboard-page">
                <div className="container">
                    <div className="no-profile-card">
                        <div className="no-profile-icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                                <circle cx="12" cy="7" r="4" />
                            </svg>
                        </div>
                        <h2>{t('dashboard.noProfile')}</h2>
                        <p>Complete your profile to see schemes you're eligible for</p>
                        <Link to="/profile">
                            <Button>{t('dashboard.completeProfile')}</Button>
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    const handleSeed = async () => {
        if (window.confirm('Add sample schemes to database?')) {
            try {
                setSeeding(true);
                console.log("Starting seed...");
                const result = await seedSchemes();
                console.log("Seed result:", result);
                if (result) {
                    alert('Schemes added successfully!');
                    window.location.reload();
                } else {
                    alert('Failed to add schemes. Check console for details.');
                }
            } catch (error) {
                console.error("Seed error:", error);
                alert('Error: ' + error.message);
            } finally {
                setSeeding(false);
            }
        }
    };

    const SchemeSection = ({ title, description, schemes, viewAllLink }) => (
        <section className="dashboard-section">
            <div className="section-header">
                <div>
                    <h2 className="section-title">{title}</h2>
                    <p className="section-subtitle">{description}</p>
                </div>
                {viewAllLink && (
                    <Link to={viewAllLink} className="view-all-link">
                        {t('dashboard.viewAll')}
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </Link>
                )}
            </div>
            {loading ? (
                <div className="schemes-grid">
                    {[1, 2, 3].map(i => <div key={i} className="skeleton scheme-skeleton"></div>)}
                </div>
            ) : schemes.length > 0 ? (
                <div className="schemes-grid">
                    {schemes.slice(0, 3).map(scheme => <Card key={scheme.id} scheme={scheme} />)}
                </div>
            ) : (
                <div className="empty-state">No schemes found</div>
            )}
        </section>
    );

    return (
        <div className="dashboard-page">
            <div className="container">
                <div className="dashboard-header">
                    <div className="welcome-section">
                        <h1>{t('dashboard.welcome')}, {userProfile.name?.split(' ')[0]}!</h1>
                        <p>Here are schemes matched to your profile</p>
                        {/* Temporary Seed Button for User */}
                        <div style={{ marginTop: '1rem' }}>
                            <Button onClick={handleSeed} loading={seeding} variant="secondary" size="sm">
                                ⚡ Seed Database (Test)
                            </Button>
                        </div>
                    </div>
                    <div className="profile-summary">
                        <div className="profile-avatar">
                            {userProfile.name?.charAt(0)?.toUpperCase()}
                        </div>
                        <div className="profile-info">
                            <span className="profile-name">{userProfile.name}</span>
                            <span className="profile-details">{userProfile.state} • {userProfile.category}</span>
                        </div>
                        <Link to="/profile" className="edit-link">Edit</Link>
                    </div>
                </div>

                <div className="stats-row">
                    <div className="stat-item">
                        <span className="stat-number">{eligibleSchemes.length}</span>
                        <span className="stat-text">Eligible Schemes</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">{recommendedSchemes.length}</span>
                        <span className="stat-text">Recommended</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">{userProfile.age}</span>
                        <span className="stat-text">Years Old</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">₹{(userProfile.income / 100000).toFixed(1)}L</span>
                        <span className="stat-text">Annual Income</span>
                    </div>
                </div>

                <SchemeSection
                    title={t('dashboard.eligible')}
                    description={t('dashboard.eligibleDesc')}
                    schemes={eligibleSchemes}
                    viewAllLink="/schemes?eligible=true"
                />

                <SchemeSection
                    title={t('dashboard.recommended')}
                    description={t('dashboard.recommendedDesc')}
                    schemes={recommendedSchemes}
                    viewAllLink="/schemes"
                />

                <SchemeSection
                    title={t('dashboard.trending')}
                    description={t('dashboard.trendingDesc')}
                    schemes={trendingSchemes}
                    viewAllLink="/schemes"
                />
            </div>
        </div>
    );
};

export default Dashboard;
