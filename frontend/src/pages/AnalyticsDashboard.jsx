import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, RefreshCw, BarChart2 } from 'lucide-react';

const AnalyticsDashboard = () => {
    const [stats, setStats] = useState(null);
    const [feedback, setFeedback] = useState([]);
    const [training, setTraining] = useState(false);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        axios.get('http://localhost:5000/api/analytics/stats').then(res => setStats(res.data));
    }, []);

    useEffect(() => {
        fetchFeedback();
    }, [page]);

    const fetchFeedback = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/api/analytics/feedback?page=${page}&limit=5`); // Limit 5 for testing pagination
            setFeedback(res.data.feedback);
            setTotalPages(res.data.pages);
        } catch (error) {
            console.error("Error fetching feedback", error);
        }
    };

    const handleRetrain = async () => {
        setTraining(true);
        try {
            const res = await axios.post('http://localhost:5000/api/analytics/retrain');
            alert(`${res.data.message}\nNew Accuracy: ${res.data.accuracy}`);
        } catch (error) {
            alert("Retraining failed");
        } finally {
            setTraining(false);
        }
    };

    if (!stats) return <div className="container">Loading...</div>;

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <Link to="/admin" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-muted)' }}>
                <ArrowLeft size={20} /> Back to Dashboard
            </Link>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 style={{ margin: 0 }}>Analytics & AI Status</h2>
                <button onClick={handleRetrain} className="btn btn-primary" disabled={training} style={{ display: 'flex', gap: '0.5rem' }}>
                    <RefreshCw size={18} className={training ? 'spin' : ''} /> {training ? 'Training...' : 'Retrain AI Model'}
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                {/* Trending Chart Placeholder */}
                <div className="card">
                    <h3>Most Clicked Schemes</h3>
                    <div style={{ marginTop: '1rem' }}>
                        {stats.trending.map((t, i) => (
                            <div key={i} style={{ marginBottom: '1rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
                                    <span>{t.name}</span>
                                    <span>{t.clicks}</span>
                                </div>
                                <div style={{ height: '8px', background: '#f1f5f9', borderRadius: '4px' }}>
                                    <div style={{ width: `${(t.clicks / 150) * 100}%`, height: '100%', background: '#3b82f6', borderRadius: '4px' }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Feedback Log */}
                <div className="card">
                    <h3>Recent User Feedback</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                        {feedback.map((f, i) => {
                            return (
                                <div key={i} style={{ padding: '0.8rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <div style={{ fontWeight: 600 }}>{f.scheme}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{f.user} • {f.time}</div>
                                    </div>
                                    <span style={{
                                        padding: '0.2rem 0.6rem', borderRadius: '12px', fontSize: '0.8rem',
                                        background: f.action === 'liked' ? '#dcfce7' : f.action === 'disliked' ? '#fee2e2' : '#e0f2fe',
                                        color: f.action === 'liked' ? '#166534' : f.action === 'disliked' ? '#991b1b' : '#075985'
                                    }}>
                                        {f.action}
                                    </span>
                                </div>
                            );
                        })}
                        {feedback.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No feedback available.</p>}
                    </div>

                    {/* Pagination Controls */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                        <button
                            onClick={() => setPage(p => Math.max(1, p - 1))}
                            disabled={page === 1}
                            className="btn btn-outline"
                            style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                        >
                            Previous
                        </button>
                        <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Page {page} of {totalPages}</span>
                        <button
                            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                            disabled={page === totalPages || totalPages === 0}
                            className="btn btn-outline"
                            style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AnalyticsDashboard;
