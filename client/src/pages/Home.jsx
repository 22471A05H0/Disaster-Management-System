import SOSButton from '../components/SOSButton';
import EmergencyFeed from '../components/EmergencyFeed';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    return (
        <div className="home">
            <div className="hero">
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <h1 className="hero-title">
                        <span className="hero-highlight">Together</span> We Can
                        <br />
                        Overcome Any Disaster
                    </h1>
                    <p className="hero-subtitle">
                        Join hands with our dedicated team of volunteers and make a difference
                        in the lives of those affected by disasters. Every action counts.
                    </p>
                    <div className="hero-buttons">
                        <Link to="/donate" className="btn btn-primary">
                            💝 Donate Now
                        </Link>
                        <Link to="/volunteer" className="btn btn-secondary">
                            🤝 Become a Volunteer
                        </Link>
                    </div>
                    <div className="hero-stats">
                        <div className="stat-item">
                            <span className="stat-number">10K+</span>
                            <span className="stat-label">Lives Saved</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">500+</span>
                            <span className="stat-label">Volunteers</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">50+</span>
                            <span className="stat-label">Relief Camps</span>
                        </div>
                    </div>
                </div>

                <div className="hero-feed">
                    <EmergencyFeed />
                </div>
            </div>

            <section className="features-section">
                <h2 className="section-title">How We Help</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon">🚑</div>
                        <h3>Emergency Response</h3>
                        <p>Rapid deployment of medical aid and rescue teams to disaster-affected areas within hours.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">🏠</div>
                        <h3>Shelter & Relief</h3>
                        <p>Providing temporary shelters, food, clean water, and essential supplies to displaced families.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">💊</div>
                        <h3>Medical Support</h3>
                        <p>Mobile medical units and healthcare professionals offering free treatment and medicines.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">🔄</div>
                        <h3>Rehabilitation</h3>
                        <p>Long-term support for rebuilding homes, livelihoods, and communities after disasters.</p>
                    </div>
                </div>
            </section>

            <section className="cta-section">
                <div className="cta-content">
                    <h2>Ready to Make a Difference?</h2>
                    <p>Your contribution, no matter how small, can save lives and rebuild hope.</p>
                    <div className="cta-buttons">
                        <Link to="/register" className="btn btn-primary">
                            Join Our Mission
                        </Link>
                        <Link to="/contact" className="btn btn-outline">
                            Contact Us
                        </Link>
                    </div>
                </div>
            </section>

            <SOSButton />
        </div>
    );
};

export default Home;
