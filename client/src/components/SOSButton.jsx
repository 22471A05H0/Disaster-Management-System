import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { emergencyAPI } from '../services/api';
import './SOSButton.css';

const SOSButton = () => {
    const { user } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [formData, setFormData] = useState({
        location: '',
        contactNumber: '',
        description: ''
    });

    const handleSOS = async () => {
        if (!user) {
            setMessage('Please login to send SOS alert');
            setTimeout(() => setMessage(''), 3000);
            return;
        }
        setIsOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await emergencyAPI.sendSOS(formData);
            setMessage('SOS Alert Sent! Help is on the way!');
            setIsOpen(false);
            setFormData({ location: '', contactNumber: '', description: '' });
        } catch (error) {
            setMessage(error.response?.data?.message || 'Failed to send SOS');
        }
        setLoading(false);
        setTimeout(() => setMessage(''), 5000);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <>
            <button className="sos-button" onClick={handleSOS}>
                <span className="sos-pulse"></span>
                <span className="sos-text">SOS</span>
            </button>

            {message && (
                <div className={`sos-message ${message.includes('Sent') ? 'success' : 'error'}`}>
                    {message}
                </div>
            )}

            {isOpen && (
                <div className="sos-modal-overlay" onClick={() => setIsOpen(false)}>
                    <div className="sos-modal" onClick={(e) => e.stopPropagation()}>
                        <button className="sos-close" onClick={() => setIsOpen(false)}>×</button>
                        <h2>🚨 Emergency SOS Alert</h2>
                        <p>Send an immediate distress signal to emergency responders</p>

                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Your Location</label>
                                <input
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder="Enter your current location"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Contact Number</label>
                                <input
                                    type="tel"
                                    name="contactNumber"
                                    value={formData.contactNumber}
                                    onChange={handleChange}
                                    placeholder="Your phone number"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Emergency Details (Optional)</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="Describe your emergency situation..."
                                    rows="3"
                                />
                            </div>

                            <button type="submit" className="sos-submit" disabled={loading}>
                                {loading ? 'Sending...' : '🚨 SEND SOS ALERT'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default SOSButton;
