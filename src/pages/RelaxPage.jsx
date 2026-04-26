import React, { useState, useEffect, useRef } from 'react';
import { Play, Square, Headphones, RefreshCw, Music } from 'lucide-react';
import { useAppHelper } from '../context/MindEaseContext';

const BreathingExercise = () => {
    const [isActive, setIsActive] = useState(false);
    const [phase, setPhase] = useState('Idle');
    const [secondsLeft, setSecondsLeft] = useState(0);

    useEffect(() => {
        let interval = null;

        if (isActive) {
            interval = setInterval(() => {
                setSecondsLeft((prev) => {
                    if (prev > 1) return prev - 1;
                    return 0; // Trigger phase switch
                });
            }, 1000);
        }

        return () => clearInterval(interval);
    }, [isActive]);

    useEffect(() => {
        if (isActive && secondsLeft === 0) {
            if (phase === 'Inhale') {
                setPhase('Hold');
                setSecondsLeft(2);
            } else if (phase === 'Hold') {
                setPhase('Exhale');
                setSecondsLeft(4);
            } else if (phase === 'Exhale' || phase === 'Idle') {
                setPhase('Inhale');
                setSecondsLeft(4);
            }
        }
    }, [isActive, secondsLeft, phase]);

    const toggleExercise = () => {
        if (!isActive) {
            setPhase('Idle'); // Will immediately trigger switch to Inhale
            setSecondsLeft(0);
            setIsActive(true);
        } else {
            setIsActive(false);
            setPhase('Idle');
            setSecondsLeft(0);
        }
    };

    let scale = 1;
    let text = 'Ready?';
    if (phase === 'Inhale') { scale = 1.5; text = 'Breathe In...'; }
    else if (phase === 'Hold') { scale = 1.5; text = 'Hold...'; }
    else if (phase === 'Exhale') { scale = 1; text = 'Breathe Out...'; }

    return (
        <div className="card animate-fade-in" style={{ textAlign: 'center', padding: '2rem 1rem' }}>
            <h3 style={{ marginBottom: '2rem', color: 'var(--color-primary-dark)' }}>4-2-4 Breathing</h3>

            <div style={{
                height: '250px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '2rem'
            }}>
                <div style={{
                    width: '120px',
                    height: '120px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 'bold',
                    fontSize: '1.2rem',
                    transition: phase === 'Inhale' || phase === 'Exhale' ? 'transform 4s linear' : 'none',
                    transform: `scale(${scale})`,
                    boxShadow: '0 0 20px rgba(135, 206, 235, 0.5)'
                }}>
                    <span style={{
                        transform: `scale(${1 / scale})`,
                        transition: 'transform 4s linear'
                    }}>
                        {isActive ? secondsLeft : ''}
                    </span>
                </div>
            </div>

            <p style={{ fontSize: '1.2rem', fontWeight: '500', minHeight: '30px', color: 'var(--color-text-light)' }}>
                {text}
            </p>

            <button
                className={`btn ${isActive ? 'btn-outline' : 'btn-primary'}`}
                onClick={toggleExercise}
                style={{ marginTop: '1rem', width: '200px' }}
            >
                {isActive ? <><Square size={20} /> Stop</> : <><Play size={20} /> Start</>}
            </button>
        </div>
    );
};

const VideoPlayer = () => {
    const videos = [
        { id: 'z6X5oEIg6Ak', title: 'Guided Meditation', desc: '10 min mindfulness for stress relief' },
        { id: 'mPZkdNFkNps', title: 'Nature & Rain', desc: 'Calming sounds and visuals of nature' },
        { id: 'nMfPqeZ_8pQ', title: 'Relaxing Piano', desc: 'Soothing music for deep relaxation' }
    ];

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h3 style={{ textAlign: 'center', color: 'var(--color-primary-dark)' }}>Relaxation Videos</h3>
            {videos.map((vid) => (
                <div key={vid.id} className="card" style={{ padding: '0.75rem' }}>
                    <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: 'var(--radius-md)', marginBottom: '1rem' }}>
                        <iframe
                            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                            src={`https://www.youtube.com/embed/${vid.id}`}
                            title={vid.title}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>
                    <h4 style={{ margin: '0 0 0.25rem 0' }}>{vid.title}</h4>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--color-text-light)' }}>{vid.desc}</p>
                </div>
            ))}
        </div>
    );
};

const MusicPlayer = () => {
    const { musicState, setMusicState } = useAppHelper();

    const musicList = [
        {
            name: "Ocean Waves 🌊",
            video: "https://www.youtube.com/embed/V-_O7nl0Ii0"
        },
        {
            name: "Rain Sound 🌧️",
            video: "https://www.youtube.com/embed/mPZkdNFkNps"
        },
        {
            name: "Forest Nature 🌳",
            video: "https://www.youtube.com/embed/1ZYbU82GVz4"
        }
    ];

    const isThisTrackPlaying = (track) => musicState.isPlaying && musicState.currentTrack?.name === track.name;

    const handleToggleMusic = (track) => {
        if (isThisTrackPlaying(track)) {
            setMusicState({ isPlaying: false, currentTrack: null });
        } else {
            setMusicState({ isPlaying: true, currentTrack: track });
        }
    };

    return (
        <div className="card animate-fade-in" style={{ textAlign: 'center' }}>
            <h3>Relaxation Music</h3>
            <p style={{ color: 'var(--color-text-light)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                Select a track to play in the background. It will keep playing as you explore MindEase.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '10px' }}>
                {musicList.map((m, i) => (
                    <button
                        key={i}
                        className={`btn ${isThisTrackPlaying(m) ? 'btn-primary' : 'btn-outline'}`}
                        style={{ 
                            padding: '1rem', 
                            display: 'flex', 
                            justifyContent: 'space-between', 
                            alignItems: 'center',
                            transition: 'all 0.3s'
                        }}
                        onClick={() => handleToggleMusic(m)}
                    >
                        <span style={{ fontWeight: '600' }}>{m.name}</span>
                        {isThisTrackPlaying(m) ? <Square size={18} fill="white" /> : <Play size={18} fill="currentColor" />}
                    </button>
                ))}
            </div>

            {musicState.isPlaying && (
                <div style={{ marginTop: '1.5rem', padding: '10px', background: 'var(--color-primary-light)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'var(--color-primary-dark)' }}>
                    <div className="pulse-animation">
                        <Music size={16} />
                    </div>
                    <span style={{ fontSize: '0.85rem', fontWeight: '500' }}>Now playing: {musicState.currentTrack.name}</span>
                </div>
            )}
        </div>
    );
};

    

    
const BubblePop = () => {
    const [score, setScore] = useState(0);
    const [bubbles, setBubbles] = useState([]);

    useEffect(() => {
        const spawnInterval = setInterval(() => {
            setBubbles(prev => {
                if (prev.length < 12) {
                    return [...prev, {
                        id: Date.now() + Math.random(),
                        x: 5 + Math.random() * 90,
                        y: 100,
                        size: 30 + Math.random() * 30,
                        speed: 0.2 + Math.random() * 0.4
                    }];
                }
                return prev;
            });
        }, 800);
        return () => clearInterval(spawnInterval);
    }, []);

    useEffect(() => {
        const moveInterval = setInterval(() => {
            setBubbles(prev => prev.map(b => ({ ...b, y: b.y - b.speed })).filter(b => b.y > -15));
        }, 16);
        return () => clearInterval(moveInterval);
    }, []);

    const pop = (id) => {
        setBubbles(prev => prev.filter(b => b.id !== id));
        setScore(s => s + 1);
    };

    return (
        <div className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ color: 'var(--color-primary-dark)', margin: 0 }}>Zen Popping</h3>
                <div style={{ color: 'var(--color-text-light)', fontSize: '0.9rem' }}>Peaceful Count: {score}</div>
            </div>
            <div style={{
                position: 'relative',
                height: '400px',
                background: 'linear-gradient(135deg, #e0f2fe 0%, #f0f9ff 100%)',
                borderRadius: '16px',
                overflow: 'hidden',
                border: '2px solid #bae6fd',
                boxShadow: 'inset 0 4px 12px rgba(0,0,0,0.03)'
            }}>
                {bubbles.map(b => (
                    <div
                        key={b.id}
                        onClick={() => pop(b.id)}
                        className="bubble"
                        style={{
                            position: 'absolute',
                            left: `${b.x}%`,
                            top: `${b.y}%`,
                            width: `${b.size}px`,
                            height: `${b.size}px`,
                            borderRadius: '50%',
                            background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.9), rgba(186, 230, 253, 0.4))',
                            border: '1.5px solid rgba(255,255,255,0.8)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
                            transform: 'translate(-50%, -50%)',
                            transition: 'all 0.4s ease-out'
                        }}
                    >
                        <span style={{ fontSize: `${b.size / 2}px`, filter: 'drop-shadow(0 2px 2px rgba(0,0,0,0.1))' }}>🫧</span>
                    </div>
                ))}
            </div>
            <p style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--color-text-light)', marginTop: '0.75rem' }}>
                Gently pop the bubbles to release stress
            </p>
        </div>
    );
};

const ThoughtBalloon = () => {
    const [thought, setThought] = useState('');
    const [isReleasing, setIsReleasing] = useState(false);

    const handleRelease = () => {
        if (!thought.trim()) return;
        setIsReleasing(true);
        setTimeout(() => {
            setThought('');
            setIsReleasing(false);
        }, 3000);
    };

    return (
        <div className="animate-fade-in" style={{ textAlign: 'center' }}>
            <h3 style={{ color: 'var(--color-primary-dark)', marginBottom: '1rem' }}>Thought Balloon</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-light)', marginBottom: '1.5rem' }}>
                Write a heavy thought here and let a balloon carry it away.
            </p>

            <div style={{
                position: 'relative',
                maxWidth: '400px',
                height: '300px',
                margin: '0 auto',
                background: 'linear-gradient(to top, #e0f2fe, #7dd3fc)',
                borderRadius: '24px',
                overflow: 'hidden',
                border: '4px solid white',
                boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
            }}>
                {!isReleasing ? (
                    <div style={{ padding: '2rem' }}>
                        <textarea
                            value={thought}
                            onChange={(e) => setThought(e.target.value)}
                            placeholder="What's weighing on you?..."
                            style={{
                                width: '100%',
                                height: '120px',
                                padding: '1rem',
                                borderRadius: '12px',
                                border: 'none',
                                background: 'rgba(255,255,255,0.8)',
                                fontSize: '1rem',
                                resize: 'none',
                                outline: 'none',
                                boxShadow: '0 4px 10px rgba(0,0,0,0.05)'
                            }}
                        />
                    </div>
                ) : (
                    <div style={{
                        position: 'absolute',
                        left: '50%',
                        bottom: '0',
                        transform: 'translateX(-50%)',
                        animation: 'float-up 3s forwards ease-in'
                    }}>
                        <div style={{
                            width: '80px',
                            height: '100px',
                            background: '#fb7185',
                            borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontSize: '0.6rem',
                            fontWeight: 'bold',
                            padding: '10px',
                            textAlign: 'center',
                            boxShadow: 'inset -5px -5px 15px rgba(0,0,0,0.1)'
                        }}>
                            {thought.substring(0, 20)}...
                        </div>
                        <div style={{ width: '2px', height: '40px', background: 'white', margin: '0 auto' }}></div>
                    </div>
                )}
            </div>

            <button
                className="btn btn-primary"
                onClick={handleRelease}
                disabled={isReleasing || !thought.trim()}
                style={{
                    marginTop: '1.5rem',
                    width: 'auto',
                    padding: '0.75rem 2.5rem',
                    background: isReleasing ? '#ccc' : '#fb7185',
                    border: 'none',
                    borderRadius: '30px',
                    fontWeight: 'bold',
                    boxShadow: '0 4px 15px rgba(251, 113, 133, 0.3)'
                }}
            >
                {isReleasing ? 'Floating Away...' : 'Release Into Sky'}
            </button>

            <style>{`
                @keyframes float-up {
                    0% { bottom: -120px; opacity: 1; transform: translateX(-50%) scale(1) rotate(0); }
                    100% { bottom: 350px; opacity: 0; transform: translateX(-50%) scale(0.5) rotate(15deg); }
                }
            `}</style>
        </div>
    );
};

const ZenMandala = () => {
    const canvasRef = useRef(null);
    const [isDrawing, setIsDrawing] = useState(false);

    const startDrawing = (e) => {
        setIsDrawing(true);
        draw(e);
    };

    const stopDrawing = () => {
        setIsDrawing(false);
        const ctx = canvasRef.current.getContext('2d');
        ctx.beginPath();
    };

    const draw = (e) => {
        if (!isDrawing) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const rect = canvas.getBoundingClientRect();

        // Get coordinates relative to center
        const x = (e.clientX || e.touches[0].clientX) - rect.left - canvas.width / 2;
        const y = (e.clientY || e.touches[0].clientY) - rect.top - canvas.height / 2;

        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#6366f1';

        // Draw 8-way symmetry
        for (let i = 0; i < 8; i++) {
            ctx.save();
            ctx.translate(canvas.width / 2, canvas.height / 2);
            ctx.rotate((i * Math.PI) / 4);

            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + 1, y + 1);
            ctx.stroke();

            ctx.scale(1, -1);
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + 1, y + 1);
            ctx.stroke();

            ctx.restore();
        }
    };

    const clearCanvas = () => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    };

    return (
        <div className="animate-fade-in" style={{ textAlign: 'center' }}>
            <h3 style={{ color: 'var(--color-success-dark)', marginBottom: '0.5rem' }}>Zen Mandala</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-light)', marginBottom: '1rem' }}>
                Doodle in the center to create a peaceful pattern.
            </p>
            <div style={{ position: 'relative', display: 'inline-block', background: '#fff', borderRadius: '50%', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '2px solid #e2e8f0' }}>
                <canvas
                    ref={canvasRef}
                    width={300}
                    height={300}
                    onMouseDown={startDrawing}
                    onMouseUp={stopDrawing}
                    onMouseMove={draw}
                    onTouchStart={startDrawing}
                    onTouchEnd={stopDrawing}
                    onTouchMove={draw}
                    style={{ cursor: 'crosshair', borderRadius: '50%' }}
                />
            </div>
            <div style={{ marginTop: '1rem' }}>
                <button className="btn btn-outline" onClick={clearCanvas} style={{ width: 'auto', padding: '0.5rem 1.5rem' }}>
                    <RefreshCw size={16} /> Clear Pattern
                </button>
            </div>
        </div>
    );
};

const RelaxPage = () => {
    const [activeTab, setActiveTab] = useState('breathe'); // 'breathe' | 'games' | 'music' | 'videos'
    const [gameSubTab, setGameSubTab] = useState('bubbles'); // 'bubbles' | 'zen' | 'memory'

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingBottom: '2rem' }}>
            <div style={{ textAlign: 'center' }}>
                <h2 style={{ color: 'var(--color-success-dark)', margin: 0 }}>Relaxation Hub</h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <button
                    className={`btn ${activeTab === 'breathe' ? 'btn-success' : 'btn-outline'}`}
                    style={{ padding: '0.75rem', fontSize: '0.9rem', borderColor: activeTab === 'breathe' ? '' : 'var(--color-primary)' }}
                    onClick={() => setActiveTab('breathe')}
                >
                    Breathe
                </button>
                <button
                    className={`btn ${activeTab === 'games' ? 'btn-success' : 'btn-outline'}`}
                    style={{ padding: '0.75rem', fontSize: '0.9rem', background: activeTab === 'games' ? 'var(--color-success)' : '', borderColor: 'var(--color-success)' }}
                    onClick={() => setActiveTab('games')}
                >
                    Games
                </button>
                <button
                    className={`btn ${activeTab === 'videos' ? 'btn-primary' : 'btn-outline'}`}
                    style={{ padding: '0.75rem', fontSize: '0.9rem' }}
                    onClick={() => setActiveTab('videos')}
                >
                    Videos
                </button>
                <button
                    className={`btn ${activeTab === 'music' ? 'btn-outline' : 'btn-outline'}`}
                    style={{
                        padding: '0.75rem',
                        fontSize: '0.9rem',
                        background: activeTab === 'music' ? 'var(--color-accent-light)' : '',
                        borderColor: 'var(--color-accent)',
                        color: 'var(--color-accent-dark)'
                    }}
                    onClick={() => setActiveTab('music')}
                >
                    Music
                </button>
            </div>

            <div className="card" style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.5)' }}>
                {activeTab === 'games' && (
                    <div style={{ marginBottom: '1.5rem' }}>
                        <div style={{ display: 'flex', backgroundColor: '#f1f5f9', borderRadius: '8px', padding: '0.25rem', marginBottom: '1.5rem' }}>
                            {['bubbles', 'mandala', 'balloon'].map(sub => (
                                <button
                                    key={sub}
                                    onClick={() => setGameSubTab(sub)}
                                    style={{
                                        flex: 1,
                                        padding: '0.5rem',
                                        border: 'none',
                                        background: gameSubTab === sub ? 'white' : 'transparent',
                                        borderRadius: '6px',
                                        fontSize: '0.85rem',
                                        fontWeight: gameSubTab === sub ? '600' : '400',
                                        boxShadow: gameSubTab === sub ? '0 2px 4px rgba(0,0,0,0.05)' : 'none',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s',
                                        textTransform: 'capitalize'
                                    }}
                                >
                                    {sub}
                                </button>
                            ))}
                        </div>
                        {gameSubTab === 'bubbles' && <BubblePop />}
                        {gameSubTab === 'mandala' && <ZenMandala />}
                        {gameSubTab === 'balloon' && <ThoughtBalloon />}
                    </div>
                )}

                {activeTab === 'breathe' && <BreathingExercise />}
                {activeTab === 'music' && <MusicPlayer />}
                {activeTab === 'videos' && <VideoPlayer />}
            </div>
        </div>
    );
};

export default RelaxPage;