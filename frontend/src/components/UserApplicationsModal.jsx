import { useState, useEffect } from 'react';
import axios from 'axios';
import { X, FileText, CheckCircle, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const UserApplicationsModal = ({ userId, onClose }) => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const { t } = useLanguage();

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            const response = await axios.get(`http://localhost:5000/api/profile/${userId}/applications`);
            setApplications(response.data);
        } catch (error) {
            console.error("Error fetching user applications", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(15, 23, 42, 0.7)', backdropFilter: 'blur(4px)', zIndex: 1100,
            display: 'flex', justifyContent: 'center', alignItems: 'center'
        }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                style={{
                    background: 'white', padding: '2rem', borderRadius: '16px',
                    width: '90%', maxWidth: '650px', maxHeight: '85vh', overflowY: 'auto',
                    position: 'relative', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
                }}
            >
                <button
                    onClick={onClose}
                    style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: '#f1f5f9', border: 'none', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#64748b' }}
                >
                    <X size={20} />
                </button>

                <h2 style={{ marginBottom: '0.5rem', fontSize: '1.8rem', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <FileText size={28} /> Track Your Applications
                </h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>View the status of all schemes you have applied for.</p>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>Loading applications...</div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {applications.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '3rem', background: '#f8fafc', borderRadius: '12px', border: '1px dashed var(--border)' }}>
                                <FileText size={48} color="var(--text-muted)" style={{ opacity: 0.5, marginBottom: '1rem' }} />
                                <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-main)' }}>No Applications Yet</h3>
                                <p style={{ color: 'var(--text-muted)', margin: 0 }}>You haven't applied to any schemes yet. Explore recommendations to get started!</p>
                            </div>
                        ) : applications.map((app, index) => (
                            <div key={index} style={{ padding: '1.25rem', border: '1px solid var(--border)', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#ffffff' }}>
                                <div>
                                    <h4 style={{ margin: '0 0 0.4rem 0', fontSize: '1.1rem', color: 'var(--primary)' }}>{app.scheme_name}</h4>
                                    <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                        <Clock size={14} /> Applied on: {app.applied_on}
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{
                                        display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                                        background: '#fef3c7', color: '#b45309',
                                        padding: '0.4rem 0.8rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 600
                                    }}>
                                        <span style={{ width: '8px', height: '8px', background: '#d97706', borderRadius: '50%', display: 'inline-block' }}></span>
                                        {app.status}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default UserApplicationsModal;
