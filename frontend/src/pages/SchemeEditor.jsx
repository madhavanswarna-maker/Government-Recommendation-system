import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Save } from 'lucide-react';

const SchemeEditor = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = !!id;

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        benefit_amount: '',
        income_limit: '',
        age_min: '',
        age_max: '',
        required_documents: '',
        state: 'Central',
        portal_link: ''
    });

    useEffect(() => {
        if (isEdit) {
            axios.get('http://localhost:5000/api/schemes/')
                .then(res => {
                    const found = res.data.find(s => s.id === parseInt(id));
                    if (found) setFormData(found);
                });
        }
    }, [id]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEdit) {
                await axios.put(`http://localhost:5000/api/schemes/${id}`, formData);
            } else {
                await axios.post('http://localhost:5000/api/schemes/', formData);
            }
            alert('Scheme saved!');
            navigate('/admin');
        } catch (error) {
            alert('Error saving scheme');
        }
    };

    return (
        <div className="container" style={{ padding: '2rem 0', maxWidth: '800px' }}>
            <button onClick={() => navigate('/admin')} className="btn btn-outline" style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem' }}>
                <ArrowLeft size={18} /> Back to Dashboard
            </button>

            <h2>{isEdit ? 'Edit Scheme' : 'Add New Scheme'}</h2>

            <form onSubmit={handleSubmit} className="card">
                <div style={{ display: 'grid', gap: '1.5rem' }}>
                    <div className="input-group">
                        <label className="input-label">Scheme Name</label>
                        <input type="text" name="name" className="input-field" value={formData.name} onChange={handleChange} required />
                    </div>

                    <div className="input-group">
                        <label className="input-label">Description</label>
                        <textarea name="description" className="input-field" rows="4" value={formData.description} onChange={handleChange} required></textarea>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="input-group">
                            <label className="input-label">Benefit Amount</label>
                            <input type="text" name="benefit_amount" className="input-field" value={formData.benefit_amount} onChange={handleChange} />
                        </div>
                        <div className="input-group">
                            <label className="input-label">Income Limit (₹)</label>
                            <input type="number" name="income_limit" className="input-field" value={formData.income_limit} onChange={handleChange} />
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="input-group">
                            <label className="input-label">Min Age</label>
                            <input type="number" name="age_min" className="input-field" value={formData.age_min} onChange={handleChange} />
                        </div>
                        <div className="input-group">
                            <label className="input-label">Max Age</label>
                            <input type="number" name="age_max" className="input-field" value={formData.age_max} onChange={handleChange} />
                        </div>
                    </div>

                    <div className="input-group">
                        <label className="input-label">Required Documents (comma separated)</label>
                        <input type="text" name="required_documents" className="input-field" value={formData.required_documents} onChange={handleChange} />
                    </div>

                    <div className="input-group">
                        <label className="input-label">Portal Link</label>
                        <input type="text" name="portal_link" className="input-field" value={formData.portal_link || ''} onChange={handleChange} />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                        <Save size={18} /> Save Scheme
                    </button>
                </div>
            </form>
        </div>
    );
};

export default SchemeEditor;
