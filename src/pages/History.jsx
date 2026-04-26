import MoodDashboard from './MoodDashboard';
import React from 'react';
import { useAppHelper } from '../context/MindEaseContext';
import { Trash2 } from 'lucide-react';

const HistoryPage = () => {
    const { history, userProfile, deleteStressReport } = useAppHelper();

    if (history.length === 0) {
        return (
            <div className="animate-fade-in card" style={{ textAlign: 'center', marginTop: '2rem' }}>
                <h2 style={{ color: 'var(--color-primary-dark)' }}>
                    {userProfile.name ? `${userProfile.name}'s History` : 'No History Yet'}
                </h2>
                <p>
                    {userProfile.name ? `Hey ${userProfile.name}, you haven't taken any tests yet.` : 'Take your first Stress Test to see your past reports here.'}
                </p>
            </div>
        );
    }

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                <h2 style={{ color: 'var(--color-primary-dark)' }}>
                    {userProfile.name ? `${userProfile.name}'s Journey` : 'Your Journey'}
                </h2>
                <p style={{ color: 'var(--color-text-light)', fontSize: '0.95rem' }}>
                    Tracking {userProfile.name ? `${userProfile.name}'s` : 'your'} mental wellness over time.
                </p>
            </div>
<MoodDashboard />
            {history && [...history].reverse().slice(0, 10).map((report) => {
                let colorClass = '';
                let bgColor = '';
                if (report.category === 'Low Stress') {
                    colorClass = 'var(--color-success-dark)';
                    bgColor = '#e8f5e9';
                } else if (report.category === 'Moderate Stress') {
                    colorClass = '#f0ad4e';
                    bgColor = '#fff3e0';
                } else if (report.category === 'High Stress') {
                    colorClass = '#d9534f';
                    bgColor = '#ffebee';
                } else {
                    colorClass = '#c62828';
                    bgColor = '#ffcdd2';
                }

                const reportName = report.userName || 'Anonymous';

                return (
                    <div key={report.id} className="card animate-fade-in" style={{ 
                        background: bgColor,
                        border: `2px solid ${colorClass}`,
                        borderRadius: 'var(--radius-xl)',
                        padding: '1.25rem',
                        boxShadow: `0 8px 16px ${colorClass}15`,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.75rem',
                        position: 'relative'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                                    <div style={{ 
                                        width: '24px', 
                                        height: '24px', 
                                        borderRadius: '50%', 
                                        background: colorClass, 
                                        color: 'white', 
                                        display: 'flex', 
                                        alignItems: 'center', 
                                        justifyContent: 'center',
                                        fontSize: '0.75rem',
                                        fontWeight: 'bold'
                                    }}>
                                        {reportName[0].toUpperCase()}
                                    </div>
                                    <span style={{ fontWeight: '700', fontSize: '0.85rem', color: colorClass }}>{reportName.toUpperCase()}</span>
                                    {report.ageGroup && (
                                        <span style={{ fontSize: '0.7rem', opacity: 0.7, color: 'var(--color-text)' }}>• {report.ageGroup}</span>
                                    )}
                                </div>
                                <h3 style={{ margin: 0, fontSize: '1.25rem', color: colorClass, fontWeight: '800' }}>{report.category}</h3>
                                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-light)', marginTop: '0.2rem' }}>
                                    {new Date(report.date).toLocaleDateString()} at {new Date(report.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                </div>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
                                <div style={{ 
                                    background: 'white', 
                                    borderRadius: '12px', 
                                    padding: '0.5rem 0.8rem', 
                                    textAlign: 'center',
                                    border: `1px solid ${colorClass}40`,
                                    minWidth: '70px'
                                }}>
                                    <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', fontWeight: 'bold', color: 'var(--color-text-light)' }}>Score</div>
                                    <div style={{ fontSize: '1.2rem', fontWeight: '900', color: colorClass }}>{report.score}/100</div>
                                </div>
                                <button 
                                    onClick={() => deleteStressReport(report.id)}
                                    style={{ 
                                        background: 'transparent', 
                                        border: 'none', 
                                        color: '#d9534f', 
                                        cursor: 'pointer',
                                        padding: '4px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        opacity: 0.7,
                                        transition: 'opacity 0.2s'
                                    }}
                                    onMouseOver={(e) => e.currentTarget.style.opacity = '1'}
                                    onMouseOut={(e) => e.currentTarget.style.opacity = '0.7'}
                                    title="Delete this user card"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                );
            })}

            <div style={{ textAlign: 'center', marginTop: '1rem', color: 'var(--color-text-light)', fontSize: '0.85rem' }}>
                <p>Showing maximum of 10 recent reports stored locally on your device.</p>
            </div>
        </div>
    );
};

export default HistoryPage;
