import React, { useState } from 'react';
import { Calculator, RefreshCcw, Info } from 'lucide-react';

const Home = () => {
    const [gender, setGender] = useState('male');
    const [height, setHeight] = useState('');
    const [weight, setWeight] = useState('');
    const [age, setAge] = useState('');
    const [bmi, setBmi] = useState(null);
    const [status, setStatus] = useState('');

    const calculateBMI = (e) => {
        e.preventDefault();
        if (height && weight) {
            const heightInMeters = height / 100;
            const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);
            setBmi(bmiValue);

            let bmiStatus = '';
            if (bmiValue < 18.5) bmiStatus = 'Underweight';
            else if (bmiValue >= 18.5 && bmiValue < 24.9) bmiStatus = 'Normal Weight';
            else if (bmiValue >= 25 && bmiValue < 29.9) bmiStatus = 'Overweight';
            else bmiStatus = 'Obese';

            setStatus(bmiStatus);
        }
    };

    const reset = () => {
        setHeight('');
        setWeight('');
        setAge('');
        setBmi(null);
        setStatus('');
    };

    const getStatusColor = () => {
        if (status === 'Underweight') return '#3b82f6'; // Blue
        if (status === 'Normal Weight') return '#22c55e'; // Green
        if (status === 'Overweight') return '#eab308'; // Yellow
        if (status === 'Obese') return '#ef4444'; // Red
        return 'var(--text-primary)';
    };

    return (
        <div className="animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h1 className="page-title">BMI Calculator</h1>
                <p style={{ color: 'var(--text-secondary)' }}>
                    Check your Body Mass Index to better understand your health.
                </p>
            </div>

            <div className="glass-card" style={{ padding: '30px' }}>
                <form onSubmit={calculateBMI}>
                    {/* Gender Selection */}
                    <div className="input-group">
                        <label className="input-label">Gender</label>
                        <div style={{ display: 'flex', gap: '15px' }}>
                            <GenderButton
                                label="Male"
                                active={gender === 'male'}
                                onClick={() => setGender('male')}
                            />
                            <GenderButton
                                label="Female"
                                active={gender === 'female'}
                                onClick={() => setGender('female')}
                            />
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <div className="input-group">
                            <label className="input-label">Age</label>
                            <input
                                type="number"
                                className="input-field"
                                placeholder="25"
                                value={age}
                                onChange={(e) => setAge(e.target.value)}
                                required
                            />
                        </div>
                        <div className="input-group">
                            <label className="input-label">Height (cm)</label>
                            <input
                                type="number"
                                className="input-field"
                                placeholder="175"
                                value={height}
                                onChange={(e) => setHeight(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <label className="input-label">Weight (kg)</label>
                        <input
                            type="number"
                            className="input-field"
                            placeholder="70"
                            value={weight}
                            onChange={(e) => setWeight(e.target.value)}
                            required
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '15px', marginTop: '30px' }}>
                        <button type="submit" className="btn-primary" style={{ flex: 1 }}>
                            <Calculator size={20} />
                            Calculate BMI
                        </button>
                        <button
                            type="button"
                            onClick={reset}
                            style={{
                                background: 'rgba(255,255,255,0.1)',
                                color: 'white',
                                padding: '12px',
                                borderRadius: '12px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        >
                            <RefreshCcw size={20} />
                        </button>
                    </div>
                </form>
            </div>

            {bmi && (
                <div className="glass-card animate-fade-in" style={{
                    marginTop: '30px',
                    padding: '30px',
                    textAlign: 'center',
                    border: `1px solid ${getStatusColor()}`,
                    background: `linear-gradient(180deg, rgba(30, 41, 59, 0.7) 0%, ${getStatusColor()}15 100%)`
                }}>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '10px' }}>Your BMI Result</p>
                    <div style={{
                        fontSize: '4rem',
                        fontWeight: '800',
                        color: getStatusColor(),
                        lineHeight: 1
                    }}>
                        {bmi}
                    </div>
                    <div style={{
                        fontSize: '1.5rem',
                        fontWeight: '600',
                        marginTop: '10px',
                        color: 'white'
                    }}>
                        {status}
                    </div>
                    <p style={{ marginTop: '15px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        Normal BMI range: 18.5kg/m2 - 25kg/m2
                    </p>
                </div>
            )}
        </div>
    );
};

const GenderButton = ({ label, active, onClick }) => (
    <button
        type="button"
        onClick={onClick}
        style={{
            flex: 1,
            padding: '15px',
            borderRadius: '12px',
            background: active ? 'var(--accent-gradient)' : 'rgba(15, 23, 42, 0.6)',
            border: active ? 'none' : '1px solid rgba(255, 255, 255, 0.1)',
            color: 'white',
            fontWeight: '600',
            transition: 'all 0.2s'
        }}
    >
        {label}
    </button>
);

export default Home;
