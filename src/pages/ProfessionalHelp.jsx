import React, { useState } from 'react';
import { Phone, Users, ShieldAlert, FileText, Calendar, CheckCircle } from 'lucide-react';

const HelpResource = ({ icon, title, description, contact, allowBooking }) => {
    const [bookingState, setBookingState] = useState('idle'); // idle, booking, success
    const [email, setEmail] = useState('');

    const handleBook = () => {
        if (!email) return;
        setBookingState('success');
        setTimeout(() => setBookingState('idle'), 5000);
    };

    return (
        <div className="card" style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', padding: '1.25rem' }}>
            <div style={{ padding: '0.75rem', background: 'var(--color-bg)', borderRadius: '50%', color: 'var(--color-primary-dark)' }}>
                {icon}
            </div>
            <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem', color: 'var(--color-text)' }}>{title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-light)', marginBottom: '0.75rem' }}>{description}</p>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {contact && (
                        <button 
                            className="btn btn-outline" 
                            style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', width: 'auto', display: 'inline-flex' }}
                            onClick={() => alert(`Dialing mock number: ${contact}`)}
                        >
                            <Phone size={14} /> Contact: {contact}
                        </button>
                    )}
                    {allowBooking && bookingState === 'idle' && (
                        <button 
                            className="btn btn-primary" 
                            style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', width: 'auto', display: 'inline-flex' }}
                            onClick={() => setBookingState('booking')}
                        >
                            <Calendar size={14} /> Book Appointment
                        </button>
                    )}
                </div>

                {bookingState === 'booking' && (
                    <div style={{ marginTop: '1rem', background: '#f8fafc', padding: '1rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                        <p style={{ fontSize: '0.85rem', marginBottom: '0.5rem', fontWeight: '500' }}>Enter email to receive appointment details:</p>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <input 
                                type="email" 
                                placeholder="your.email@example.com" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                style={{ flex: 1, padding: '0.5rem', borderRadius: '4px', border: '1px solid #cbd5e1' }}
                            />
                            <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', width: 'auto' }} onClick={handleBook}>
                                Confirm
                            </button>
                            <button className="btn btn-outline" style={{ padding: '0.5rem 1rem', width: 'auto' }} onClick={() => setBookingState('idle')}>
                                Cancel
                            </button>
                        </div>
                    </div>
                )}

                {bookingState === 'success' && (
                    <div style={{ marginTop: '1rem', color: '#059669', background: '#ecfdf5', padding: '0.75rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                        <CheckCircle size={18} />
                        Appointment request sent! Check {email} for confirmation details.
                    </div>
                )}
            </div>
        </div>
    );
};

const ProfessionalHelp = () => {
    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                <h2 style={{ color: 'var(--color-primary-dark)' }}>Find Support</h2>
                <p style={{ color: 'var(--color-text-light)', fontSize: '0.95rem' }}>
                    You don't have to go through this alone. Reach out to a professional.
                </p>
            </div>

            <div style={{ background: '#ffebee', padding: '1rem', borderRadius: 'var(--radius-lg)', borderLeft: '4px solid #d32f2f', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: '#c62828', marginBottom: '0.5rem' }}>
                    <ShieldAlert size={20} />
                    <strong style={{ fontSize: '1.1rem' }}>Emergency Support</strong>
                </div>
                <p style={{ margin: 0, fontSize: '0.95rem', color: '#b71c1c' }}>
                    If you are experiencing a mental health emergency or having thoughts of self-harm, please call **112** (India's All-in-one Emergency Number) or **100** immediately.
                </p>
            </div>

            <HelpResource 
                icon={<Phone size={24} />}
                title="Vandrevala Foundation (National)"
                description="Free 24/7 mental health helpline with trained counselors. Available across India."
                contact="9999666555"
            />

            <HelpResource 
                icon={<Phone size={24} />}
                title="Connecting India (Pune Local)"
                description="Pune-based helpline providing emotional support and suicide prevention services."
                contact="9922004305"
                allowBooking={true}
            />
            
            <HelpResource 
                icon={<Phone size={24} />}
                title="iCall - TISS (Maharashtra)"
                description="Psychosocial helpline run by TISS, providing professional counseling services."
                contact="02225521111"
            />

            <HelpResource 
                icon={<Phone size={24} />}
                title="Mpower 1on1 (National)"
                description="24/7 helpline by Mpower for mental health support and counseling."
                contact="1800120820050"
            />

            <HelpResource 
                icon={<FileText size={24} />}
                title="KIRAN (National Helpline)"
                description="Mental health rehabilitation helpline set up by the Ministry of Social Justice and Empowerment."
                contact="18005990019"
            />

            <HelpResource 
                icon={<Phone size={24} />}
                title="Sneha (Chennai/National)"
                description="24/7 emotional support and suicide prevention helpline based in India."
                contact="04424640050"
            />
            
            <HelpResource 
                icon={<Users size={24} />}
                title="Local Psychiatrists (Pune)"
                description="Search for the best psychiatrists in Pune and nearby cities like Pimpri-Chinchwad."
                allowBooking={true}
            />

            <div style={{ textAlign: 'center', marginTop: '1rem', color: 'var(--color-text-light)', fontSize: '0.85rem' }}>
                <p>Note: Regular carrier messaging and data rates may apply for text lines.</p>
            </div>
        </div>
    );
};

export default ProfessionalHelp;
