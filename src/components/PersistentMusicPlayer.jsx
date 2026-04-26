import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { X, ChevronDown, ChevronUp, Music, Play, Pause, Square } from 'lucide-react';
import { useAppHelper } from '../context/MindEaseContext';

const PersistentMusicPlayer = () => {
    const { musicState, setMusicState } = useAppHelper();
    const [isMinimized, setIsMinimized] = useState(false);
    const location = useLocation();

    // Hide while giving survey (Stress Test)
    if (location.pathname.startsWith('/test')) return null;

    if (!musicState.isPlaying || !musicState.currentTrack) return null;

    const handleClose = () => {
        setMusicState({ isPlaying: false, currentTrack: null });
    };

    return (
        <div 
            className={`persistent-player ${isMinimized ? 'minimized' : ''} animate-slide-up`}
            style={{
                position: 'fixed',
                bottom: '90px',
                right: '15px',
                zIndex: 2000,
                width: isMinimized ? '64px' : '260px',
                height: isMinimized ? '64px' : '180px',
                backgroundColor: 'var(--color-surface)',
                borderRadius: isMinimized ? '50%' : '16px',
                boxShadow: '0 12px 40px rgba(0,0,0,0.18)',
                overflow: 'hidden',
                transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                display: 'flex',
                flexDirection: 'column',
                border: '4px solid white'
            }}
        >
            {/* Header / Controls */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '8px 12px',
                background: 'var(--color-primary)',
                color: 'white',
                cursor: 'pointer'
            }} onClick={() => isMinimized && setIsMinimized(false)}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflow: 'hidden' }}>
                    <Music size={16} />
                    {!isMinimized && (
                        <span style={{ 
                            fontSize: '0.8rem', 
                            fontWeight: '600', 
                            whiteSpace: 'nowrap', 
                            overflow: 'hidden', 
                            textOverflow: 'ellipsis' 
                        }}>
                            {musicState.currentTrack.name}
                        </span>
                    )}
                </div>
                <div style={{ display: 'flex', gap: '4px' }}>
                    <button 
                        onClick={(e) => { e.stopPropagation(); setIsMinimized(!isMinimized); }}
                        style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: '4px' }}
                    >
                        {isMinimized ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>
                    <button 
                        onClick={(e) => { e.stopPropagation(); handleClose(); }}
                        style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: '4px' }}
                    >
                        <X size={18} />
                    </button>
                </div>
            </div>

            {/* Content (Iframe) */}
            {!isMinimized && (
                <div style={{ flex: 1, position: 'relative', background: '#000' }}>
                    <iframe
                        src={`${musicState.currentTrack.video}?autoplay=1&mute=0`}
                        title="Background Music"
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            border: 'none'
                        }}
                        allow="autoplay; encrypted-media"
                        allowFullScreen
                    ></iframe>
                </div>
            )}

            {/* Minimized Icon */}
            {isMinimized && (
                <div style={{ 
                    flex: 1, 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    background: 'var(--color-primary-light)',
                    color: 'var(--color-primary-dark)'
                }}>
                    <div className="pulse-animation">
                         <Play size={24} fill="currentColor" />
                    </div>
                </div>
            )}

            <style>{`
                .pulse-animation {
                    animation: pulse 2s infinite;
                }
                @keyframes pulse {
                    0% { transform: scale(0.95); opacity: 0.8; }
                    50% { transform: scale(1.05); opacity: 1; }
                    100% { transform: scale(0.95); opacity: 0.8; }
                }
                .persistent-player.minimized {
                    border-radius: 50%;
                }
            `}</style>
        </div>
    );
};

export default PersistentMusicPlayer;
