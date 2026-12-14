import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Filter, ArrowRight, ThumbsUp, ThumbsDown, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Recommendations = () => {
    const [schemes, setSchemes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedSchemes, setSelectedSchemes] = useState([]);
    const navigate = useNavigate();
    const { t, t_content } = useLanguage();
    const userId = localStorage.getItem('user_id');

    const [showFilter, setShowFilter] = useState(false);
    const [filterCriteria, setFilterCriteria] = useState({
        minScore: 0,
        category: '',
        searchText: ''
    });

    useEffect(() => {
        fetchRecommendations();
    }, []);

    const fetchRecommendations = async () => {
        try {
            const response = await axios.post('http://localhost:5000/api/recommendations/', { user_id: userId });
            setSchemes(response.data);
        } catch (error) {
            console.error("Error fetching recommendations", error);
        } finally {
            setLoading(false);
        }
    };

    const handleFeedback = async (schemeId, action) => {
        try {
            await axios.post('http://localhost:5000/api/recommendations/feedback', {
                user_id: userId,
                scheme_id: schemeId,
                action: action
            });
            alert(`Thanks for your feedback! (${action})`);
        } catch (error) {
            console.error("Feedback failed", error);
        }
    };

    const toggleSelection = (scheme) => {
        if (selectedSchemes.find(s => s.id === scheme.id)) {
            setSelectedSchemes(selectedSchemes.filter(s => s.id !== scheme.id));
        } else {
            if (selectedSchemes.length >= 2) {
                alert("You can compare mostly 2 schemes at a time.");
                return;
            }
            setSelectedSchemes([...selectedSchemes, scheme]);
        }
    };

    const goToCompare = () => {
        if (selectedSchemes.length < 2) return;
        navigate('/compare', { state: { schemes: selectedSchemes } });
    };

    const filteredSchemes = schemes.filter(scheme => {
        // Filter by Score
        if (scheme.score * 100 < filterCriteria.minScore) return false;

        // Filter by Category (if implemented in scheme data, currently we rely on text search)
        // Let's use text search for Name/Description/Benefits/Docs/Category
        if (filterCriteria.searchText) {
            const tempSearch = filterCriteria.searchText.toLowerCase();
            const safeName = scheme.name || "";
            const safeDesc = scheme.description || "";
            const safeDocs = scheme.required_documents || "";
            const safeBenefits = scheme.benefit_amount || "";
            const safeCategory = scheme.category || "";
            const content = (safeName + " " + safeDesc + " " + safeDocs + " " + safeBenefits + " " + safeCategory).toLowerCase();
            // Also check translated fields if needed, but let's stick to main now
            if (!content.includes(tempSearch)) return false;
        }

        return true;
    });

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2>{t('rec_title')}</h2>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    {selectedSchemes.length > 0 && (
                        <button
                            onClick={goToCompare}
                            className="btn btn-primary"
                            disabled={selectedSchemes.length < 2}
                            style={{ opacity: selectedSchemes.length < 2 ? 0.6 : 1 }}
                        >
                            {t('rec_compare')} ({selectedSchemes.length})
                        </button>
                    )}
                    <button
                        className={`btn ${showFilter ? 'btn-primary' : 'btn-outline'}`}
                        onClick={() => setShowFilter(!showFilter)}
                        style={{ display: 'flex', gap: '0.5rem', padding: '0.5rem 1rem' }}
                    >
                        <Filter size={18} /> Filter
                    </button>
                </div>
            </div>

            {/* Filter Panel */}
            <motion.div
                initial={false}
                animate={{ height: showFilter ? 'auto' : 0, opacity: showFilter ? 1 : 0 }}
                style={{ overflow: 'hidden', marginBottom: showFilter ? '2rem' : 0 }}
            >
                <div className="card" style={{ background: '#f8fafc', padding: '1.5rem', display: 'flex', gap: '2rem', flexWrap: 'wrap', alignItems: 'end' }}>
                    <div className="input-group" style={{ minWidth: '200px' }}>
                        <label className="input-label">Search Keywords</label>
                        <input
                            type="text"
                            className="input-field"
                            placeholder="e.g. Farmer, Student, Housing..."
                            value={filterCriteria.searchText}
                            onChange={(e) => setFilterCriteria({ ...filterCriteria, searchText: e.target.value })}
                        />
                    </div>

                    <div className="input-group" style={{ minWidth: '200px' }}>
                        <label className="input-label">Minimum Match Score: {filterCriteria.minScore}%</label>
                        <input
                            type="range"
                            min="0"
                            max="90"
                            step="10"
                            style={{ width: '100%', cursor: 'pointer' }}
                            value={filterCriteria.minScore}
                            onChange={(e) => setFilterCriteria({ ...filterCriteria, minScore: Number(e.target.value) })}
                        />
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            <span>0%</span>
                            <span>90%</span>
                        </div>
                    </div>

                    <button
                        className="btn btn-outline"
                        onClick={() => setFilterCriteria({ minScore: 0, category: '', searchText: '' })}
                    >
                        Reset
                    </button>
                </div>
            </motion.div>

            {loading ? (
                <p>Loading personalized recommendations...</p>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
                    {filteredSchemes.length === 0 ? (
                        <p style={{ gridColumn: '1/-1', textAlign: 'center', color: 'var(--text-muted)' }}>No schemes match your filters.</p>
                    ) : filteredSchemes.map((scheme, index) => (
                        <motion.div
                            key={scheme.id}

                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="card"
                            style={{ display: 'flex', flexDirection: 'column', position: 'relative' }}
                        >
                            <div style={{ position: 'absolute', top: '1rem', right: '1rem' }}>
                                <input
                                    type="checkbox"
                                    checked={!!selectedSchemes.find(s => s.id === scheme.id)}
                                    onChange={() => toggleSelection(scheme)}
                                    style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                                />
                            </div>

                            <div style={{ marginBottom: 'auto', paddingRight: '2rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                                    <h3 style={{ fontSize: '1.25rem', margin: 0 }}>{t_content(scheme, 'name')}</h3>
                                </div>
                                <div style={{ marginBottom: '0.75rem' }}>
                                    <span style={{ background: 'var(--primary)', color: 'white', padding: '0.2rem 0.6rem', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 600 }}>
                                        {scheme.category || "General"}
                                    </span>
                                </div>

                                {/* Score Meter */}
                                <div style={{ margin: '0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <div style={{ flex: 1, height: '8px', background: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
                                        <div style={{
                                            width: `${scheme.score * 100}%`,
                                            height: '100%',
                                            background: scheme.match_status === 'Green' ? '#10b981' : scheme.match_status === 'Yellow' ? '#f59e0b' : '#ef4444'
                                        }}></div>
                                    </div>
                                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                                        {Math.round(scheme.score * 100)}% {t('rec_match')}
                                    </span>
                                </div>

                                <p style={{ color: 'var(--text-main)', fontWeight: 500, marginBottom: '0.5rem' }}>Benefits: {t_content(scheme, 'benefit_amount')}</p>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                                    <strong>Docs:</strong> {scheme.required_documents}
                                </p>
                            </div>

                            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', marginTop: '1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                <Link to={`/schemes/${scheme.id}`} className="btn btn-outline" style={{ flex: 1, textAlign: 'center', textDecoration: 'none' }}>
                                    {t('rec_details')}
                                </Link>
                                <a
                                    href={scheme.portal_link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-primary"
                                    onClick={() => handleFeedback(scheme.id, 'applied')}
                                    style={{ flex: 1, display: 'flex', gap: '0.5rem', textDecoration: 'none', justifyContent: 'center' }}
                                >
                                    {t('rec_apply')} <ExternalLink size={16} />
                                </a>
                            </div>

                            <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                                <button onClick={() => handleFeedback(scheme.id, 'liked')} className="btn btn-outline" style={{ padding: '0.5rem' }}>
                                    <ThumbsUp size={16} />
                                </button>
                                <button onClick={() => handleFeedback(scheme.id, 'disliked')} className="btn btn-outline" style={{ padding: '0.5rem' }}>
                                    <ThumbsDown size={16} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Recommendations;
