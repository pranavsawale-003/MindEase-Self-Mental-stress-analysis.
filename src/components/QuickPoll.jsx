import React, { useState, useEffect } from 'react';
import { useAppHelper } from '../context/MindEaseContext';
import { ClipboardCheck, X, ChevronRight, Sparkles } from 'lucide-react';

const EXIT_QUESTIONS = [
  {
    text: "How stressed are you feeling now after using MindEase?",
    options: ["Very relaxed 😌", "Somewhat calm 🙂", "A bit tense 😐", "Quite stressed 😟", "Extremely stressed 😰"],
    scores: [0, 25, 50, 75, 100]
  },
  {
    text: "How is your energy level now?",
    options: ["Full of energy ⚡", "Good energy 🌤", "Average 😶", "Low energy 😴", "Completely drained 🪫"],
    scores: [0, 25, 50, 75, 100]
  },
  {
    text: "How is your mood now?",
    options: ["Very positive 😄", "Mostly good 🙂", "Neutral 😑", "A little down 😕", "Very low 😞"],
    scores: [0, 25, 50, 75, 100]
  }
];

const QuickPoll = () => {
  const { session, completeSession, isQuitting, setIsQuitting } = useAppHelper();
  const [isOpen, setIsOpen] = useState(false);
  const [pollStep, setPollStep] = useState(0);
  const [answers, setAnswers] = useState(Array(EXIT_QUESTIONS.length).fill(-1));
  const [isAnimating, setIsAnimating] = useState(false);

  // Auto-open if user clicks quit
  useEffect(() => {
    if (isQuitting && !isOpen && (!session.onboardingDone || session.pollDone || session.preScore === null) === false) {
      handleOpen();
    }
  }, [isQuitting, isOpen, session]);

  // Only show if session is active, test was taken (preScore not null), and poll not yet done
  if (!session.onboardingDone || session.pollDone || session.preScore === null) return null;

  const handleOpen = () => {
    setIsOpen(true);
    setPollStep(0);
    setAnswers(Array(EXIT_QUESTIONS.length).fill(-1));
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsQuitting(false);
  };

  const handleSelect = (score) => {
    const newAnswers = [...answers];
    newAnswers[pollStep] = score;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (answers[pollStep] === -1) return;
    if (pollStep < EXIT_QUESTIONS.length - 1) {
      setPollStep(pollStep + 1);
    } else {
      // Calculate average post-score
      const avg = Math.round(answers.reduce((a, b) => a + b, 0) / answers.length);
      completeSession(avg);
      setIsOpen(false);
      setIsQuitting(false);
    }
  };

  const getScoreColor = (score) => {
    if (score <= 25) return '#10B981';
    if (score <= 50) return '#F59E0B';
    if (score <= 75) return '#EF4444';
    return '#7C3AED';
  };

  const progress = ((pollStep + 1) / EXIT_QUESTIONS.length) * 100;
  const currentQ = EXIT_QUESTIONS[pollStep];

  return (
    <>
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={handleOpen}
          title="How are you feeling now?"
          style={{
            position: 'fixed',
            bottom: '80px',
            right: '16px',
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 6px 20px rgba(99,102,241,0.45)',
            zIndex: 200,
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            animation: 'pollPulse 2.5s ease-in-out infinite'
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'scale(1.12)';
            e.currentTarget.style.boxShadow = '0 10px 28px rgba(99,102,241,0.55)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(99,102,241,0.45)';
          }}
        >
          <ClipboardCheck size={24} />
        </button>
      )}

      {/* Tooltip label */}
      {!isOpen && (
        <div style={{
          position: 'fixed',
          bottom: '92px',
          right: '80px',
          background: '#1E293B',
          color: 'white',
          padding: '0.4rem 0.75rem',
          borderRadius: '8px',
          fontSize: '0.78rem',
          fontWeight: '600',
          whiteSpace: 'nowrap',
          zIndex: 199,
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          pointerEvents: 'none'
        }}>
          Quick Check-In
          <div style={{
            position: 'absolute', right: '-5px', top: '50%', transform: 'translateY(-50%)',
            width: 0, height: 0,
            borderTop: '5px solid transparent', borderBottom: '5px solid transparent',
            borderLeft: '5px solid #1E293B'
          }} />
        </div>
      )}

      {/* Poll Modal */}
      {isOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(15,23,42,0.6)',
          display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
          zIndex: 500,
          backdropFilter: 'blur(4px)'
        }}
          onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}
        >
          <div className="animate-slide-up" style={{
            background: 'white',
            borderRadius: '28px 28px 0 0',
            padding: '1.5rem 1.5rem 2.5rem',
            width: '100%',
            maxWidth: '600px',
            boxShadow: '0 -8px 40px rgba(99,102,241,0.2)'
          }}>
            {/* Handle + Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{
                  background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
                  borderRadius: '10px', padding: '0.4rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <Sparkles size={16} color="white" />
                </div>
                <div>
                  <div style={{ fontWeight: '700', fontSize: '1rem', color: 'var(--color-text)' }}>
                    How are you feeling?
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-light)' }}>
                    Exit check-in — 3 quick questions
                  </div>
                </div>
              </div>
              <button onClick={handleClose} style={{
                background: '#F1F5F9', border: 'none', borderRadius: '50%',
                width: '32px', height: '32px', display: 'flex', alignItems: 'center',
                justifyContent: 'center', cursor: 'pointer'
              }}>
                <X size={16} color="#64748B" />
              </button>
            </div>

            {/* Progress */}
            <div style={{ marginBottom: '1.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-light)' }}>Q{pollStep + 1} / {EXIT_QUESTIONS.length}</span>
                <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--color-primary)' }}>{Math.round(progress)}% done</span>
              </div>
              <div style={{ height: '5px', background: '#E2E8F0', borderRadius: '3px' }}>
                <div style={{
                  height: '100%', width: `${progress}%`,
                  background: 'linear-gradient(90deg, #6366F1, #8B5CF6)',
                  borderRadius: '3px', transition: 'width 0.35s ease'
                }} />
              </div>
            </div>

            {/* Question */}
            <p style={{
              fontWeight: '600', color: 'var(--color-text)', fontSize: '1rem',
              marginBottom: '1rem', textAlign: 'center', lineHeight: '1.4'
            }}>
              {currentQ.text}
            </p>

            {/* Options */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.2rem' }}>
              {currentQ.options.map((opt, idx) => {
                const score = currentQ.scores[idx];
                const isSelected = answers[pollStep] === score;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelect(score)}
                    style={{
                      padding: '0.65rem 1rem',
                      borderRadius: '12px',
                      border: isSelected ? `2px solid ${getScoreColor(score)}` : '2px solid #E2E8F0',
                      background: isSelected ? `${getScoreColor(score)}12` : 'white',
                      color: isSelected ? getScoreColor(score) : '#475569',
                      fontWeight: isSelected ? '700' : '500',
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontSize: '0.92rem',
                      transition: 'all 0.18s ease',
                      fontFamily: 'var(--font-family)',
                      display: 'flex', alignItems: 'center', gap: '0.5rem'
                    }}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            <button
              onClick={handleNext}
              disabled={answers[pollStep] === -1}
              className="btn btn-primary"
              style={{
                opacity: answers[pollStep] === -1 ? 0.4 : 1,
                gap: '0.4rem', fontSize: '1rem'
              }}
            >
              {pollStep === EXIT_QUESTIONS.length - 1 ? '🎉 See My Progress Report' : 'Next'}
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes pollPulse {
          0%, 100% { box-shadow: 0 6px 20px rgba(99,102,241,0.45); }
          50% { box-shadow: 0 6px 28px rgba(99,102,241,0.7), 0 0 0 8px rgba(99,102,241,0.1); }
        }
      `}</style>
    </>
  );
};

export default QuickPoll;
