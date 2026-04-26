import React from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList, Activity, MessageCircle, HeartPulse, History, Settings } from 'lucide-react';
import { useAppHelper } from '../context/MindEaseContext';

const Home = () => {
    const { history, userProfile } = useAppHelper();
    
    // Calculate simple greeting based on time of day
    const hour = new Date().getHours();
    let timeGreeting = 'Good evening';
    if (hour < 12) timeGreeting = 'Good morning';
    else if (hour < 18) timeGreeting = 'Good afternoon';

    const greeting = `${timeGreeting}!`;

    const latestReport = history.find(r => 
        (r.userName || '').toLowerCase() === (userProfile.name || '').toLowerCase()
    );

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="card" style={{ 
                background: 'var(--color-primary)', 
                color: 'white', 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                padding: '1.5rem'
            }}>
                <div>
                    <h2 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '1.6rem' }}>{greeting}</h2>
                    <p style={{ color: 'white', marginBottom: 0, opacity: 0.9, fontSize: '0.95rem' }}>
                        Welcome to MindEase. Take a moment for yourself today.
                    </p>
                </div>
                <div style={{ 
                    background: 'rgba(255,255,255,0.3)', 
                    padding: '0.6rem 1rem', 
                    borderRadius: 'var(--radius-md)', 
                    textAlign: 'center',
                    minWidth: '60px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}>
                    <div style={{ fontSize: '1.4rem', marginBottom: '0.1rem' }}>🔥</div>
                    <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{userProfile.streak || 1}</div>
                    <div style={{ fontSize: '0.75rem', fontWeight: '500' }}>Day</div>
                </div>
            </div>

            {latestReport && (() => {
                let colorClass = '';
                let bgColor = '';
                if (latestReport.category === 'Low Stress') {
                    colorClass = 'var(--color-success-dark)';
                    bgColor = '#e8f5e9';
                } else if (latestReport.category === 'Moderate Stress') {
                    colorClass = '#f0ad4e';
                    bgColor = '#fff3e0';
                } else if (latestReport.category === 'High Stress') {
                    colorClass = '#d9534f';
                    bgColor = '#ffebee';
                } else {
                    colorClass = '#c62828';
                    bgColor = '#ffcdd2';
                }

                return (
                    <div className="card animate-fade-in" style={{ 
                        background: bgColor,
                        border: `2px solid ${colorClass}`,
                        borderRadius: 'var(--radius-xl)',
                        padding: '1.25rem',
                        boxShadow: `0 8px 16px ${colorClass}15`,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h3 style={{ margin: 0, fontSize: '1rem', color: colorClass, fontWeight: '700' }}>Latest Assessment</h3>
                                <h1 style={{ margin: '0.2rem 0', fontSize: '1.8rem', color: colorClass, fontWeight: '900' }}>{latestReport.category}</h1>
                                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--color-text-light)' }}>
                                    Score: <strong>{latestReport.score}/100</strong> • {new Date(latestReport.date).toLocaleDateString()}
                                </p>
                            </div>
                            <Link to="/history" style={{ 
                                padding: '0.6rem 1rem', 
                                background: 'white', 
                                color: colorClass, 
                                borderRadius: '12px', 
                                textDecoration: 'none', 
                                fontWeight: 'bold',
                                fontSize: '0.85rem',
                                border: `1px solid ${colorClass}40`,
                                boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                            }}>
                                View Details History
                            </Link>
                        </div>
                    </div>
                );
            })()}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                <Link to="/test" style={{ textDecoration: 'none' }}>
                    <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '0.75rem', cursor: 'pointer', padding: '1.5rem' }}>
                        <div style={{ padding: '0.8rem', background: 'var(--color-primary-light)', borderRadius: '12px', color: 'var(--color-primary-dark)' }}>
                            <ClipboardList size={32} />
                        </div>
                        <h3 style={{ fontSize: '1rem', color: 'var(--color-text)', margin: 0 }}>Stress Test</h3>
                        <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--color-text-light)' }}>Assess your levels</p>
                    </div>
                </Link>

                <Link to="/relax" style={{ textDecoration: 'none' }}>
                    <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '0.75rem', cursor: 'pointer', padding: '1.5rem' }}>
                        <div style={{ padding: '0.8rem', background: 'var(--color-success-light)', borderRadius: '12px', color: 'var(--color-success-dark)' }}>
                            <Activity size={32} />
                        </div>
                        <h3 style={{ fontSize: '1rem', color: 'var(--color-text)', margin: 0 }}>Relax</h3>
                        <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--color-text-light)' }}>Activities & Music</p>
                    </div>
                </Link>

                <Link to="/chat" style={{ textDecoration: 'none' }}>
                    <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '0.75rem', cursor: 'pointer', padding: '1.5rem' }}>
                        <div style={{ padding: '0.8rem', background: 'var(--color-accent-light)', borderRadius: '12px', color: 'var(--color-accent-dark)' }}>
                            <MessageCircle size={32} />
                        </div>
                        <h3 style={{ fontSize: '1rem', color: 'var(--color-text)', margin: 0 }}>AI Chat</h3>
                        <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--color-text-light)' }}>Get support now</p>
                    </div>
                </Link>

                <Link to="/help" style={{ textDecoration: 'none' }}>
                    <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '0.75rem', cursor: 'pointer', padding: '1.5rem' }}>
                        <div style={{ padding: '0.8rem', background: '#ffebee', borderRadius: '12px', color: '#d32f2f' }}>
                            <HeartPulse size={32} />
                        </div>
                        <h3 style={{ fontSize: '1rem', color: 'var(--color-text)', margin: 0 }}>Find Help</h3>
                        <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--color-text-light)' }}>Professionals</p>
                    </div>
                </Link>
            </div>

            <Link to="/history" style={{ textDecoration: 'none' }}>
                <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', cursor: 'pointer', padding: '1.25rem' }}>
                    <div style={{ padding: '0.6rem', background: '#f8f9fa', borderRadius: '8px', color: '#adb5bd' }}>
                        <History size={24} />
                    </div>
                    <div>
                        <h3 style={{ fontSize: '1rem', color: 'var(--color-text)', marginBottom: '0.1rem' }}>Report History</h3>
                        <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--color-text-light)' }}>View your past 10 stress assessments</p>
                    </div>
                </div>
            </Link>
        </div>
    );
};

export default Home;
