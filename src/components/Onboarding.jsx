import React, { useState } from 'react';
import { useAppHelper } from '../context/MindEaseContext';
import { ArrowRight, Smile, Meh, Frown, Zap } from 'lucide-react';



const Onboarding = () => {
  const { userProfile, updateProfile, startSession } = useAppHelper();
  const [name, setName] = useState(userProfile.name || '');
  const [age, setAge] = useState(userProfile.age || '');
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    if (name && age) {
      updateProfile({ name, age });
      startSession(null);
      setIsVisible(false);
    }
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(255,255,255,0.97)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 1000, padding: '1.5rem',
      backdropFilter: 'blur(10px)'
    }} className="animate-fade-in">

      {/* ─── STEP 1: Profile ─── */}
      {(
        <div className="card" style={{ maxWidth: '420px', width: '100%', boxShadow: 'var(--shadow-lg)' }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <div style={{
              width: '64px', height: '64px', borderRadius: '50%',
              background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 1rem', boxShadow: '0 8px 20px rgba(99,102,241,0.35)'
            }}>
              <Smile size={32} color="white" />
            </div>
            <h2 style={{ color: 'var(--color-primary-dark)', marginBottom: '0.4rem' }}>Welcome to MindEase</h2>
            <p style={{ color: 'var(--color-text-light)', margin: 0, fontSize: '0.95rem' }}>
              Tell us a little about yourself to get started
            </p>
          </div>

          <form onSubmit={handleProfileSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem', color: 'var(--color-text)' }}>
                Your Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Arjun Sharma"
                required
                style={{
                  width: '100%', padding: '0.85rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '2px solid var(--color-border)',
                  fontSize: '1rem', outline: 'none',
                  transition: 'border-color 0.2s',
                  fontFamily: 'var(--font-family)'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--color-border)'}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem', color: 'var(--color-text)' }}>
                Your Age
              </label>
              <input
                type="number" value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="e.g. 22"
                required min="1" max="120"
                style={{
                  width: '100%', padding: '0.85rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '2px solid var(--color-border)',
                  fontSize: '1rem', outline: 'none',
                  transition: 'border-color 0.2s',
                  fontFamily: 'var(--font-family)'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--color-border)'}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem', gap: '0.5rem' }}>
              Continue <ArrowRight size={18} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Onboarding;
