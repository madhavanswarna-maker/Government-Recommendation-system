import { useState, useEffect } from 'react';
import axios from 'axios';
import { X, User, Calendar, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ApplicationViewModal = ({ schemeId, onClose }) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (schemeId) {
            fetchApplications();
        }
    }, [schemeId]);

    const fetchApplications = async () => {
        try {
            const response = await axios.get(`http://localhost:5000/api/schemes/${schemeId}/applications`);
            setData(response.data);
        } catch (error) {
            console.error("Error fetching applications", error);
        } finally {
            setLoading(false);
        }
    };

    if (!schemeId) return null;

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.5)', zIndex: 1100,
            display: 'flex', justifyContent: 'center', alignItems: 'center'
        }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                style={{
                    background: 'white', padding: '2rem', borderRadius: '16px',
                    width: '90%', maxWidth: '600px', maxHeight: '80vh', overflowY: 'auto',
                    position: 'relative', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
                }}
            >
                <button onClick={onClose} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', cursor: 'pointer' }}>
                    <X size={24} />
                </button>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '2rem' }}>Loading details...</div>
                ) : data ? (
                    <>
                        <h2 style={{ marginBottom: '0.5rem', paddingRight: '2rem' }}>{data.scheme_name}</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Total Applications: <strong>{data.total_applications}</strong></p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {data.applicants.length === 0 ? (
                                <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>No applications yet.</p>
                            ) : data.applicants.map((user, index) => (
                                <div key={index} style={{ padding: '1rem', border: '1px solid var(--border)', borderRadius: '12px', background: '#f8fafc' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                            <div style={{ background: '#e0f2fe', padding: '0.8rem', borderRadius: '50%', color: '#0284c7' }}>
                                                <User size={20} />
                                            </div>
                                            <div>
                                                <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>{user.name}</div>
                                                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{user.email}</div>
                                            </div>
                                        </div>
                                        <span style={{ background: '#dcfce7', color: '#166534', padding: '0.2rem 0.8rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600 }}>Applied</span>
                                    </div>
                                    <div style={{ marginTop: '1rem', display: 'flex', gap: '1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Calendar size={16} /> {user.applied_date}</span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><MapPin size={16} /> {user.district}, {user.state}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                ) : (
                    <p>Failed to load data.</p>
                )}
            </motion.div>
        </div>
    );
};

export default ApplicationViewModal;
