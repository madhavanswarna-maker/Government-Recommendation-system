import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Search, FileText, Landmark, ShieldCheck, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Home = () => {
    const { t } = useLanguage();

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section style={{
                padding: '5rem 0 6rem',
                textAlign: 'center',
                background: 'linear-gradient(to bottom, var(--primary), #00264D)',
                color: 'white',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{ position: 'absolute', top: '-10%', left: '-5%', opacity: 0.05, transform: 'rotate(-15deg)' }}>
                    <Landmark size={400} />
                </div>
                <div style={{ position: 'absolute', bottom: '-10%', right: '-5%', opacity: 0.05, transform: 'rotate(15deg)' }}>
                    <ShieldCheck size={400} />
                </div>

                <div className="container" style={{ position: 'relative', zIndex: 10 }}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '0.8rem', background: 'rgba(255,255,255,0.1)', padding: '0.5rem 1.25rem', borderRadius: '999px', marginBottom: '2rem', border: '1px solid rgba(255,255,255,0.2)' }}
                    >
                        <ShieldCheck size={20} color="var(--secondary)" />
                        <span style={{ fontSize: '0.9rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Official National Portal</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        style={{ fontSize: '3.5rem', marginBottom: '1.5rem', fontWeight: 800, lineHeight: 1.2, letterSpacing: '-0.02em', maxWidth: '900px', margin: '0 auto 1.5rem' }}
                    >
                        {t('home_title')}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        style={{ fontSize: '1.25rem', color: '#cbd5e1', maxWidth: '750px', margin: '0 auto 2.5rem', lineHeight: 1.6 }}
                    >
                        {t('home_subtitle')}
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}
                    >
                        <Link to="/register" className="btn" style={{
                            fontSize: '1.1rem',
                            padding: '1rem 2.5rem',
                            background: 'var(--secondary)',
                            color: 'white',
                            boxShadow: '0 4px 14px rgba(233, 107, 16, 0.4)',
                            gap: '0.5rem'
                        }}>
                            {t('home_get_started')} <ArrowRight size={20} />
                        </Link>
                        <Link to="/login" className="btn" style={{
                            fontSize: '1.1rem',
                            padding: '1rem 2.5rem',
                            background: 'rgba(255,255,255,0.1)',
                            border: '1.5px solid rgba(255,255,255,0.3)',
                            color: 'white'
                        }}>
                            {t('nav_login')}
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Informational Banner */}
            <div style={{ background: 'var(--secondary)', padding: '0.8rem 0', color: 'white', textAlign: 'center', fontSize: '0.95rem', fontWeight: 500 }}>
                <div className="container">
                    Ensure your profile is complete to get the most accurate scheme recommendations.
                </div>
            </div>

            {/* Features Section */}
            <section style={{ padding: '5rem 0', background: 'var(--background)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
                            Platform Features
                        </h2>
                        <div style={{ width: '80px', height: '4px', background: 'var(--secondary)', margin: '0 auto', borderRadius: '2px' }}></div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
                        <FeatureCard
                            icon={<Search size={36} color="var(--primary)" />}
                            title="Personalized Search"
                            description="Our advanced AI engine scans hundreds of central and state schemes to find the ones that perfectly match your demographic profile, age, income, and category."
                            to="/recommendations"
                        />
                        <FeatureCard
                            icon={<FileText size={36} color="var(--primary)" />}
                            title="Instant Eligibility Check"
                            description="Bypass complex bureaucracy. Instantly check your eligibility for schemes with our rigorous rule-based validation system before you apply."
                            to="/recommendations"
                        />
                        <FeatureCard
                            icon={<CheckCircle size={36} color="var(--primary)" />}
                            title="Seamless Application"
                            description="Get structured, step-by-step application guides and verified requisite document lists to apply for government schemes completely hassle-free."
                            to="/dashboard"
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, description, to }) => {
    const CardContent = (
        <motion.div
            whileHover={{ y: -8, boxShadow: 'var(--shadow-lg)' }}
            className="card"
            style={{
                textAlign: 'left',
                padding: '2.5rem 2rem',
                height: '100%',
                cursor: to ? 'pointer' : 'default',
                borderTop: '4px solid var(--primary)',
                display: 'flex',
                flexDirection: 'column'
            }}
        >
            <div style={{
                marginBottom: '1.5rem',
                display: 'inline-flex',
                padding: '1.2rem',
                background: '#f1f5f9',
                borderRadius: '12px',
                border: '1px solid var(--border-light)'
            }}>
                {icon}
            </div>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.4rem', color: 'var(--text-main)', fontWeight: 700 }}>{title}</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, flexGrow: 1 }}>{description}</p>

            {to && (
                <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--secondary)', fontWeight: 600, fontSize: '0.95rem' }}>
                    Learn More <ArrowRight size={16} />
                </div>
            )}
        </motion.div>
    );

    return to ? <Link to={to} style={{ textDecoration: 'none', color: 'inherit', display: 'block', height: '100%' }}>{CardContent}</Link> : CardContent;
};

export default Home;
