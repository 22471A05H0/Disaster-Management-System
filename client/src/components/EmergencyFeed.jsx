import { useState, useEffect } from 'react';
import { emergencyAPI } from '../services/api';
import './EmergencyFeed.css';

const EmergencyFeed = () => {
    const [emergencies, setEmergencies] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchEmergencies();
        // Auto-refresh every 30 seconds
        const interval = setInterval(fetchEmergencies, 30000);
        return () => clearInterval(interval);
    }, []);

    const fetchEmergencies = async () => {
        try {
            const response = await emergencyAPI.getActive();
            setEmergencies(response.data.data);
        } catch (error) {
            console.error('Error fetching emergencies:', error);
        }
        setLoading(false);
    };

    const getSeverityClass = (severity) => {
        switch (severity) {
            case 'critical': return 'severity-critical';
            case 'high': return 'severity-high';
            case 'medium': return 'severity-medium';
            default: return 'severity-low';
        }
    };

    const getTypeIcon = (type) => {
        switch (type) {
            case 'sos': return '🆘';
            case 'warning': return '⚠️';
            case 'alert': return '🔔';
            default: return '📰';
        }
    };

    const formatTime = (date) => {
        const diff = Date.now() - new Date(date).getTime();
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (days > 0) return `${days}d ago`;
        if (hours > 0) return `${hours}h ago`;
        if (minutes > 0) return `${minutes}m ago`;
        return 'Just now';
    };

    if (loading) {
        return (
            <div className="emergency-feed">
                <div className="feed-header">
                    <h3>📢 Emergency News Feed</h3>
                </div>
                <div className="feed-loading">Loading alerts...</div>
            </div>
        );
    }

    return (
        <div className="emergency-feed">
            <div className="feed-header">
                <h3>📢 Emergency News Feed</h3>
                <span className="feed-live">● LIVE</span>
            </div>

            {emergencies.length === 0 ? (
                <div className="feed-empty">
                    <p>No active emergencies at this time.</p>
                    <span>Stay safe! 🙏</span>
                </div>
            ) : (
                <div className="feed-list">
                    {emergencies.map((emergency) => (
                        <div key={emergency._id} className={`feed-item ${getSeverityClass(emergency.severity)}`}>
                            <div className="feed-icon">{getTypeIcon(emergency.type)}</div>
                            <div className="feed-content">
                                <div className="feed-title">
                                    <h4>{emergency.title}</h4>
                                    <span className="feed-time">{formatTime(emergency.createdAt)}</span>
                                </div>
                                <p className="feed-description">{emergency.description}</p>
                                {emergency.location && (
                                    <span className="feed-location">📍 {emergency.location}</span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default EmergencyFeed;
