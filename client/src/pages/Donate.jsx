import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { donationsAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';
import './Donate.css';

const Donate = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        donorName: user?.name || '',
        email: user?.email || '',
        phone: '',
        amount: '',
        donationType: 'money',
        otherDescription: '',
        message: ''
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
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
            // Include otherDescription in message if donation type is 'other'
            const submitData = {
                ...formData,
                message: formData.donationType === 'other'
                    ? `[Other: ${formData.otherDescription}] ${formData.message}`
                    : formData.message
            };
            await donationsAPI.create(submitData);
            setSuccess(true);
            setFormData({
                donorName: user?.name || '',
                email: user?.email || '',
                phone: '',
                amount: '',
                donationType: 'money',
                otherDescription: '',
                message: ''
            });
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to process donation');
        }
        setLoading(false);
    };

    return (
        <div className="donate-page">
            <div className="donate-hero">
                <h1>Make a Donation</h1>
                <p>Your generosity can save lives and rebuild hope</p>
            </div>

            <div className="donate-container">
                <div className="donate-info">
                    <h2>Why Donate?</h2>
                    <div className="donate-reasons">
                        <div className="reason-item">
                            <span className="reason-icon">🍽️</span>
                            <div>
                                <h3>Food & Water</h3>
                                <p>₹500 can feed a family for a week</p>
                            </div>
                        </div>
                        <div className="reason-item">
                            <span className="reason-icon">💊</span>
                            <div>
                                <h3>Medical Supplies</h3>
                                <p>₹1000 provides essential medicines</p>
                            </div>
                        </div>
                        <div className="reason-item">
                            <span className="reason-icon">🏠</span>
                            <div>
                                <h3>Shelter</h3>
                                <p>₹5000 helps build temporary shelters</p>
                            </div>
                        </div>
                        <div className="reason-item">
                            <span className="reason-icon">📚</span>
                            <div>
                                <h3>Rehabilitation</h3>
                                <p>₹10000 supports long-term recovery</p>
                            </div>
                        </div>
                    </div>

                    <div className="donation-impact">
                        <h3>Your Impact So Far</h3>
                        <div className="impact-stats">
                            <div className="impact-item">
                                <span className="impact-number">₹50L+</span>
                                <span className="impact-label">Total Raised</span>
                            </div>
                            <div className="impact-item">
                                <span className="impact-number">5000+</span>
                                <span className="impact-label">Donors</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="donate-form-container">
                    {success ? (
                        <div className="success-message">
                            <span className="success-icon">✅</span>
                            <h2>Thank You!</h2>
                            <p>Your donation has been recorded successfully. We'll contact you for payment details.</p>
                            <button onClick={() => setSuccess(false)} className="btn btn-primary">
                                Make Another Donation
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="donate-form">
                            <h2>Donation Form</h2>

                            {error && <div className="error-alert">{error}</div>}

                            <div className="form-group">
                                <label>Your Name</label>
                                <input
                                    type="text"
                                    name="donorName"
                                    value={formData.donorName}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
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
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Donation Type</label>
                                    <select name="donationType" value={formData.donationType} onChange={handleChange}>
                                        <option value="money">Money</option>
                                        <option value="food">Food</option>
                                        <option value="clothes">Clothes</option>
                                        <option value="medicine">Medicine</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Amount (₹)</label>
                                    <input
                                        type="number"
                                        name="amount"
                                        value={formData.amount}
                                        onChange={handleChange}
                                        placeholder="Enter amount"
                                        min="1"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Conditional text field for 'Other' donation type */}
                            {formData.donationType === 'other' && (
                                <div className="form-group other-description">
                                    <label>Please specify what you'd like to donate</label>
                                    <input
                                        type="text"
                                        name="otherDescription"
                                        value={formData.otherDescription}
                                        onChange={handleChange}
                                        placeholder="e.g., Blankets, Tents, School supplies..."
                                        required
                                    />
                                </div>
                            )}

                            <div className="quick-amounts">
                                {[500, 1000, 2500, 5000, 10000].map((amount) => (
                                    <button
                                        key={amount}
                                        type="button"
                                        className={`quick-amount ${formData.amount === String(amount) ? 'active' : ''}`}
                                        onClick={() => setFormData({ ...formData, amount: String(amount) })}
                                    >
                                        ₹{amount.toLocaleString()}
                                    </button>
                                ))}
                            </div>

                            <div className="form-group">
                                <label>Message (Optional)</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Leave a message of hope..."
                                    rows="3"
                                />
                            </div>

                            <button type="submit" className="btn btn-primary submit-btn" disabled={loading}>
                                {loading ? 'Processing...' : '💝 Donate Now'}
                            </button>

                            {!user && (
                                <p className="login-notice">
                                    Please <a href="/login">login</a> to make a donation
                                </p>
                            )}
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Donate;
