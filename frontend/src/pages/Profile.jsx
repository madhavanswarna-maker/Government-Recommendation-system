import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Wand2, Save, Mic, MicOff } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Profile = () => {
    const navigate = useNavigate();
    const { t } = useLanguage();
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        gender: '',
        category: '',
        income: '',
        occupation: '',
        state: '',
        district: '',
        special_status: [],
        showEducationSchemes: false,
        highest_qualification: '',
        currently_studying: 'No',
        course_level: '',
        institution_type: '',
        percentage_cgpa: ''
    });
    const [nlpText, setNlpText] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const userId = localStorage.getItem('user_id');

    useEffect(() => {
        fetchProfile();
    }, []);



    const fetchProfile = async () => {
        try {
            const response = await axios.get(`http://localhost:5000/api/profile/${userId}`);
            const data = response.data;
            const fetchedStatus = data.special_status || '';
            setFormData(prev => ({
                ...prev,
                ...data,
                special_status: typeof fetchedStatus === 'string' && fetchedStatus.trim() !== ''
                    ? fetchedStatus.split(',').map(s => s.trim())
                    : []
            }));
        } catch (error) {
            // Profile might not exist yet, which is fine
            console.log("Profile not found or error fetching");
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleCheckboxChange = (e) => {
        const { value, checked } = e.target;
        setFormData(prev => {
            let statuses = [...(prev.special_status || [])];
            if (checked) {
                if (!statuses.includes(value)) statuses.push(value);
            } else {
                statuses = statuses.filter(s => s !== value);
            }
            return { ...prev, special_status: statuses };
        });
    };

    const handleNlpParse = async () => {
        if (!nlpText) return;
        setLoading(true);
        try {
            const response = await axios.post('http://localhost:5000/api/profile/parse', { text: nlpText });
            if (Object.keys(response.data).length === 0) {
                setMessage('Could not extract details. Try a more descriptive sentence.');
            } else {
                setFormData(prev => ({ ...prev, ...response.data }));
                setMessage('Profile auto-filled from text!');
            }
        } catch (error) {
            console.error(error);
            setMessage(`Failed: ${error.response?.data?.message || error.message}`);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const submitData = {
                ...formData,
                special_status: Array.isArray(formData.special_status) ? formData.special_status.join(', ') : formData.special_status,
                user_id: userId
            };
            await axios.post('http://localhost:5000/api/profile/', submitData);
            setMessage('Profile saved successfully!');
            setTimeout(() => navigate('/recommendations'), 1000);
        } catch (error) {
            setMessage('Failed to save profile.');
        }
    };

    const [isListening, setIsListening] = useState(false);
    const [recognition, setRecognition] = useState(null);

    useEffect(() => {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recognitionInstance = new SpeechRecognition();
            // Set continuous to true so it keeps listening until toggled off
            recognitionInstance.continuous = true;
            recognitionInstance.interimResults = false;

            // Map app language to speech language
            const langMap = {
                'English': 'en-US',
                'Hindi': 'hi-IN',
                'Tamil': 'ta-IN'
            };
            recognitionInstance.lang = langMap[t('nav_home') === 'Home' ? 'English' : t('nav_home') === 'होम' ? 'Hindi' : 'Tamil'] || 'en-US';

            recognitionInstance.onresult = (event) => {
                let newTranscript = '';
                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        newTranscript += event.results[i][0].transcript + ' ';
                    }
                }
                const cleanText = newTranscript.trim();
                if (cleanText) {
                    setNlpText(prev => prev ? `${prev} ${cleanText}` : cleanText);
                }
            };

            recognitionInstance.onerror = (event) => {
                console.error("Speech recognition error", event.error);
                setIsListening(false);
                setMessage('Voice input stopped or failed. Please check microphone permissions.');
            };

            recognitionInstance.onend = () => {
                setIsListening(false);
            };

            setRecognition(recognitionInstance);
        }
    }, [t]);

    const toggleListening = () => {
        if (!recognition) {
            alert("Your browser does not support voice input.");
            return;
        }

        if (isListening) {
            recognition.stop();
            setIsListening(false);
            setMessage('Voice input stopped. Ready to Auto-Fill!');
        } else {
            try {
                recognition.start();
                setIsListening(true);
                setMessage('Listening continuously... Speak your details, then click the Mic again to stop.');
            } catch (error) {
                // Ignore DOMException if recognition already started
                console.error(error);
            }
        }
    };

    return (
        <div className="container" style={{ padding: '2.5rem 0', maxWidth: '1000px' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '2rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>{t('profile_title') || 'Citizen Profile'}</h2>
                <p style={{ color: 'var(--text-muted)' }}>Complete your profile to get the most accurate scheme recommendations tailored for you.</p>
            </div>

            {/* AI Auto-Fill Banner */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                    marginBottom: '2rem', background: 'linear-gradient(to right, #f0f9ff, #e0f2fe)',
                    border: '1px solid #bae6fd', borderRadius: '16px', padding: '1.5rem',
                    display: 'flex', flexDirection: 'column', gap: '1rem', boxShadow: '0 4px 6px -1px rgba(14, 165, 233, 0.1)'
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: '#0369a1' }}>
                    <div style={{ background: 'white', padding: '0.5rem', borderRadius: '50%', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                        <Wand2 size={24} color="#0ea5e9" />
                    </div>
                    <div>
                        <h3 style={{ fontSize: '1.2rem', margin: 0, fontWeight: 700 }}>AI Auto-Fill Profile</h3>
                        <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.9rem', color: '#0c4a6e', opacity: 0.8 }}>
                            Describe yourself or speak out loud, and AI will instantly fill this long form for you!
                        </p>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    <input
                        type="text"
                        style={{ flex: 1, padding: '0.8rem 1.2rem', borderRadius: '12px', border: '1px solid #93c5fd', outline: 'none', minWidth: '250px' }}
                        placeholder='e.g., "I am a 35 year old farmer from Maharashtra earning 2 lakhs..."'
                        value={nlpText}
                        onChange={(e) => setNlpText(e.target.value)}
                    />
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button
                            onClick={toggleListening}
                            className={`btn ${isListening ? 'btn-danger' : ''}`}
                            style={{
                                padding: '0.8rem', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                background: isListening ? '#ef4444' : 'white', color: isListening ? 'white' : '#0369a1', border: '1px solid #93c5fd'
                            }}
                            title="Voice Input"
                        >
                            {isListening ? <MicOff size={20} className="animate-pulse" /> : <Mic size={20} />}
                        </button>
                        <button onClick={handleNlpParse} className="btn btn-primary" style={{ padding: '0.8rem 2rem', borderRadius: '12px', fontWeight: 600 }} disabled={loading || isListening}>
                            {loading ? 'Processing...' : 'Auto-Fill Fields ✨'}
                        </button>
                    </div>
                </div>
            </motion.div>

            {message && (
                <div style={{ padding: '1rem', marginBottom: '1.5rem', background: message.includes('Failed') ? '#fee2e2' : '#dcfce7', color: message.includes('Failed') ? '#991b1b' : '#166534', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500 }}>
                    <Save size={18} /> {message}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>

                    {/* Basic Information Card */}
                    <div className="card" style={{ padding: '2rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', borderBottom: '2px solid var(--border)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                            <div style={{ background: '#f8fafc', padding: '0.6rem', borderRadius: '8px', color: 'var(--primary)' }}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                            </div>
                            <h3 style={{ margin: 0, fontSize: '1.3rem', color: 'var(--text-main)' }}>Personal Details</h3>
                        </div>

                        <div className="input-group" style={{ marginBottom: '1.2rem' }}>
                            <label className="input-label" style={{ fontWeight: 600 }}>Full Legal Name</label>
                            <input type="text" name="name" className="input-field" placeholder="Enter your full name" value={formData.name} onChange={handleChange} />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem', marginBottom: '1.2rem' }}>
                            <div className="input-group">
                                <label className="input-label" style={{ fontWeight: 600 }}>Age</label>
                                <input type="number" name="age" className="input-field" placeholder="Years" value={formData.age} onChange={handleChange} required />
                            </div>
                            <div className="input-group">
                                <label className="input-label" style={{ fontWeight: 600 }}>Gender</label>
                                <select name="gender" className="input-field" value={formData.gender} onChange={handleChange} required>
                                    <option value="" disabled>Select</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
                            <div className="input-group">
                                <label className="input-label" style={{ fontWeight: 600 }}>State</label>
                                <select name="state" className="input-field" value={formData.state} onChange={handleChange} required>
                                    <option value="" disabled>Select State</option>
                                    {[
                                        "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
                                        "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
                                        "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
                                        "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
                                        "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
                                        "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
                                        "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
                                    ].sort().map(state => (
                                        <option key={state} value={state}>{state}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="input-group">
                                <label className="input-label" style={{ fontWeight: 600 }}>District</label>
                                <input type="text" name="district" className="input-field" placeholder="e.g. Kochi" value={formData.district} onChange={handleChange} />
                            </div>
                        </div>
                    </div>

                    {/* Socio-Economic Information Card */}
                    <div className="card" style={{ padding: '2rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', borderBottom: '2px solid var(--border)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                            <div style={{ background: '#f8fafc', padding: '0.6rem', borderRadius: '8px', color: 'var(--secondary)' }}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
                            </div>
                            <h3 style={{ margin: 0, fontSize: '1.3rem', color: 'var(--text-main)' }}>Socio-Economic Info</h3>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem', marginBottom: '1.2rem' }}>
                            <div className="input-group">
                                <label className="input-label" style={{ fontWeight: 600 }}>Social Category</label>
                                <select name="category" className="input-field" value={formData.category} onChange={handleChange}>
                                    <option value="" disabled>Select</option>
                                    <option value="General">General</option>
                                    <option value="OBC">OBC</option>
                                    <option value="SC">SC</option>
                                    <option value="ST">ST</option>
                                    <option value="Minority">Minority</option>
                                </select>
                            </div>
                            <div className="input-group">
                                <label className="input-label" style={{ fontWeight: 600 }}>Annual Income (₹)</label>
                                <input type="number" name="income" className="input-field" placeholder="0" value={formData.income} onChange={handleChange} required />
                            </div>
                        </div>

                        <div className="input-group" style={{ marginBottom: '1.2rem' }}>
                            <label className="input-label" style={{ fontWeight: 600 }}>Occupation</label>
                            <select name="occupation" className="input-field" value={formData.occupation} onChange={handleChange} required>
                                <option value="" disabled>Select Occupation</option>
                                <option value="Student">Student</option>
                                <option value="Farmer">Farmer</option>
                                <option value="Employed">Employed</option>
                                <option value="Self-Employed">Self-Employed</option>
                                <option value="Unemployed">Unemployed</option>
                                <option value="Business Owner">Business Owner</option>
                                <option value="Homemaker">Homemaker</option>
                                <option value="Retired">Retired</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div className="input-group">
                            <label className="input-label" style={{ fontWeight: 600 }}>Special Status / Disabilities</label>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '0.5rem' }}>
                                {['Widow', 'Person with Disability', 'Senior Citizen', 'BPL (Below Poverty Line)', 'Single Mother', 'Orphan', 'Transgender'].map(status => (
                                    <label key={status} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
                                        <input
                                            type="checkbox"
                                            value={status}
                                            checked={(formData.special_status || []).includes(status)}
                                            onChange={handleCheckboxChange}
                                            style={{ width: '1.1rem', height: '1.1rem' }}
                                        />
                                        <span>{status}</span>
                                    </label>
                                ))}
                            </div>
                            <small style={{ color: 'var(--text-muted)', marginTop: '0.8rem', display: 'block' }}>Select all that apply. Helps find targeted empowerment schemes.</small>
                        </div>

                        <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '1rem', background: '#f0f9ff', borderRadius: '8px', border: '1px solid #bae6fd' }}>
                            <input
                                type="checkbox"
                                id="showEduToggle"
                                checked={formData.showEducationSchemes}
                                onChange={(e) => setFormData(prev => ({ ...prev, showEducationSchemes: e.target.checked }))}
                                style={{ width: '1.2rem', height: '1.2rem' }}
                            />
                            <label htmlFor="showEduToggle" style={{ fontWeight: 600, color: '#0369a1', cursor: 'pointer', margin: 0 }}>
                                Show Education-Based Schemes
                            </label>
                        </div>
                    </div>

                    {/* Education Details Card - Conditional Render */}
                    {(formData.occupation === 'Student' || formData.showEducationSchemes) && (
                        <div className="card" style={{ padding: '2rem', gridColumn: '1 / -1' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', borderBottom: '2px solid var(--border)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                                <div style={{ background: '#f8fafc', padding: '0.6rem', borderRadius: '8px', color: '#8b5cf6' }}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg>
                                </div>
                                <h3 style={{ margin: 0, fontSize: '1.3rem', color: 'var(--text-main)' }}>Education Details</h3>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '1.2rem' }}>
                                <div className="input-group">
                                    <label className="input-label" style={{ fontWeight: 600 }}>Highest Qualification</label>
                                    <select name="highest_qualification" className="input-field" value={formData.highest_qualification} onChange={handleChange}>
                                        <option value="">Select Qualification</option>
                                        <option value="10th">10th</option>
                                        <option value="12th">12th</option>
                                        <option value="Diploma">Diploma</option>
                                        <option value="UG">UG</option>
                                        <option value="PG">PG</option>
                                        <option value="PhD">PhD</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div className="input-group">
                                    <label className="input-label" style={{ fontWeight: 600 }}>Currently Studying?</label>
                                    <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
                                            <input type="radio" name="currently_studying" value="Yes" checked={formData.currently_studying === 'Yes'} onChange={handleChange} /> Yes
                                        </label>
                                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
                                            <input type="radio" name="currently_studying" value="No" checked={formData.currently_studying === 'No'} onChange={handleChange} /> No
                                        </label>
                                    </div>
                                </div>

                                <div className="input-group">
                                    <label className="input-label" style={{ fontWeight: 600 }}>Course Level <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>(Optional)</span></label>
                                    <select name="course_level" className="input-field" value={formData.course_level} onChange={handleChange}>
                                        <option value="">Select Course Level</option>
                                        <option value="UG">UG</option>
                                        <option value="PG">PG</option>
                                        <option value="ITI">ITI</option>
                                        <option value="Polytechnic">Polytechnic</option>
                                    </select>
                                </div>

                                <div className="input-group">
                                    <label className="input-label" style={{ fontWeight: 600 }}>Institution Type <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>(Optional)</span></label>
                                    <select name="institution_type" className="input-field" value={formData.institution_type} onChange={handleChange}>
                                        <option value="">Select</option>
                                        <option value="Government">Government</option>
                                        <option value="Private">Private</option>
                                    </select>
                                </div>

                                <div className="input-group">
                                    <label className="input-label" style={{ fontWeight: 600 }}>Percentage / CGPA <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>(Optional)</span></label>
                                    <input type="text" name="percentage_cgpa" className="input-field" placeholder="e.g. 85% or 8.5" value={formData.percentage_cgpa} onChange={handleChange} />
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Submit Action */}
                <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
                    <button type="submit" className="btn btn-primary" style={{ padding: '0.8rem 2.5rem', fontSize: '1.1rem', borderRadius: '12px', display: 'inline-flex', alignItems: 'center', gap: '0.8rem', boxShadow: '0 10px 15px -3px rgba(30, 58, 138, 0.3)' }}>
                        <Save size={20} /> Save Profile & View Schemes
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Profile;
