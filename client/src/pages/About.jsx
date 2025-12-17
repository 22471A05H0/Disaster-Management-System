import './About.css';

const About = () => {
    return (
        <div className="about-page">
            <div className="about-hero">
                <h1>About Us</h1>
                <p>Dedicated to saving lives and rebuilding communities since 2010</p>
            </div>

            <section className="about-section">
                <div className="about-content">
                    <div className="about-text">
                        <h2>Our Mission</h2>
                        <p>
                            The Disaster Management System (DMS) is committed to providing rapid response,
                            relief, and rehabilitation services to communities affected by natural and
                            man-made disasters. We believe that every life is precious and that together,
                            we can overcome any challenge.
                        </p>
                        <p>
                            Our team of dedicated professionals and volunteers work tirelessly to ensure
                            that help reaches those in need as quickly as possible. From emergency response
                            to long-term rehabilitation, we stand with affected communities every step of the way.
                        </p>
                    </div>
                    <div className="about-image">
                        <img
                            src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600"
                            alt="Volunteers helping"
                        />
                    </div>
                </div>
            </section>

            <section className="values-section">
                <h2>Our Core Values</h2>
                <div className="values-grid">
                    <div className="value-card">
                        <span className="value-icon">❤️</span>
                        <h3>Compassion</h3>
                        <p>We approach every situation with empathy and understanding.</p>
                    </div>
                    <div className="value-card">
                        <span className="value-icon">⚡</span>
                        <h3>Swift Action</h3>
                        <p>Time is critical. We respond quickly to save more lives.</p>
                    </div>
                    <div className="value-card">
                        <span className="value-icon">🤝</span>
                        <h3>Collaboration</h3>
                        <p>Working together with communities, governments, and NGOs.</p>
                    </div>
                    <div className="value-card">
                        <span className="value-icon">🔒</span>
                        <h3>Integrity</h3>
                        <p>Transparent operations and accountable use of resources.</p>
                    </div>
                </div>
            </section>

            <section className="team-section">
                <h2>Our Leadership Team</h2>
                <div className="team-grid">
                    <div className="team-card">
                        <div className="team-avatar">👨‍💼</div>
                        <h3>Rajesh Kumar</h3>
                        <p className="team-role">Director</p>
                        <p className="team-bio">20+ years in disaster management and humanitarian work.</p>
                    </div>
                    <div className="team-card">
                        <div className="team-avatar">👩‍⚕️</div>
                        <h3>Dr. Priya Sharma</h3>
                        <p className="team-role">Medical Director</p>
                        <p className="team-bio">Leading our medical response teams across the nation.</p>
                    </div>
                    <div className="team-card">
                        <div className="team-avatar">👨‍🔧</div>
                        <h3>Amit Patel</h3>
                        <p className="team-role">Operations Head</p>
                        <p className="team-bio">Coordinating relief operations and volunteer deployment.</p>
                    </div>
                </div>
            </section>

            <section className="history-section">
                <h2>Our Journey</h2>
                <div className="timeline">
                    <div className="timeline-item">
                        <div className="timeline-year">2010</div>
                        <div className="timeline-content">
                            <h3>Foundation</h3>
                            <p>Started with 10 volunteers and a vision to help disaster victims.</p>
                        </div>
                    </div>
                    <div className="timeline-item">
                        <div className="timeline-year">2015</div>
                        <div className="timeline-content">
                            <h3>Major Expansion</h3>
                            <p>Expanded to 10 states with over 200 active volunteers.</p>
                        </div>
                    </div>
                    <div className="timeline-item">
                        <div className="timeline-year">2020</div>
                        <div className="timeline-content">
                            <h3>Digital Transformation</h3>
                            <p>Launched online platform for faster coordination and response.</p>
                        </div>
                    </div>
                    <div className="timeline-item">
                        <div className="timeline-year">2024</div>
                        <div className="timeline-content">
                            <h3>Nationwide Presence</h3>
                            <p>Operating in all states with 500+ dedicated volunteers.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
