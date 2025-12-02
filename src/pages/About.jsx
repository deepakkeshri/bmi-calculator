import React from 'react';

const About = () => {
    return (
        <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h1 className="page-title">About Us</h1>

            <div className="glass-card" style={{ padding: '40px' }}>
                <h2 style={{ fontSize: '1.8rem', marginBottom: '20px', color: 'white' }}>
                    Empowering Your Health Journey
                </h2>

                <p style={{ marginBottom: '20px', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                    BMI Pro is designed to give you a quick, accurate, and beautiful way to check your Body Mass Index.
                    We believe that understanding your health metrics shouldn't be complicated or boring.
                </p>

                <p style={{ marginBottom: '30px', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                    Our mission is to provide simple, accessible tools for everyone to monitor their health status
                    and make informed decisions about their lifestyle.
                </p>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '20px',
                    marginTop: '40px'
                }}>
                    <FeatureCard
                        title="Fast"
                        desc="Instant results with zero lag."
                    />
                    <FeatureCard
                        title="Private"
                        desc="Your data never leaves your device."
                    />
                    <FeatureCard
                        title="Responsive"
                        desc="Works perfectly on mobile and desktop."
                    />
                </div>
            </div>
        </div>
    );
};

const FeatureCard = ({ title, desc }) => (
    <div style={{
        background: 'rgba(255,255,255,0.03)',
        padding: '20px',
        borderRadius: '12px',
        border: '1px solid rgba(255,255,255,0.05)'
    }}>
        <h3 style={{ color: 'var(--accent-color)', marginBottom: '10px' }}>{title}</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{desc}</p>
    </div>
);

export default About;
