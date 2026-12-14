import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const Compare = () => {
    const location = useLocation();
    const schemes = location.state?.schemes || [];

    if (schemes.length === 0) {
        return (
            <div className="container" style={{ padding: '2rem 0', textAlign: 'center' }}>
                <h2>No schemes selected</h2>
                <Link to="/recommendations" className="btn btn-primary">Back to Recommendations</Link>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <Link to="/recommendations" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-muted)' }}>
                <ArrowLeft size={20} /> Back to Recommendations
            </Link>

            <h2 style={{ marginBottom: '2rem' }}>Compare Schemes</h2>

            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', background: 'var(--surface)', borderRadius: 'var(--radius)', overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
                    <thead>
                        <tr>
                            <th style={{ padding: '1.5rem', textAlign: 'left', borderBottom: '1px solid var(--border)', background: '#f8fafc', width: '200px' }}>Feature</th>
                            {schemes.map(s => (
                                <th key={s.id} style={{ padding: '1.5rem', textAlign: 'left', borderBottom: '1px solid var(--border)', background: '#f8fafc' }}>
                                    {s.name}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style={{ padding: '1.5rem', fontWeight: 600, borderBottom: '1px solid var(--border)' }}>Benefits</td>
                            {schemes.map(s => <td key={s.id} style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)' }}>{s.benefit_amount}</td>)}
                        </tr>
                        <tr>
                            <td style={{ padding: '1.5rem', fontWeight: 600, borderBottom: '1px solid var(--border)' }}>Age Criteria</td>
                            {schemes.map(s => <td key={s.id} style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)' }}>{s.age_min} - {s.age_max} years</td>)}
                        </tr>
                        <tr>
                            <td style={{ padding: '1.5rem', fontWeight: 600, borderBottom: '1px solid var(--border)' }}>Income Limit</td>
                            {schemes.map(s => <td key={s.id} style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)' }}>₹{s.income_limit || 'N/A'}</td>)}
                        </tr>
                        <tr>
                            <td style={{ padding: '1.5rem', fontWeight: 600, borderBottom: '1px solid var(--border)' }}>Documents</td>
                            {schemes.map(s => <td key={s.id} style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)' }}>{s.required_documents}</td>)}
                        </tr>
                        <tr>
                            <td style={{ padding: '1.5rem', fontWeight: 600, borderBottom: '1px solid var(--border)' }}>Match Score</td>
                            {schemes.map(s => (
                                <td key={s.id} style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)' }}>
                                    <span style={{
                                        color: s.match_status === 'Green' ? '#10b981' : s.match_status === 'Yellow' ? '#f59e0b' : '#ef4444',
                                        fontWeight: 600
                                    }}>
                                        {Math.round(s.score * 100)}% ({s.match_status})
                                    </span>
                                </td>
                            ))}
                        </tr>
                        <tr>
                            <td style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)' }}></td>
                            {schemes.map(s => (
                                <td key={s.id} style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)' }}>
                                    <a href={s.portal_link} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ width: '100%', textDecoration: 'none' }}>Apply Now</a>
                                </td>
                            ))}
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Compare;
