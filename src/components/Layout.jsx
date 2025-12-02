import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <main className="container" style={{ flex: 1, paddingBottom: '40px' }}>
                {children}
            </main>
            <footer style={{
                textAlign: 'center',
                padding: '20px',
                color: 'var(--text-secondary)',
                fontSize: '0.9rem',
                borderTop: '1px solid rgba(255,255,255,0.05)'
            }}>
                <p>© {new Date().getFullYear()} BMI Pro. Health is Wealth.</p>
            </footer>
        </div>
    );
};

export default Layout;
