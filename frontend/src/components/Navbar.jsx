import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LogOut, Globe, Menu, X, Landmark } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { language, setLanguage, t } = useLanguage();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const [userRole, setUserRole] = useState(localStorage.getItem('user_role'));
    const isAuthenticated = !!localStorage.getItem('token');

    // Update state when auth changes (login/logout)
    useEffect(() => {
        const handleAuthChange = () => {
            setUserRole(localStorage.getItem('user_role'));
        };

        window.addEventListener('auth-change', handleAuthChange);
        window.addEventListener('storage', handleAuthChange); // Cross-tab sync

        return () => {
            window.removeEventListener('auth-change', handleAuthChange);
            window.removeEventListener('storage', handleAuthChange);
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user_role');
        setUserRole(null);
        window.dispatchEvent(new Event('auth-change'));
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path;

    const navLinks = [
        ...(!isAuthenticated ? [{ path: '/', label: t('nav_home') }] : []),
        ...(isAuthenticated && userRole === 'user' ? [
            { path: '/dashboard', label: t('nav_dashboard') },
            { path: '/recommendations', label: t('rec_title') },
            { path: '/profile', label: 'Profile' }
        ] : []),
        ...(isAuthenticated && userRole === 'admin' ? [
            { path: '/admin', label: t('nav_admin') },
            { path: '/admin/analytics', label: 'Analytics' }
        ] : [])
    ];

    return (
        <nav style={{
            background: '#ffffff',
            borderBottom: '1px solid var(--border-light)',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            boxShadow: 'var(--shadow-sm)'
        }}>
            {/* Top Official Info Bar */}
            <div style={{ background: '#0f172a', color: '#e2e8f0', padding: '0.5rem 0', fontSize: '0.85rem', borderBottom: '3px solid var(--secondary)' }}>
                <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center' }}>

                    {/* Left: Accessibility Helpers */}
                    <div style={{ justifySelf: 'start' }}>
                        <span style={{ display: 'none', '@media (minWidth: 768px)': { display: 'inline' }, opacity: 0.8, fontSize: '0.8rem' }}>
                            Skip to Main Content
                        </span>
                    </div>

                    {/* Center: Official Tag */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifySelf: 'center' }}>
                        <div style={{ width: '16px', height: '12px', display: 'flex', flexDirection: 'column', borderRadius: '2px', overflow: 'hidden' }}>
                            <div style={{ background: '#FF9933', flex: 1 }}></div>
                            <div style={{ background: '#FFFFFF', flex: 1 }}></div>
                            <div style={{ background: '#138808', flex: 1 }}></div>
                        </div>
                        <span style={{ fontWeight: 500, letterSpacing: '0.02em', color: '#f8fafc' }}>
                            Government of India
                        </span>
                    </div>

                    {/* Right: Language */}
                    <div style={{ justifySelf: 'end' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(255,255,255,0.1)', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>
                            <Globe size={14} style={{ opacity: 0.9, color: 'var(--secondary)' }} />
                            <select
                                value={language}
                                onChange={(e) => setLanguage(e.target.value)}
                                style={{
                                    background: 'transparent',
                                    border: 'none',
                                    color: '#f8fafc',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    outline: 'none',
                                    fontSize: '0.8rem',
                                    padding: 0
                                }}
                            >
                                <option value="English" style={{ color: '#0f172a' }}>English</option>
                                <option value="Hindi" style={{ color: '#0f172a' }}>हिन्दी</option>
                                <option value="Tamil" style={{ color: '#0f172a' }}>தமிழ்</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '80px' }}>
                {/* Logo */}
                <Link to={isAuthenticated ? (userRole === 'admin' ? "/admin" : "/dashboard") : "/"} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', textDecoration: 'none' }}>
                    <div style={{ background: '#f8fafc', border: '1px solid var(--border-light)', padding: '0.5rem', borderRadius: '8px', color: 'var(--primary)', display: 'flex' }}>
                        <Landmark size={28} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                            GovScheme
                        </span>
                        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            National Portal
                        </span>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className="desktop-menu" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                    <div style={{ display: 'flex', gap: '1.5rem' }}>
                        {navLinks.map(link => (
                            <Link
                                key={link.path}
                                to={link.path}
                                style={{
                                    fontWeight: 500,
                                    textDecoration: 'none',
                                    color: isActive(link.path) ? 'var(--primary)' : 'var(--text-secondary)',
                                    fontSize: '0.95rem',
                                    padding: '0.5rem 0',
                                    position: 'relative',
                                    transition: 'color 0.2s'
                                }}
                            >
                                {link.label}
                                {isActive(link.path) && (
                                    <motion.div
                                        layoutId="underline"
                                        style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px', background: 'var(--secondary)', borderRadius: '3px 3px 0 0' }}
                                    />
                                )}
                            </Link>
                        ))}
                    </div>

                    <div style={{ width: '1px', height: '30px', background: 'var(--border-light)' }}></div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        {/* Auth Buttons */}
                        {!isAuthenticated ? (
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                <Link to="/login" style={{ fontWeight: 600, color: 'var(--primary)', textDecoration: 'none', fontSize: '0.9rem' }}>Log in</Link>
                                <Link to="/register" className="btn btn-primary" style={{ padding: '0.5rem 1.25rem', borderRadius: 'var(--radius)' }}>
                                    Register
                                </Link>
                            </div>
                        ) : (
                            <button onClick={handleLogout} className="btn" style={{ background: '#fef2f2', color: 'var(--danger)', border: '1px solid #fecaca', padding: '0.5rem 1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                <LogOut size={16} /> Logout
                            </button>
                        )}
                    </div>
                </div>

                {/* Mobile Menu Toggle */}
                <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)} style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)' }}>
                    {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{ overflow: 'hidden', background: 'white', borderTop: '1px solid var(--border-light)' }}
                    >
                        <div className="container" style={{ padding: '1rem 0', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {navLinks.map(link => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsMenuOpen(false)}
                                    style={{
                                        padding: '0.8rem 1rem',
                                        borderRadius: 'var(--radius)',
                                        background: isActive(link.path) ? '#f8fafc' : 'transparent',
                                        color: isActive(link.path) ? 'var(--primary)' : 'var(--text-main)',
                                        textDecoration: 'none',
                                        fontWeight: 500,
                                        borderLeft: isActive(link.path) ? '4px solid var(--secondary)' : '4px solid transparent'
                                    }}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <div style={{ height: '1px', background: 'var(--border-light)', margin: '1rem 0' }}></div>
                            {!isAuthenticated ? (
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', padding: '0 1rem' }}>
                                    <Link to="/login" className="btn btn-outline" style={{ textAlign: 'center' }} onClick={() => setIsMenuOpen(false)}>Log in</Link>
                                    <Link to="/register" className="btn btn-primary" style={{ textAlign: 'center' }} onClick={() => setIsMenuOpen(false)}>Register</Link>
                                </div>
                            ) : (
                                <div style={{ padding: '0 1rem' }}>
                                    <button onClick={handleLogout} className="btn" style={{ width: '100%', background: '#fef2f2', color: 'var(--danger)', border: '1px solid #fecaca' }}>
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Responsive Styles Injection */}
            <style>{`
                @media (max-width: 768px) {
                    .desktop-menu {
                        display: none !important;
                    }
                    .mobile-menu-btn {
                        display: block !important;
                    }
                }
            `}</style>
        </nav>
    );
};

export default Navbar;
