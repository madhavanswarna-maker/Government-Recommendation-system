import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, ExternalLink, FileText, CheckCircle, ThumbsUp, ThumbsDown } from 'lucide-react';

const SchemeDetails = () => {
    const { id } = useParams();
    const [scheme, setScheme] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // In a real app, we would fetch a single scheme by ID.
        // For now, we'll fetch all and find the one (since we don't have a specific get_scheme_by_id endpoint yet, or we can reuse recommendations/schemes list if cached).
        // Better: create a simple fetch endpoint or just fetch from schemes list.
        // To keep it simple and robust, let's fetch from the schemes endpoint if available, or just mock it if we can't easily get single.
        // Actually, we have /api/schemes, let's try to filter from there or just implement a get one.
        // Let's assume we can pass state or just fetch all for now.
        fetchSchemeDetails();
    }, [id]);

    const fetchSchemeDetails = async () => {
        try {
            // Ideally: await axios.get(`http://localhost:5000/api/schemes/${id}`);
            // But our current backend might not have this specific detailed endpoint.
            // Let's use the list for now.
            const response = await axios.get('http://localhost:5000/api/schemes/');
            const found = response.data.find(s => s.id === parseInt(id));
            setScheme(found);
        } catch (error) {
            console.error("Error fetching details", error);
        } finally {
            setLoading(false);
        }
    };

    const userId = localStorage.getItem('user_id');

    const handleApply = async () => {
        try {
            await axios.post('http://localhost:5000/api/recommendations/feedback', {
                user_id: userId,
                scheme_id: scheme.id,
                action: 'applied'
            });
        } catch (error) {
            console.error("Feedback failed", error);
        }
    };

    if (loading) return <div className="container" style={{ padding: '2rem 0' }}>Loading...</div>;
    if (!scheme) return <div className="container" style={{ padding: '2rem 0' }}>Scheme not found</div>;

    return (
        <div className="container" style={{ padding: '2rem 0', maxWidth: '800px' }}>
            <Link to="/recommendations" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-muted)' }}>
                <ArrowLeft size={20} /> Back to Recommendations
            </Link>

            <div className="card">
                <h1 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--primary)' }}>{scheme.name}</h1>
                <p style={{ fontSize: '1.2rem', color: 'var(--text-main)', marginBottom: '2rem' }}>{scheme.description}</p>

                <div style={{ display: 'grid', gap: '2rem' }}>

                    <section>
                        <h3 style={{ borderBottom: '2px solid var(--border)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Overview</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                            <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: 'var(--radius)' }}>
                                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Benefit Amount</div>
                                <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>{scheme.benefit_amount}</div>
                            </div>
                            <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: 'var(--radius)' }}>
                                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Income Limit</div>
                                <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>₹{scheme.income_limit || 'No Limit'}</div>
                            </div>
                            <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: 'var(--radius)' }}>
                                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Age Criteria</div>
                                <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>{scheme.age_min} - {scheme.age_max} years</div>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                            <FileText size={20} /> Required Documents
                        </h3>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                            {scheme.required_documents ? scheme.required_documents.split(',').map((doc, i) => (
                                <li key={i} style={{ background: '#e0f2fe', color: '#0369a1', padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.9rem' }}>
                                    {doc.trim()}
                                </li>
                            )) : (
                                <li style={{ background: '#f1f5f9', color: '#64748b', padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.9rem' }}>
                                    Not specified
                                </li>
                            )}
                        </ul>
                    </section>

                    <section>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                            <CheckCircle size={20} /> Application Guide
                        </h3>
                        <ol style={{ paddingLeft: '1.5rem', lineHeight: '1.6' }}>
                            <li style={{ marginBottom: '0.5rem' }}>Visit the official portal using the link below.</li>
                            <li style={{ marginBottom: '0.5rem' }}>Register or Login to the portal.</li>
                            <li style={{ marginBottom: '0.5rem' }}>Fill out the application form with personal details.</li>
                            <li style={{ marginBottom: '0.5rem' }}>Upload the required documents listed above.</li>
                            <li style={{ marginBottom: '0.5rem' }}>Submit the application and note down the Application ID.</li>
                        </ol>
                    </section>

                    <div style={{ marginTop: '1rem' }}>
                        <a
                            href={scheme.portal_link || '#'}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary"
                            onClick={handleApply}
                            style={{ display: 'inline-flex', gap: '0.5rem', padding: '0.8rem 2rem', fontSize: '1.1rem' }}
                        >
                            Apply Now <ExternalLink size={18} />
                        </a>
                        <div style={{ display: 'flex', gap: '0.8rem' }}>
                            <button onClick={() => {
                                handleApply(); // Reuse for tracking if needed, or create handleFeedback
                                axios.post('http://localhost:5000/api/recommendations/feedback', { user_id: userId, scheme_id: scheme.id, action: 'liked' });
                                alert('Liked!');
                            }} className="btn btn-outline" style={{ padding: '0.8rem', borderRadius: '50%' }}>
                                <ThumbsUp size={20} />
                            </button>
                            <button onClick={() => {
                                axios.post('http://localhost:5000/api/recommendations/feedback', { user_id: userId, scheme_id: scheme.id, action: 'disliked' });
                                alert('Disliked!');
                            }} className="btn btn-outline" style={{ padding: '0.8rem', borderRadius: '50%' }}>
                                <ThumbsDown size={20} />
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default SchemeDetails;
