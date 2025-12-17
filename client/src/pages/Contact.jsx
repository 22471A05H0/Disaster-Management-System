import { useState, useEffect, useRef } from 'react';
import { emergencyAPI } from '../services/api';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);
    const [sosAlerts, setSosAlerts] = useState([]);
    const mapRef = useRef(null);
    const mapInstanceRef = useRef(null);
    const sosMarkersRef = useRef([]);

    // Fetch SOS alerts
    useEffect(() => {
        fetchSOSAlerts();
        // Refresh SOS alerts every 30 seconds
        const interval = setInterval(fetchSOSAlerts, 30000);
        return () => clearInterval(interval);
    }, []);

    const fetchSOSAlerts = async () => {
        try {
            const response = await emergencyAPI.getActive();
            // Filter only SOS type alerts with location
            const sosWithLocation = response.data.data.filter(
                alert => alert.type === 'sos' && alert.location
            );
            setSosAlerts(sosWithLocation);
        } catch (error) {
            console.error('Error fetching SOS alerts:', error);
        }
    };

    useEffect(() => {
        // Load Leaflet CSS
        if (!document.querySelector('link[href*="leaflet"]')) {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
            document.head.appendChild(link);
        }

        // Load Leaflet JS and initialize map
        if (!window.L) {
            const script = document.createElement('script');
            script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
            script.onload = () => initializeMap();
            document.head.appendChild(script);
        } else {
            initializeMap();
        }

        return () => {
            if (mapInstanceRef.current) {
                mapInstanceRef.current.remove();
                mapInstanceRef.current = null;
            }
        };
    }, []);

    // Update SOS markers when alerts change
    useEffect(() => {
        if (mapInstanceRef.current && window.L) {
            updateSOSMarkers();
        }
    }, [sosAlerts]);

    const updateSOSMarkers = () => {
        const map = mapInstanceRef.current;
        if (!map) return;

        // Remove existing SOS markers
        sosMarkersRef.current.forEach(marker => marker.remove());
        sosMarkersRef.current = [];

        // SOS marker icon with animation
        const sosIcon = window.L.divIcon({
            html: `<div class="sos-map-marker">🆘</div>`,
            className: 'sos-marker-container',
            iconSize: [40, 40],
            iconAnchor: [20, 40]
        });

        // Add markers for each SOS alert
        sosAlerts.forEach(alert => {
            // Try to geocode the location (for demo, we'll use predefined locations)
            const coords = getLocationCoords(alert.location);
            if (coords) {
                const marker = window.L.marker(coords, { icon: sosIcon }).addTo(map);
                marker.bindPopup(`
                    <div style="text-align: center; padding: 10px; min-width: 200px;">
                        <h3 style="margin: 0 0 8px 0; color: #ef4444;">🆘 SOS ALERT</h3>
                        <h4 style="margin: 0 0 5px 0; color: #333;">${alert.title}</h4>
                        <p style="margin: 0 0 8px 0; color: #666; font-size: 0.9rem;">${alert.description}</p>
                        <p style="margin: 0 0 5px 0; color: #333;"><strong>📍 ${alert.location}</strong></p>
                        ${alert.contactNumber ? `<p style="margin: 0; color: #333;"><strong>📞 ${alert.contactNumber}</strong></p>` : ''}
                        <p style="margin: 8px 0 0 0; color: #999; font-size: 0.8rem;">
                            ${new Date(alert.createdAt).toLocaleString('en-IN')}
                        </p>
                    </div>
                `);
                sosMarkersRef.current.push(marker);
            }
        });
    };

    // Simple location to coordinates mapping for demo
    const getLocationCoords = (location) => {
        const locationLower = location.toLowerCase();
        const locationMap = {
            'mumbai': [19.0760, 72.8777],
            'andheri': [19.1136, 72.8697],
            'bandra': [19.0596, 72.8295],
            'worli': [19.0178, 72.8478],
            'dadar': [19.0178, 72.8478],
            'borivali': [19.2307, 72.8567],
            'thane': [19.2183, 72.9781],
            'navi mumbai': [19.0330, 73.0297],
            'colaba': [18.9220, 72.8347],
            'mulund': [19.1726, 72.9560],
            'ghatkopar': [19.0860, 72.9080],
            'kurla': [19.0726, 72.8794],
            'chembur': [19.0522, 72.8994],
            'powai': [19.1176, 72.9060],
            'malad': [19.1874, 72.8484],
            'goregaon': [19.1663, 72.8526],
            'kandivali': [19.2067, 72.8534],
            'dharavi': [19.0431, 72.8550],
            'lower parel': [18.9932, 72.8301],
            'eastern region': [19.0596, 72.9970],
            'central stadium': [19.0760, 72.8777],
            'default': [19.0760, 72.8777]
        };

        // Find matching location
        for (const [key, coords] of Object.entries(locationMap)) {
            if (locationLower.includes(key)) {
                return coords;
            }
        }

        // Return a slightly offset default position for unknown locations
        const randomOffset = () => (Math.random() - 0.5) * 0.05;
        return [19.0760 + randomOffset(), 72.8777 + randomOffset()];
    };

    const initializeMap = () => {
        if (!mapRef.current || mapInstanceRef.current) return;

        // Initialize map centered on Mumbai (DMS HQ location)
        const map = window.L.map(mapRef.current).setView([19.0760, 72.8777], 11);
        mapInstanceRef.current = map;

        // Add OpenStreetMap tiles
        window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);

        // Custom icon for markers
        const customIcon = window.L.divIcon({
            html: '<div style="font-size: 2rem;">🛡️</div>',
            className: 'custom-marker',
            iconSize: [40, 40],
            iconAnchor: [20, 40]
        });

        // Add main office marker
        const mainMarker = window.L.marker([19.0760, 72.8777], { icon: customIcon }).addTo(map);
        mainMarker.bindPopup(`
            <div style="text-align: center; padding: 10px;">
                <h3 style="margin: 0 0 5px 0; color: #f97316;">🛡️ DMS Headquarters</h3>
                <p style="margin: 0; color: #333;">123 Relief Center Road<br/>Mumbai, Maharashtra 400001</p>
                <p style="margin: 10px 0 0 0;"><strong>📞 1800-DMS-HELP</strong></p>
            </div>
        `);

        // Add relief camp markers
        const reliefCamps = [
            { lat: 19.1136, lng: 72.8697, name: 'North Mumbai Relief Camp', address: 'Borivali Sports Complex' },
            { lat: 19.0178, lng: 72.8478, name: 'South Mumbai Relief Camp', address: 'Worli Stadium' },
            { lat: 19.0596, lng: 72.9970, name: 'East Mumbai Relief Camp', address: 'Mulund Ground' },
            { lat: 18.9220, lng: 72.8347, name: 'Naval Dockyard Support', address: 'Colaba' }
        ];

        const campIcon = window.L.divIcon({
            html: '<div style="font-size: 1.5rem;">🏕️</div>',
            className: 'custom-marker',
            iconSize: [30, 30],
            iconAnchor: [15, 30]
        });

        reliefCamps.forEach(camp => {
            const marker = window.L.marker([camp.lat, camp.lng], { icon: campIcon }).addTo(map);
            marker.bindPopup(`
                <div style="text-align: center; padding: 8px;">
                    <h4 style="margin: 0 0 5px 0; color: #10b981;">🏕️ ${camp.name}</h4>
                    <p style="margin: 0; color: #333; font-size: 0.9rem;">${camp.address}</p>
                </div>
            `);
        });

        // Update SOS markers if we already have alerts
        if (sosAlerts.length > 0) {
            updateSOSMarkers();
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div className="contact-page">
            <div className="contact-hero">
                <h1>Contact Us</h1>
                <p>We're here to help. Reach out anytime.</p>
            </div>

            <div className="contact-container">
                <div className="contact-info">
                    <h2>Get in Touch</h2>

                    <div className="contact-cards">
                        <div className="contact-card">
                            <span className="contact-icon">📍</span>
                            <h3>Address</h3>
                            <p>123 Relief Center Road<br />Mumbai, Maharashtra 400001</p>
                        </div>

                        <div className="contact-card">
                            <span className="contact-icon">📞</span>
                            <h3>Emergency Helpline</h3>
                            <p className="highlight-text">1800-DMS-HELP</p>
                            <p>(1800-367-4357)</p>
                        </div>

                        <div className="contact-card">
                            <span className="contact-icon">✉️</span>
                            <h3>Email</h3>
                            <p>help@dms.org</p>
                            <p>volunteer@dms.org</p>
                        </div>

                        <div className="contact-card">
                            <span className="contact-icon">⏰</span>
                            <h3>Working Hours</h3>
                            <p>24/7 Emergency Response</p>
                            <p>Office: Mon-Sat, 9AM-6PM</p>
                        </div>
                    </div>

                    <div className="social-links">
                        <h3>Follow Us</h3>
                        <div className="social-icons">
                            <a href="#" className="social-icon">📘 Facebook</a>
                            <a href="#" className="social-icon">🐦 Twitter</a>
                            <a href="#" className="social-icon">📸 Instagram</a>
                        </div>
                    </div>
                </div>

                <div className="contact-form-container">
                    {submitted ? (
                        <div className="success-message">
                            <span className="success-icon">✅</span>
                            <h2>Message Sent!</h2>
                            <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                            <button onClick={() => setSubmitted(false)} className="btn btn-primary">
                                Send Another Message
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="contact-form">
                            <h2>Send a Message</h2>

                            <div className="form-group">
                                <label>Your Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                    required
                                />
                            </div>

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
                                <label>Subject</label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="What is this about?"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Message</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Your message..."
                                    rows="5"
                                    required
                                />
                            </div>

                            <button type="submit" className="btn btn-primary submit-btn">
                                📤 Send Message
                            </button>
                        </form>
                    )}
                </div>
            </div>

            <div className="map-section">
                <h2>📍 Find Our Locations & Active SOS Alerts</h2>
                <p className="map-subtitle">
                    Navigate to our headquarters, relief camps, and view real-time SOS alerts across Mumbai
                </p>
                {sosAlerts.length > 0 && (
                    <div className="sos-alert-banner">
                        🚨 {sosAlerts.length} Active SOS Alert{sosAlerts.length > 1 ? 's' : ''} on Map
                    </div>
                )}
                <div className="map-container">
                    <div ref={mapRef} className="interactive-map"></div>
                </div>
                <div className="map-legend">
                    <div className="legend-item">
                        <span>🛡️</span> DMS Headquarters
                    </div>
                    <div className="legend-item">
                        <span>🏕️</span> Relief Camps
                    </div>
                    <div className="legend-item sos-legend">
                        <span>🆘</span> SOS Alerts
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
