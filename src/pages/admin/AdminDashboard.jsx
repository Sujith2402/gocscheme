import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useSchemes } from '../../context/SchemeContext';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Button from '../../components/common/Button';
import './Admin.css';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const { user, isAdmin } = useAuth();
    const { getAllSchemesAdmin } = useSchemes();
    const [stats, setStats] = useState({ schemes: 0, users: 0, views: 0 });
    const [seeding, setSeeding] = useState(false); // New state for seeding
    const [schemes, setSchemes] = useState([]);
    const [categoryData, setCategoryData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAdminAndLoad = async () => {
            const admin = await isAdmin();
            if (!admin) {
                navigate('/');
                return;
            }

            try {
                const allSchemes = await getAllSchemesAdmin();
                setSchemes(allSchemes);

                const usersSnap = await getDocs(collection(db, 'users'));
                const totalViews = allSchemes.reduce((sum, s) => sum + (s.views || 0), 0);

                setStats({
                    schemes: allSchemes.length,
                    users: usersSnap.size,
                    views: totalViews
                });

                const catCounts = {};
                allSchemes.forEach(s => {
                    catCounts[s.category] = (catCounts[s.category] || 0) + 1;
                });
                setCategoryData(Object.entries(catCounts).map(([name, value]) => ({ name, value })));
            } catch (err) {
                console.error('Error loading admin data:', err);
            }
            setLoading(false);
        };
        checkAdminAndLoad();
    }, [isAdmin, navigate, getAllSchemesAdmin]);

    const COLORS = ['#3B82F6', '#22C55E', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

    if (loading) return <div className="admin-page"><div className="container"><div className="skeleton" style={{ height: '400px' }}></div></div></div>;

    const handleSeed = async () => {
        if (window.confirm('This will add sample schemes to the database. Continue?')) {
            setSeeding(true);
            const { seedSchemes } = await import('../../utils/seedData');
            await seedSchemes();
            setSeeding(false);
            window.location.reload(); // Reload to show new stats
        }
    };

    return (
        <div className="admin-page">
            <div className="container">
                <header className="admin-header">
                    <h1>Admin Dashboard</h1>
                    <div className="admin-actions">
                        <Button onClick={handleSeed} loading={seeding} variant="secondary">
                            Seed Database
                        </Button>
                        <Link to="/admin/schemes"><Button>Manage Schemes</Button></Link>
                    </div>
                </header>

                <div className="stats-grid">
                    <div className="stat-card"><span className="stat-number">{stats.schemes}</span><span className="stat-label">Total Schemes</span></div>
                    <div className="stat-card"><span className="stat-number">{stats.users}</span><span className="stat-label">Registered Users</span></div>
                    <div className="stat-card"><span className="stat-number">{stats.views}</span><span className="stat-label">Total Views</span></div>
                </div>

                <div className="charts-grid">
                    <div className="chart-card">
                        <h3>Schemes by Category</h3>
                        <ResponsiveContainer width="100%" height={250}>
                            <PieChart>
                                <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                                    {categoryData.map((_, idx) => <Cell key={idx} fill={COLORS[idx % COLORS.length]} />)}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="chart-card">
                        <h3>Top Viewed Schemes</h3>
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={schemes.sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5).map(s => ({ name: s.name?.slice(0, 15) + '...', views: s.views || 0 }))}>
                                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="views" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="recent-section">
                    <h3>Recent Schemes</h3>
                    <table className="admin-table">
                        <thead>
                            <tr><th>Name</th><th>Category</th><th>Status</th><th>Views</th></tr>
                        </thead>
                        <tbody>
                            {schemes.slice(0, 5).map(s => (
                                <tr key={s.id}>
                                    <td>{s.name}</td>
                                    <td><span className="badge badge-primary">{s.category}</span></td>
                                    <td><span className={`status-badge ${s.status}`}>{s.status}</span></td>
                                    <td>{s.views || 0}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
