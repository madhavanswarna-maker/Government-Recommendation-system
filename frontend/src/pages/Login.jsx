import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { Landmark, ShieldCheck } from 'lucide-react';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { t } = useLanguage();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:5000/api/auth/login', formData);
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user_role', response.data.role);
            localStorage.setItem('user_id', response.data.user_id);

            // Dispatch event to update Navbar immediately
            window.dispatchEvent(new Event('auth-change'));

            if (response.data.role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/profile');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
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
                        National Scheme Portal
                    </h1>
                    <p style={{ fontSize: '1.2rem', color: '#cbd5e1', lineHeight: 1.6, marginBottom: '2rem' }}>
                        Access your citizen dashboard to discover, apply, and track government welfare programs tailored specifically for you.
                    </p>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(0,0,0,0.2)', padding: '1rem 1.5rem', borderRadius: 'var(--radius)' }}>
                        <ShieldCheck size={24} color="var(--success)" />
                        <span style={{ fontSize: '0.95rem', fontWeight: 500 }}>Secure, Encrypted Government Gateway</span>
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
                        <h2 style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem' }}>{t('login_title')}</h2>
                        <p style={{ color: 'var(--text-muted)' }}>Enter your official credentials to access the portal</p>
                    </div>

                    {error && <div style={{ background: '#fef2f2', color: 'var(--danger)', padding: '0.75rem', borderRadius: 'var(--radius)', marginBottom: '1.5rem', border: '1px solid #fecaca', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <ShieldCheck size={16} /> {error}
                    </div>}

                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label className="input-label" style={{ textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.8rem' }}>{t('login_email')}</label>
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

                        <div className="input-group" style={{ marginBottom: '2rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <label className="input-label" style={{ textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.8rem', marginBottom: '0.5rem' }}>{t('login_password')}</label>
                                <a href="#" style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--primary)', marginBottom: '0.5rem' }}>Forgot password?</a>
                            </div>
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

                        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.875rem', fontSize: '1.05rem', fontWeight: 600 }}>
                            {t('login_btn')}
                        </button>
                    </form>

                    <div style={{ textAlign: 'center', marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-light)' }}>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                            Don't have a citizen account? <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 600 }}>{t('nav_register')}</Link>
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

export default Login;
