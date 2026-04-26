import React from 'react';
import { useAppHelper } from '../context/MindEaseContext';
import { Clock, TrendingDown, TrendingUp, Minus, Star, X, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const formatTime = (isoString) => {
  if (!isoString) return '--:--';
  return new Date(isoString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

const formatDuration = (startIso) => {
  if (!startIso) return '0m';
  const diffMs = Date.now() - new Date(startIso).getTime();
  const totalMin = Math.floor(diffMs / 60000);
  const hrs = Math.floor(totalMin / 60);
  const mins = totalMin % 60;
  if (hrs > 0) return `${hrs}h ${mins}m`;
  return `${mins}m`;
};

const getLabel = (score) => {
  if (score <= 20) return { label: 'Very Relaxed', color: '#10B981' };
  if (score <= 40) return { label: 'Calm', color: '#34D399' };
  if (score <= 60) return { label: 'Moderate', color: '#F59E0B' };
  if (score <= 80) return { label: 'Stressed', color: '#EF4444' };
  return { label: 'High Stress', color: '#7C3AED' };
};

const ScoreRing = ({ score, color, label, size = 80 }) => {
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const filled = ((100 - score) / 100) * circumference; // lower score = better

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={radius} stroke="#E2E8F0" strokeWidth={10} fill="none" />
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          stroke={color} strokeWidth={10} fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - filled}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s ease' }}
        />
        <text
          x="50%" y="50%"
          textAnchor="middle" dominantBaseline="central"
          style={{ transform: 'rotate(90deg)', transformOrigin: '50% 50%' }}
          fill={color} fontSize="16" fontWeight="700" fontFamily="Outfit, sans-serif"
        >
          {score}
        </text>
      </svg>
      <span style={{ fontSize: '0.72rem', fontWeight: '700', color, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
        {label}
      </span>
    </div>
  );
};

const SessionFlashcard = () => {
  const { session, dismissFlashcard, userProfile } = useAppHelper();
  const navigate = useNavigate();

  if (!session.showFlashcard) return null;

  const { loginTime, preScore, postScore } = session;
  const exitTime = new Date().toISOString();

  const improvement = preScore - postScore; // positive = stress reduced
  const preInfo = getLabel(preScore);
  const postInfo = getLabel(postScore);

  const improved = improvement > 5;
  const worsened = improvement < -5;
  const neutral = !improved && !worsened;

  const trendColor = improved ? '#10B981' : worsened ? '#EF4444' : '#F59E0B';
  const TrendIcon = improved ? TrendingDown : worsened ? TrendingUp : Minus;
  const trendMessage = improved
    ? `Stress reduced by ${improvement} points! 🎉 Great session!`
    : worsened
    ? `Stress increased by ${Math.abs(improvement)} pts. Take it easy!`
    : "Stress level stayed stable during your session.";

  const stars = improved && improvement >= 30 ? 5
    : improved && improvement >= 20 ? 4
    : improved && improvement >= 10 ? 3
    : neutral ? 3
    : 2;

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(15,23,42,0.7)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 600,
      padding: '1.5rem',
      backdropFilter: 'blur(8px)'
    }}>
      <div className="animate-slide-up" style={{
        background: 'white',
        borderRadius: '28px',
        width: '100%',
        maxWidth: '420px',
        overflow: 'hidden',
        boxShadow: '0 24px 60px rgba(99,102,241,0.25)'
      }}>
        {/* ── Top Banner ── */}
        <div style={{
          background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 50%, #6366F1 100%)',
          padding: '1.5rem 1.5rem 1.8rem',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Decorative circles */}
          <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
          <div style={{ position: 'absolute', bottom: '-30px', left: '20px', width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />

          {/* Close button */}
          <button onClick={dismissFlashcard} style={{
            position: 'absolute', top: '1rem', right: '1rem',
            background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%',
            width: '32px', height: '32px', display: 'flex', alignItems: 'center',
            justifyContent: 'center', cursor: 'pointer', color: 'white'
          }}>
            <X size={16} />
          </button>

          <div style={{ marginBottom: '0.3rem' }}>
            <span style={{
              background: 'rgba(255,255,255,0.2)', color: 'white',
              padding: '0.25rem 0.75rem', borderRadius: '20px',
              fontSize: '0.72rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.06em'
            }}>
              Session Complete ✨
            </span>
          </div>
          <h2 style={{ color: 'white', margin: '0.5rem 0 0.2rem', fontSize: '1.4rem' }}>
            {userProfile.name}'s Progress Report
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', margin: 0, fontSize: '0.85rem' }}>
            Here's how your session went
          </p>

          {/* Stars */}
          <div style={{ display: 'flex', gap: '3px', marginTop: '0.8rem' }}>
            {[1,2,3,4,5].map(i => (
              <Star
                key={i}
                size={18}
                fill={i <= stars ? '#FCD34D' : 'transparent'}
                color={i <= stars ? '#FCD34D' : 'rgba(255,255,255,0.3)'}
              />
            ))}
          </div>
        </div>

        {/* ── Body ── */}
        <div style={{ padding: '1.5rem' }}>

          {/* Session Time Row */}
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
            gap: '0.75rem', marginBottom: '1.5rem'
          }}>
            {[
              { label: 'Login', value: formatTime(loginTime), icon: '🔑' },
              { label: 'Duration', value: formatDuration(loginTime), icon: '⏱' },
              { label: 'Exit', value: formatTime(exitTime), icon: '🚪' }
            ].map(({ label, value, icon }) => (
              <div key={label} style={{
                background: '#F8FAFC',
                borderRadius: '14px', padding: '0.75rem',
                textAlign: 'center', border: '1px solid #E2E8F0'
              }}>
                <div style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>{icon}</div>
                <div style={{ fontSize: '0.7rem', color: '#94A3B8', textTransform: 'uppercase', fontWeight: '600', letterSpacing: '0.04em' }}>{label}</div>
                <div style={{ fontSize: '1rem', fontWeight: '800', color: '#1E293B', marginTop: '0.1rem' }}>{value}</div>
              </div>
            ))}
          </div>

          {/* Stress Score Comparison */}
          <div style={{
            background: '#F8FAFC', borderRadius: '18px', padding: '1.2rem',
            marginBottom: '1.2rem', border: '1px solid #E2E8F0'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Stress Score Comparison
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', gap: '0.5rem' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '0.7rem', color: '#94A3B8', marginBottom: '0.5rem', fontWeight: '600' }}>BEFORE</div>
                <ScoreRing score={preScore} color={preInfo.color} label={preInfo.label} size={84} />
              </div>

              {/* Arrow */}
              <div style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.3rem'
              }}>
                <TrendIcon size={24} color={trendColor} />
                <span style={{
                  fontSize: '0.7rem', fontWeight: '800',
                  color: trendColor,
                  background: `${trendColor}15`,
                  padding: '0.15rem 0.5rem', borderRadius: '6px'
                }}>
                  {improved ? `-${improvement}` : worsened ? `+${Math.abs(improvement)}` : '~'}
                </span>
              </div>

              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '0.7rem', color: '#94A3B8', marginBottom: '0.5rem', fontWeight: '600' }}>AFTER</div>
                <ScoreRing score={postScore} color={postInfo.color} label={postInfo.label} size={84} />
              </div>
            </div>

            {/* Trend message */}
            <div style={{
              marginTop: '1rem', padding: '0.6rem 0.8rem',
              background: `${trendColor}10`, borderRadius: '10px',
              border: `1px solid ${trendColor}30`,
              textAlign: 'center',
              fontSize: '0.85rem', fontWeight: '600', color: trendColor
            }}>
              {trendMessage}
            </div>
          </div>

          {/* Note: Lower score = better */}
          <div style={{
            fontSize: '0.72rem', color: '#94A3B8', textAlign: 'center',
            marginBottom: '1.2rem', fontStyle: 'italic'
          }}>
            💡 Lower stress score = better mental state
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <button
              className="btn btn-primary"
              onClick={() => { dismissFlashcard(); navigate('/history'); }}
              style={{ gap: '0.4rem', fontSize: '0.95rem', padding: '0.85rem' }}
            >
              View Full History <ArrowRight size={16} />
            </button>
            <button
              onClick={dismissFlashcard}
              style={{
                background: 'transparent', border: '2px solid #E2E8F0',
                borderRadius: '14px', padding: '0.7rem',
                color: '#64748B', fontWeight: '600', cursor: 'pointer',
                fontSize: '0.9rem', fontFamily: 'var(--font-family)'
              }}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SessionFlashcard;
