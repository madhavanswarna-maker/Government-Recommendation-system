import { Github, Twitter, Linkedin, Facebook, Mail, Phone, MapPin, Landmark } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
    const { t } = useLanguage();

    return (
        <footer style={{ background: 'var(--primary)', color: '#f8fafc', padding: '3rem 0 0', marginTop: 'auto', borderTop: '4px solid var(--secondary)' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem', paddingBottom: '3rem' }}>

                    {/* Brand Section */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.2rem' }}>
                            <Landmark size={32} color="var(--secondary)" />
                            <h3 style={{ fontSize: '1.8rem', fontWeight: 700, margin: 0, color: 'white', letterSpacing: '-0.02em' }}>
                                GovScheme
                            </h3>
                        </div>
                        <p style={{ color: '#cbd5e1', lineHeight: '1.6', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                            National Portal for Government Benefits and Schemes. Empowering citizens with accessible, AI-driven discovery of public welfare programs.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <a href="#" className="social-icon"><Twitter size={20} /></a>
                            <a href="#" className="social-icon"><Facebook size={20} /></a>
                            <a href="#" className="social-icon"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.2rem', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Important Links</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                            <li><a href="/" className="footer-link">Home</a></li>
                            {(!localStorage.getItem('token') || localStorage.getItem('user_role') === 'user') && (
                                <>
                                    <li><a href="/dashboard" className="footer-link">Citizen Dashboard</a></li>
                                    <li><a href="/recommendations" className="footer-link">Scheme Directory</a></li>
                                </>
                            )}
                            {localStorage.getItem('user_role') === 'admin' && (
                                <>
                                    <li><a href="/admin" className="footer-link">Admin Portal</a></li>
                                    <li><a href="/admin/analytics" className="footer-link">Reports & Analytics</a></li>
                                </>
                            )}
                            {!localStorage.getItem('token') && (
                                <li><a href="/login" className="footer-link">Official Login</a></li>
                            )}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.2rem', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Contact Us</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', color: '#cbd5e1' }}>
                                <Mail size={20} color="var(--secondary)" style={{ marginTop: '2px' }} />
                                <div>
                                    <div style={{ fontWeight: 500, color: 'white' }}>Email Support</div>
                                    <div style={{ fontSize: '0.9rem' }}>helpdesk@govscheme.gov.in</div>
                                </div>
                            </li>
                            <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', color: '#cbd5e1' }}>
                                <Phone size={20} color="var(--secondary)" style={{ marginTop: '2px' }} />
                                <div>
                                    <div style={{ fontWeight: 500, color: 'white' }}>Toll Free Helpline</div>
                                    <div style={{ fontSize: '0.9rem' }}>1800-111-2222</div>
                                </div>
                            </li>
                            <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', color: '#cbd5e1' }}>
                                <MapPin size={20} color="var(--secondary)" style={{ marginTop: '2px' }} />
                                <div>
                                    <div style={{ fontWeight: 500, color: 'white' }}>Central Office</div>
                                    <div style={{ fontSize: '0.9rem' }}>Digital India Corp, New Delhi<br />110001, India</div>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', padding: '1.5rem 0', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', color: '#94a3b8', fontSize: '0.85rem' }}>
                    <p style={{ margin: 0 }}>&copy; {new Date().getFullYear()} Government Scheme Portal. All rights reserved.</p>
                    <div style={{ display: 'flex', gap: '1.5rem' }}>
                        <a href="#" style={{ color: '#94a3b8', textDecoration: 'none' }}>Privacy Policy</a>
                        <a href="#" style={{ color: '#94a3b8', textDecoration: 'none' }}>Terms of Use</a>
                        <a href="#" style={{ color: '#94a3b8', textDecoration: 'none' }}>Accessibility Statement</a>
                    </div>
                </div>
            </div>

            <style>{`
                .social-icon {
                    color: #cbd5e1;
                    background: rgba(255,255,255,0.1);
                    padding: 0.6rem;
                    border-radius: 50%;
                    display: inline-flex;
                    transition: all 0.3s ease;
                }
                .social-icon:hover {
                    background: var(--secondary);
                    color: white;
                    transform: translateY(-2px);
                }
                .footer-link {
                    color: #cbd5e1;
                    text-decoration: none;
                    transition: all 0.2s ease;
                    display: inline-block;
                }
                .footer-link:hover {
                    color: white;
                    transform: translateX(4px);
                }
            `}</style>
        </footer>
    );
};

export default Footer;
