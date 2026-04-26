import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, RefreshCw } from 'lucide-react';
import { useAppHelper } from '../context/MindEaseContext';

// ─── Simulated AI Logic ──────────────────────────────────────────────────────
const generateSimulatedResponse = (input, userName) => {
    const lowerInput = input.toLowerCase();
    
    // Crisis
    if (lowerInput.match(/(suicide|kill|die|end my life|meaningless)/)) {
        return `**I am very concerned about what you just said.** Please reach out to someone right now. Your life is valuable.\n\n**Immediate Help in India:**\n- **Kiran Mental Health Helpline:** 1800-599-0019\n- **Vandrevala Foundation:** 9999-666-555\n\nPlease call them. You are not alone.`;
    }

    // Stress & Anxiety
    if (lowerInput.match(/(stress|anxious|anxiety|panic|overwhelmed|worried|nervous)/)) {
        const responses = [
            `I hear you, ${userName}. Feeling overwhelmed is completely valid. Have you tried taking deep, slow breaths? Inhale for 4 seconds, hold for 4, and exhale for 6. Let's try it together.`,
            `When anxiety hits, it can feel like a storm. Try to ground yourself: name 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, and 1 you can taste.`,
            `It's tough feeling that way. Remember that this feeling is temporary and it will pass. What is one small thing you can do right now to feel just a tiny bit safer or more comfortable?`
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    // Sleep
    if (lowerInput.match(/(sleep|insomnia|tired|exhausted|can't sleep|awake)/)) {
        return `Sleep issues can really take a toll on your well-being. Try to avoid screens for an hour before bed. You might also want to explore the **Relax** tab for some calming sleep music or guided breathing exercises.`;
    }

    // Sadness/Depression
    if (lowerInput.match(/(sad|depressed|lonely|down|unhappy|crying|hurt)/)) {
        return `I'm so sorry you're feeling this way, ${userName}. It's okay to feel sad. Be gentle with yourself right now. If you can, try to do one small nice thing for yourself today, even if it's just drinking a glass of water or listening to a favorite song.`;
    }

    // Greetings
    if (lowerInput.match(/^(hi|hello|hey|greetings|morning|afternoon|evening)/)) {
        return `Hello ${userName}! How are you feeling right now? I'm here to listen.`;
    }

    // Questions / general
    if (lowerInput.match(/(what is|how to|can you|why|help|advice)/)) {
        return `That's a great question. While I am a simulated wellness assistant and might not know everything, I highly suggest taking things one step at a time. If you want to talk about how you're feeling emotionally, I'm always here to listen and support you!`;
    }

    // Affirmations
    if (lowerInput.match(/(thank you|thanks|good|better|okay)/)) {
        return `You're very welcome, ${userName}. Remember, taking care of your mental health is a journey, and you're doing great just by being here.`;
    }

    // Default
    const defaultResponses = [
        `I understand. Could you tell me a little more about how that makes you feel?`,
        `Thank you for sharing that with me, ${userName}. I'm here to support you.`,
        `That sounds challenging. How have you been coping with it so far?`,
        `I'm listening. Please go on if you feel comfortable sharing more.`
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
};

// ─── Main Component ──────────────────────────────────────────────────────────
const ChatSupport = () => {
    const { chatHistory, addChatMessage, setChatHistory, userProfile } = useAppHelper();
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);
    const [isTyping, setIsTyping] = useState(false);

    const scrollToBottom = () => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    };

    useEffect(() => { scrollToBottom(); }, [chatHistory, isTyping]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), sender: 'user', text: input };
        addChatMessage(userMsg);
        const currentInput = input;
        setInput('');
        setIsTyping(true);

        // Simulate network delay
        setTimeout(() => {
            const reply = generateSimulatedResponse(currentInput, userProfile.name || 'friend');
            addChatMessage({ id: Date.now() + 1, sender: 'bot', text: reply });
            setIsTyping(false);
        }, 1500 + Math.random() * 1000); // 1.5s to 2.5s delay
    };

    const handleNewChat = () => {
        setChatHistory([{ id: Date.now(), sender: 'bot', text: `Hello ${userProfile.name || 'there'}! 👋 I am your MindEase AI Companion. I'm here to listen, support, and help you navigate your feelings. How can I help you today?` }]);
    };

    // ── Markdown Renderer ──
    const renderText = (text) => {
        const lines = text.split('\n');
        return lines.map((line, i) => {
            // Bold + italic inline
            let html = line
                .replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>')
                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                .replace(/\*(.*?)\*/g, '<em>$1</em>');

            // H3 header
            if (line.trim().startsWith('### ')) {
                return (
                    <h3 key={i} style={{ margin: '0.8rem 0 0.3rem', fontSize: '1rem', color: 'var(--color-primary-dark)', fontWeight: '700' }}>
                        {line.trim().substring(4)}
                    </h3>
                );
            }
            // H2 header
            if (line.trim().startsWith('## ')) {
                return (
                    <h2 key={i} style={{ margin: '1rem 0 0.4rem', fontSize: '1.15rem', color: 'var(--color-primary-dark)', fontWeight: '800' }}>
                        {line.trim().substring(3)}
                    </h2>
                );
            }
            // Horizontal rule
            if (line.trim() === '---') {
                return <hr key={i} style={{ border: 'none', borderTop: '1px solid #e2e8f0', margin: '0.5rem 0' }} />;
            }
            // Numbered list
            const numMatch = line.trim().match(/^(\d+)\.\s+(.*)/);
            if (numMatch) {
                return (
                    <div key={i} style={{ display: 'flex', gap: '8px', marginLeft: '4px', marginBottom: '5px' }}>
                        <span style={{ fontWeight: '700', color: 'var(--color-primary)', minWidth: '18px' }}>{numMatch[1]}.</span>
                        <span dangerouslySetInnerHTML={{ __html: numMatch[2].replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>') }} />
                    </div>
                );
            }
            // Bullet list
            if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
                return (
                    <div key={i} style={{ display: 'flex', gap: '8px', marginLeft: '4px', marginBottom: '4px' }}>
                        <span style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>•</span>
                        <span dangerouslySetInnerHTML={{ __html: html.trim().substring(2) }} />
                    </div>
                );
            }
            // Empty line
            if (!line.trim()) return <div key={i} style={{ height: '6px' }} />;

            return <div key={i} style={{ marginBottom: '4px' }} dangerouslySetInnerHTML={{ __html: html }} />;
        });
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 120px)' }}>
            {/* Header */}
            <div style={{ padding: '0 1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                <div style={{ textAlign: 'center' }}>
                    <h2 style={{
                        margin: 0,
                        background: 'linear-gradient(45deg, #4285f4, #9b72cb, #d96570)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        fontSize: '1.8rem',
                        fontWeight: '800'
                    }}>
                        MindEase AI
                    </h2>
                    <p style={{ fontSize: '0.8rem', color: 'var(--color-text-light)', margin: '0.2rem 0 0 0', fontWeight: '500' }}>
                        ✅ Fast, private, and always available
                    </p>
                </div>
                <div style={{ position: 'absolute', right: '1rem', display: 'flex', gap: '8px' }}>
                    <button
                        onClick={handleNewChat}
                        title="New Chat"
                        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}
                    >
                        <RefreshCw size={20} color="var(--color-primary)" />
                    </button>
                </div>
            </div>

            <div className="card" style={{
                flex: 1, display: 'flex', flexDirection: 'column',
                padding: 0, overflow: 'hidden',
                background: 'white', border: '1px solid #eef2f6',
                boxShadow: '0 10px 30px rgba(0,0,0,0.03)'
            }}>
                {/* Chat Messages */}
                <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {chatHistory.map((msg) => (
                        <div key={msg.id} className="animate-fade-in" style={{
                            display: 'flex', flexDirection: 'column',
                            alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                        }}>
                            <div style={{
                                maxWidth: '88%',
                                padding: '0.9rem 1.1rem',
                                borderRadius: msg.sender === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                                backgroundColor: msg.sender === 'user' ? '#4285f4' : '#f8f9fa',
                                color: msg.sender === 'user' ? 'white' : '#1f1f1f',
                                border: msg.sender === 'user' ? 'none' : '1px solid #eef2f6',
                                fontSize: '0.95rem',
                                lineHeight: '1.6',
                                boxShadow: msg.sender === 'user' ? '0 4px 12px rgba(66, 133, 244, 0.2)' : 'none'
                            }}>
                                {msg.sender === 'bot' && (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                                        <div style={{
                                            width: '20px', height: '20px', borderRadius: '50%',
                                            background: 'linear-gradient(45deg, #4285f4, #9b72cb)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                                        }}>
                                            <Bot size={12} color="white" />
                                        </div>
                                        <span style={{ fontSize: '0.7rem', fontWeight: '700', color: '#9b72cb', textTransform: 'uppercase', letterSpacing: '0.5px' }}>MindEase AI</span>
                                    </div>
                                )}
                                <div style={{ fontWeight: msg.sender === 'user' ? '500' : '400' }}>
                                    {renderText(msg.text)}
                                </div>
                            </div>
                        </div>
                    ))}

                    {isTyping && (
                        <div style={{
                            maxWidth: '70px', padding: '1rem',
                            borderRadius: '18px 18px 18px 4px',
                            backgroundColor: '#f8f9fa', border: '1px solid #eef2f6',
                            alignSelf: 'flex-start'
                        }}>
                            <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                                {['#4285f4', '#9b72cb', '#d96570'].map((color, i) => (
                                    <div key={i} style={{
                                        width: 7, height: 7, backgroundColor: color,
                                        borderRadius: '50%',
                                        animation: `typingBounce 1s infinite ${i * 0.2}s`
                                    }} />
                                ))}
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <style>{`
                    @keyframes typingBounce {
                        0%, 100% { transform: translateY(0); opacity: 0.5; }
                        50% { transform: translateY(-5px); opacity: 1; }
                    }
                `}</style>

                {/* Input */}
                <form onSubmit={handleSend} style={{
                    padding: '1rem 1.25rem', borderTop: '1px solid #f1f5f9',
                    display: 'flex', gap: '0.75rem', backgroundColor: 'white', alignItems: 'center'
                }}>
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Share your feelings or ask for advice..."
                        style={{
                            flex: 1, padding: '0.85rem 1.25rem', borderRadius: '30px',
                            border: '1px solid #e2e8f0', outline: 'none',
                            fontSize: '1rem', backgroundColor: '#f8fafc',
                            transition: 'all 0.2s'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#4285f4'}
                        onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                    />
                    <button
                        type="submit"
                        disabled={!input.trim() || isTyping}
                        style={{
                            backgroundColor: input.trim() && !isTyping ? '#4285f4' : '#e2e8f0',
                            border: 'none', color: 'white', borderRadius: '50%',
                            width: '48px', height: '48px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            cursor: input.trim() && !isTyping ? 'pointer' : 'default',
                            transition: 'all 0.3s',
                            boxShadow: input.trim() ? '0 4px 12px rgba(66, 133, 244, 0.35)' : 'none',
                            flexShrink: 0
                        }}
                    >
                        <Send size={18} />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ChatSupport;