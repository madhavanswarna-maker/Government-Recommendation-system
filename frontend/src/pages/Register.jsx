import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { Landmark, ShieldCheck, UserPlus } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({ email: '', password: '', role: 'user' });
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { t } = useLanguage();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/auth/register', formData);
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div style={{ display: 'flex', minHeight: 'calc(100vh - 80px)', background: 'var(--background)' }}>
            {/* Left Branding Panel */}
            <div style={{
                flex: 1,
                background: 'linear-gradient(135deg, var(--primary), #001f3f)',
                color: 'white',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: '4rem',
                position: 'relative',
                overflow: 'hidden'
            }} className="auth-branding">
                <div style={{ position: 'absolute', top: '-10%', right: '-10%', opacity: 0.1, transform: 'rotate(15deg)' }}>
                    <ShieldCheck size={500} />
                </div>

                <div style={{ position: 'relative', zIndex: 10, maxWidth: '500px' }}>
                    <div style={{ display: 'inline-flex', padding: '1rem', background: 'rgba(255,255,255,0.1)', borderRadius: '16px', marginBottom: '2rem' }}>
                        <Landmark size={48} color="var(--secondary)" />
                    </div>
                    <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1.5rem', lineHeight: 1.2 }}>
                        Citizen Registration
                    </h1>
                    <p style={{ fontSize: '1.2rem', color: '#cbd5e1', lineHeight: 1.6, marginBottom: '2rem' }}>
                        Create your official digital identity to seamlessly access hundreds of government welfare programs and benefits.
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(0,0,0,0.2)', padding: '1rem 1.5rem', borderRadius: 'var(--radius)' }}>
                            <ShieldCheck size={24} color="var(--success)" />
                            <span style={{ fontSize: '0.95rem', fontWeight: 500 }}>Data Protected under National Privacy Laws</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(255,255,255,0.05)', padding: '1rem 1.5rem', borderRadius: 'var(--radius)', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <UserPlus size={24} color="var(--secondary)" />
                            <span style={{ fontSize: '0.95rem', fontWeight: 500 }}>Fast, AI-Driven Eligibility Verification</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Form Panel */}
            <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '2rem' }}>
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="card"
                    style={{ width: '100%', maxWidth: '440px', padding: '3rem', borderTop: '4px solid var(--secondary)' }}
                >
                    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem' }}>{t('register_title')}</h2>
                        <p style={{ color: 'var(--text-muted)' }}>Complete the form below to register on the portal</p>
                    </div>

                    {error && <div style={{ background: '#fef2f2', color: 'var(--danger)', padding: '0.75rem', borderRadius: 'var(--radius)', marginBottom: '1.5rem', border: '1px solid #fecaca', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <ShieldCheck size={16} /> {error}
                    </div>}

                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label className="input-label" style={{ textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.8rem' }}>{t('register_email')}</label>
                            <input
                                type="email"
                                name="email"
                                className="input-field"
                                placeholder="citizen@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label className="input-label" style={{ textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.8rem' }}>{t('register_password')}</label>
                            <input
                                type="password"
                                name="password"
                                className="input-field"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="input-group" style={{ marginBottom: '2rem' }}>
                            <label className="input-label" style={{ textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.8rem' }}>{t('register_role')}</label>
                            <select
                                name="role"
                                className="input-field"
                                value={formData.role}
                                onChange={handleChange}
                                style={{ appearance: 'none', background: '#fff url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23003B73%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E") no-repeat right .75rem top 50%', backgroundSize: '.65rem auto' }}
                            >
                                <option value="user">Citizen / User</option>
                                <option value="admin">Government Official</option>
                            </select>
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.875rem', fontSize: '1.05rem', fontWeight: 600 }}>
                            {t('register_btn')}
                        </button>
                    </form>

                    <div style={{ textAlign: 'center', marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-light)' }}>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                            Already registered? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>{t('nav_login')}</Link>
                        </p>
                    </div>
                </motion.div>
            </div>

            <style>{`
                @media (max-width: 900px) {
                    .auth-branding {
                        display: none !important;
                    }
                }
            `}</style>
        </div>
    );
};

export default Register;
