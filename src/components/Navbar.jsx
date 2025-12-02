import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={{
      padding: '20px 0',
      marginBottom: '40px'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Link to="/" style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '10px',
          fontSize: '1.5rem',
          fontWeight: 'bold',
          color: 'white'
        }}>
          <div style={{
            background: 'var(--accent-gradient)',
            padding: '8px',
            borderRadius: '12px',
            display: 'flex'
          }}>
            <Activity size={24} color="white" />
          </div>
          <span>BMI Pro</span>
        </Link>

        <div style={{ display: 'flex', gap: '30px' }}>
          <NavLink to="/" active={isActive('/')}>Calculator</NavLink>
          <NavLink to="/about" active={isActive('/about')}>About Us</NavLink>
        </div>
      </div>
    </nav>
  );
};

const NavLink = ({ to, children, active }) => (
  <Link to={to} style={{
    color: active ? 'white' : 'var(--text-secondary)',
    fontWeight: active ? '600' : '400',
    transition: 'color 0.2s',
    position: 'relative'
  }}>
    {children}
    {active && (
      <div style={{
        position: 'absolute',
        bottom: '-5px',
        left: '0',
        width: '100%',
        height: '2px',
        background: 'var(--accent-gradient)',
        borderRadius: '2px'
      }} />
    )}
  </Link>
);

export default Navbar;
