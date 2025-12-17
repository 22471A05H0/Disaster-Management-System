import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { volunteersAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';
import './Volunteer.css';

const Volunteer = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: '',
        age: '',
        address: '',
        skills: [],
        availability: 'oncall',
        experience: ''
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const skillOptions = [
        { value: 'medical', label: '🏥 Medical/First Aid' },
        { value: 'rescue', label: '🚒 Search & Rescue' },
        { value: 'logistics', label: '📦 Logistics' },
        { value: 'counseling', label: '🧠 Counseling' },
        { value: 'driving', label: '🚗 Driving' },
        { value: 'cooking', label: '🍳 Cooking' },
        { value: 'communication', label: '📢 Communication' },
        { value: 'other', label: '✨ Other' }
    ];

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSkillToggle = (skill) => {
        if (formData.skills.includes(skill)) {
            setFormData({
                ...formData,
                skills: formData.skills.filter((s) => s !== skill)
            });
        } else {
            setFormData({
                ...formData,
                skills: [...formData.skills, skill]
            });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!user) {
            navigate('/login');
            return;
        }

        setLoading(true);
        setError('');

        try {
            await volunteersAPI.register(formData);
            setSuccess(true);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to register as volunteer');
        }
        setLoading(false);
    };

    return (
        <div className="volunteer-page">
            <div className="volunteer-hero">
                <h1>Become a Volunteer</h1>
                <p>Join our team of heroes making a difference in people's lives</p>
            </div>

            <div className="volunteer-container">
                <div className="volunteer-info">
                    <h2>Why Volunteer?</h2>
                    <div className="volunteer-benefits">
                        <div className="benefit-item">
                            <span className="benefit-icon">💪</span>
                            <div>
                                <h3>Make a Real Impact</h3>
                                <p>Your time and skills can directly save lives and help communities recover.</p>
                            </div>
                        </div>
                        <div className="benefit-item">
                            <span className="benefit-icon">🎓</span>
                            <div>
                                <h3>Learn New Skills</h3>
                                <p>Receive training in first aid, disaster response, and crisis management.</p>
                            </div>
                        </div>
                        <div className="benefit-item">
                            <span className="benefit-icon">🤝</span>
                            <div>
                                <h3>Join a Community</h3>
                                <p>Connect with like-minded individuals who share your passion for service.</p>
                            </div>
                        </div>
                        <div className="benefit-item">
                            <span className="benefit-icon">📜</span>
                            <div>
                                <h3>Get Certified</h3>
                                <p>Earn certifications and recognition for your volunteer contributions.</p>
                            </div>
                        </div>
                    </div>

                    <div className="volunteer-stats">
                        <h3>Our Volunteer Community</h3>
                        <div className="stats-grid">
                            <div className="stat-box">
                                <span className="stat-num">500+</span>
                                <span className="stat-text">Active Volunteers</span>
                            </div>
                            <div className="stat-box">
                                <span className="stat-num">50+</span>
                                <span className="stat-text">Missions Completed</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="volunteer-form-container">
                    {success ? (
                        <div className="success-message">
                            <span className="success-icon">🎉</span>
                            <h2>Welcome to the Team!</h2>
                            <p>Your application has been submitted successfully. We'll review it and contact you soon!</p>
                            <button onClick={() => navigate('/')} className="btn btn-primary">
                                Return Home
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="volunteer-form">
                            <h2>Volunteer Registration</h2>

                            {error && <div className="error-alert">{error}</div>}

                            <div className="form-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    required
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="your@email.com"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Phone</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="Your phone number"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Age</label>
                                    <input
                                        type="number"
                                        name="age"
                                        value={formData.age}
                                        onChange={handleChange}
                                        placeholder="Your age"
                                        min="18"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Availability</label>
                                    <select name="availability" value={formData.availability} onChange={handleChange}>
                                        <option value="fulltime">Full-time</option>
                                        <option value="parttime">Part-time</option>
                                        <option value="weekends">Weekends Only</option>
                                        <option value="oncall">On-call</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Address</label>
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    placeholder="Your address"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Skills (Select all that apply)</label>
                                <div className="skills-grid">
                                    {skillOptions.map((skill) => (
                                        <button
                                            key={skill.value}
                                            type="button"
                                            className={`skill-btn ${formData.skills.includes(skill.value) ? 'active' : ''}`}
                                            onClick={() => handleSkillToggle(skill.value)}
                                        >
                                            {skill.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Previous Experience (Optional)</label>
                                <textarea
                                    name="experience"
                                    value={formData.experience}
                                    onChange={handleChange}
                                    placeholder="Describe any relevant experience..."
                                    rows="3"
                                />
                            </div>

                            <button type="submit" className="btn btn-primary submit-btn" disabled={loading}>
                                {loading ? 'Submitting...' : '🤝 Join as Volunteer'}
                            </button>

                            {!user && (
                                <p className="login-notice">
                                    Please <a href="/login">login</a> to register as a volunteer
                                </p>
                            )}
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Volunteer;
