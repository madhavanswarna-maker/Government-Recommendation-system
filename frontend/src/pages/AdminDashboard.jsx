import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { BarChart, Users, FileText, Activity, Trash2, Edit, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import ApplicationViewModal from '../components/ApplicationViewModal';
import ViewUsersModal from '../components/ViewUsersModal';

const AdminDashboard = () => {
    const [stats, setStats] = useState({ total_users: 0, total_schemes: 0, active_profiles: 0, trending: [] });
    const [schemes, setSchemes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showUsersModal, setShowUsersModal] = useState(false);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const statsRes = await axios.get('http://localhost:5000/api/analytics/stats');
            setStats(statsRes.data);

            const schemesRes = await axios.get('http://localhost:5000/api/schemes/');
            setSchemes(schemesRes.data);

            setLoading(false);
        } catch (error) {
            console.error("Error fetching admin data", error);
        }
    };

    const handleDeleteScheme = async (id) => {
        if (!window.confirm("Are you sure?")) return;
        try {
            await axios.delete(`http://localhost:5000/api/schemes/${id}`);
            fetchData(); // Refresh
        } catch (error) {
            alert("Delete failed");
        }
    };

    const [selectedSchemeId, setSelectedSchemeId] = useState(null);

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <h2 style={{ marginBottom: '2rem' }}>Admin Dashboard</h2>

            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                <div onClick={() => setShowUsersModal(true)} style={{ cursor: 'pointer', transition: 'transform 0.2s', ':hover': { transform: 'translateY(-2px)' } }}>
                    <StatCard icon={<Users size={24} />} title="Total Citizens" value={stats.total_users} color="blue" actionIcon={<ChevronRight size={20} />} />
                </div>
                <StatCard icon={<FileText size={24} />} title="Total Schemes" value={stats.total_schemes} color="green" />
                <Link to="/admin/analytics" style={{ textDecoration: 'none' }}>
                    <StatCard icon={<Activity size={24} />} title="View Analytics" value="Reports" color="purple" actionIcon={<ChevronRight size={20} />} />
                </Link>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
                {/* Scheme Management */}
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <h3>Manage Schemes</h3>
                        <Link to="/admin/schemes/new" className="btn btn-primary">+ Add New Scheme</Link>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '2px solid var(--border)', textAlign: 'left' }}>
                                    <th style={{ padding: '0.5rem' }}>ID</th>
                                    <th style={{ padding: '0.5rem' }}>Name</th>
                                    <th style={{ padding: '0.5rem' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {schemes.map(s => (
                                    <tr key={s.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                        <td style={{ padding: '0.8rem 0.5rem' }}>{s.id}</td>
                                        <td style={{ padding: '0.8rem 0.5rem' }}>{s.name}</td>
                                        <td style={{ padding: '0.8rem 0.5rem', display: 'flex', gap: '0.5rem' }}>
                                            <button
                                                className="btn btn-outline"
                                                onClick={() => setSelectedSchemeId(s.id)}
                                                style={{ padding: '0.4rem', color: 'var(--primary)', borderColor: 'var(--primary)' }}
                                                title="View Applications"
                                            >
                                                <Users size={16} />
                                            </button>
                                            <Link to={`/admin/schemes/edit/${s.id}`} className="btn btn-outline" style={{ padding: '0.4rem' }}><Edit size={16} /></Link>
                                            <button className="btn btn-outline" onClick={() => handleDeleteScheme(s.id)} style={{ padding: '0.4rem', color: 'red', borderColor: 'red' }}><Trash2 size={16} /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Analytics Snapshot */}
                <div className="card">
                    <h3>Trending Schemes</h3>
                    <ul style={{ padding: 0, listStyle: 'none' }}>
                        {stats.trending.map((t, i) => (
                            <li key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--border)' }}>
                                <span>{t.name}</span>
                                <span style={{ fontWeight: 600 }}>{t.clicks} clicks</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {selectedSchemeId && (
                <ApplicationViewModal
                    schemeId={selectedSchemeId}
                    onClose={() => setSelectedSchemeId(null)}
                />
            )}

            {showUsersModal && (
                <ViewUsersModal onClose={() => setShowUsersModal(false)} />
            )}
        </div>
    );
};

const StatCard = ({ icon, title, value, color, actionIcon }) => (
    <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ padding: '1rem', borderRadius: '50%', background: `var(--${color}-100, #eee)`, color: `var(--${color}, ${color})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {icon}
            </div>
            <div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-main)', lineHeight: 1 }}>{value}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.25rem', fontWeight: 500 }}>{title}</div>
            </div>
        </div>
        {actionIcon && (
            <div style={{ color: '#94a3b8' }}>
                {actionIcon}
            </div>
        )}
    </div>
);

export default AdminDashboard;
