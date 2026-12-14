import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { User, FileText, BarChart, TrendingUp, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import UserApplicationsModal from '../components/UserApplicationsModal';

const Dashboard = () => {
    const [topSchemes, setTopSchemes] = useState([]);
    const [trendingSchemes, setTrendingSchemes] = useState([]);
    const [userName, setUserName] = useState('User');
    const { t, t_content } = useLanguage();
    const userId = localStorage.getItem('user_id');

    const [stats, setStats] = useState({ applications: 0, eligible: 0 });
    const [profileStatus, setProfileStatus] = useState("Incomplete");
    const [showApplicationsModal, setShowApplicationsModal] = useState(false);

    useEffect(() => {
        fetchDashboardData();
        fetchProfileData();
    }, []);

    const fetchProfileData = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/api/profile/${userId}`);
            if (res.data.name) setUserName(res.data.name.split(' ')[0]);

            // simple check for profile completeness
            if (res.data.name && res.data.state && res.data.occupation && res.data.income) {
                setProfileStatus("Active");
            } else {
                setProfileStatus("Incomplete");
            }

            // Fetch stats
            const statsRes = await axios.get(`http://localhost:5000/api/profile/${userId}/stats`);
            setStats(prev => ({ ...prev, applications: statsRes.data.applications_count }));

        } catch (error) {
            console.error("Profile fetch error", error);
        }
    };

    const fetchDashboardData = async () => {
        try {
            // Fetch Recommendations
            const recResponse = await axios.post('http://localhost:5000/api/recommendations/', { user_id: userId });
            setTopSchemes(recResponse.data.slice(0, 3));
            setStats(prev => ({ ...prev, eligible: recResponse.data.length }));

            // Fetch Trending
            const trendResponse = await axios.get('http://localhost:5000/api/schemes/trending');
            setTrendingSchemes(trendResponse.data);
        } catch (error) {
            console.error("Dashboard fetch error", error);
        }
    };

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 style={{ margin: 0 }}>{t('dash_welcome')}, {userName} 👋</h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                <DashboardCard
                    icon={<User size={32} color="var(--primary)" />}
                    title={t('dash_profile')}
                    value={profileStatus}
                    link="/profile"
                    linkText={t('dash_update')}
                />
                <DashboardCard
                    icon={<BarChart size={32} color="var(--success)" />}
                    title={t('dash_schemes')}
                    value={stats.eligible}
                    link="/recommendations"
                    linkText={t('dash_view_all')}
                />
                <DashboardCard
                    icon={<FileText size={32} color="var(--secondary)" />}
                    title={t('dash_applications')}
                    value={stats.applications}
                    onClick={() => setShowApplicationsModal(true)}
                    linkText="Track Status"
                />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                {/* Top Recommendations */}
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ margin: 0, fontSize: '1.25rem' }}>{t('dash_top_recs')}</h3>
                        <Link to="/recommendations" style={{ color: 'var(--primary)', fontWeight: 600 }}>{t('dash_view_all')}</Link>
                    </div>

                    {topSchemes.length === 0 ? (
                        <p style={{ color: 'var(--text-muted)' }}>Complete your profile to see recommendations.</p>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {topSchemes.map(s => (
                                <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
                                    <div>
                                        <h4 style={{ margin: '0 0 0.2rem 0', fontSize: '1rem' }}>{t_content(s, 'name')}</h4>
                                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t_content(s, 'benefit_amount')}</span>
                                    </div>
                                    <span style={{
                                        background: s.score >= 0.8 ? '#dcfce7' : '#fef9c3',
                                        color: s.score >= 0.8 ? '#166534' : '#854d0e',
                                        padding: '0.2rem 0.5rem',
                                        borderRadius: '4px',
                                        fontSize: '0.8rem',
                                        fontWeight: 600
                                    }}>
                                        {Math.round(s.score * 100)}% {t('rec_match')}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Trending Schemes */}
                <div className="card" style={{ background: '#f8fafc' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ margin: 0, fontSize: '1.25rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                            <TrendingUp size={20} color="#ea580c" /> {t('dash_trending')}
                        </h3>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {trendingSchemes.map(s => (
                            <div key={s.id} style={{ padding: '1rem', background: 'white', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
                                <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '1rem' }}>{t_content(s, 'name')}</h4>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '0.8rem', background: '#e0f2fe', color: '#0369a1', padding: '0.1rem 0.5rem', borderRadius: '10px' }}>
                                        {s.state}
                                    </span>
                                    <Link to={`/schemes/${s.id}`} style={{ fontSize: '0.9rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                                        {t('rec_details')} <ArrowRight size={14} />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {showApplicationsModal && (
                <UserApplicationsModal userId={userId} onClose={() => setShowApplicationsModal(false)} />
            )}
        </div>
    );
};

const DashboardCard = ({ icon, title, value, link, onClick, linkText }) => (
    <motion.div
        whileHover={{ y: -3 }}
        className="card"
    >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.2rem' }}>{title}</p>
                <h3 style={{ fontSize: '1.8rem', margin: 0 }}>{value}</h3>
            </div>
            <div style={{ padding: '0.8rem', background: '#f8fafc', borderRadius: '50%' }}>
                {icon}
            </div>
        </div>
        {link ? (
            <Link to={link} style={{ color: 'var(--primary)', fontSize: '0.9rem', fontWeight: 500 }}>{linkText} →</Link>
        ) : (
            <button
                onClick={onClick}
                style={{ background: 'none', border: 'none', padding: 0, color: 'var(--primary)', fontSize: '0.9rem', fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center' }}
            >
                {linkText} →
            </button>
        )}
    </motion.div>
);

export default Dashboard;
