import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { RefreshCw, Activity, PhoneCall } from 'lucide-react';
import { useAppHelper } from '../context/MindEaseContext';

const StressResult = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // In case the user navigates directly without taking the test
    if (!location.state) {
        return (
            <div className="animate-fade-in card" style={{ textAlign: 'center', marginTop: '2rem' }}>
                <h2 style={{ color: 'var(--color-primary-dark)' }}>No Result Found</h2>
                <p>Please take the stress test first to see your results.</p>
                <button className="btn btn-primary" onClick={() => navigate('/test')}>Take Test</button>
            </div>
        );
    }

    const { score, category, userName } = location.state;

    // Determine colors and content based on category
    let colorClass, bgColor, suggestionHead, suggestions;

    if (category === 'Low Stress') {
        colorClass = '#2e7d32';
        bgColor = '#e8f5e9';
        suggestionHead = "You are doing great! Keep up the good habits.";
        suggestions = [
            "Maintain your current balanced routine.",
            "Take short walks to keep your energy up.",
            "Continue getting good quality sleep."
        ];
    } else if (category === 'Moderate Stress') {
    colorClass = '#f9a825';
    bgColor = '#fffde7';
        suggestionHead = "You are experiencing some stress. It's time to take a breather.";
        suggestions = [
            "Try to identify what is causing your stress.",
            "Practice deep breathing exercises for a few minutes.",
            "Make sure you take breaks away from your screen.",
            "Talk to a friend or family member."
        ];
    } else if (category === 'High Stress') {
    colorClass = '#c62828';
    bgColor = '#ffebee';
        suggestionHead = "Your stress levels are high. Please prioritize self-care.";
        suggestions = [
            "Try our guided breathing exercises in the Relax tab.",
            "Consider reducing your workload if possible.",
            "Talk to someone you trust about how you feel.",
            "Ensure you are eating well and resting."
        ];
    }

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h2 style={{ textAlign: 'center', color: 'var(--color-primary-dark)' }}>Assessment Result</h2>

            <div className="card" style={{
                textAlign: 'center',
                background: bgColor,
                border: `2px solid ${colorClass}`,
                padding: '2rem 1rem',
                borderRadius: 'var(--radius-xl)',
                boxShadow: `0 8px 16px ${colorClass}20`
            }}>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--color-text-light)', marginBottom: '0.5rem' }}>{userName || 'Your'} Assessment Score: {score}/100</h3>
                <h1 style={{ color: colorClass, fontSize: '2.5rem', margin: '0 0 1rem 0' }}>{category}</h1>
                <p style={{ fontWeight: '500', color: 'var(--color-text)', marginBottom: 0 }}>{suggestionHead}</p>
            </div>

            <div className="card">
                <h3 style={{ marginBottom: '1rem', color: 'var(--color-primary-dark)' }}>Personalized Suggestions</h3>
                <ul style={{ paddingLeft: '1.5rem', color: 'var(--color-text)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {suggestions.map((sug, i) => (
                        <li key={i}>{sug}</li>
                    ))}
                </ul>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <button className="btn btn-primary" onClick={() => navigate('/relax')}>
                    <Activity size={20} /> Try Relaxation Activities
                </button>

                {category === 'High Stress' ? (
                    <button className="btn btn-outline" style={{ borderColor: '#d32f2f', color: '#d32f2f' }} onClick={() => navigate('/help')}>
                        <PhoneCall size={20} /> Find Professional Help
                    </button>
                ) : null}

                <button className="btn btn-outline" onClick={() => navigate('/')}>
                    <RefreshCw size={20} /> Return Home
                </button>
            </div>
        </div>
    );
};

export default StressResult;
