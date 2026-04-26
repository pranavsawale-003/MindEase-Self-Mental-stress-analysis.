import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppHelper } from '../context/MindEaseContext';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const TEEN_QUESTIONS = [
  { text: "How often do you feel overwhelmed by school, coaching, or exam pressure?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"] },
  { text: "Do you feel pressured to perform or fit in with your friends/peers?", options: ["Never", "Sometimes", "Often", "Always"] },
  { text: "How often do you feel that your parents or elders don't understand your perspective?", options: ["Never", "Almost never", "Sometimes", "Fairly often", "Very often"] },
  { text: "How often do you find yourself worried about your future career or college admissions?", options: ["Never", "Almost never", "Sometimes", "Fairly often", "Very often"] },
  { text: "Do you feel that social media or online comparisons affect your self-esteem?", options: ["Not at all", "A little", "Quite a bit", "Extremely"] },
  { text: "How often have you felt nervous, anxious, or on edge recently?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"] },
  { text: "Are you having trouble falling or staying asleep because of racing thoughts?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"] },
  { text: "How often do you feel tired or like you have no energy to do things you enjoy?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"] },
  { text: "Have you felt bad about yourself - or that you are a failure?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"] },
  { text: "How often do you feel irritated or angry at small things?", options: ["Never", "Almost never", "Sometimes", "Fairly often", "Very often"] },
];

const MIDDLE_QUESTIONS = [
  { text: "How often do you feel stressed about balancing your work and family life?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"] },
  { text: "Do you feel burdened by financial responsibilities or debt?", options: ["Never", "Sometimes", "Often", "Always"] },
  { text: "How often do you feel like you have no time to focus on your own well-being?", options: ["Never", "Almost never", "Sometimes", "Fairly often", "Very often"] },
  { text: "In the last month, how often have you felt confident about handling personal problems?", options: ["Very often", "Fairly often", "Sometimes", "Almost never", "Never"], invertOptions: true },
  { text: "How often do you feel that difficulties are piling up so high that you cannot overcome them?", options: ["Never", "Almost never", "Sometimes", "Fairly often", "Very often"] },
  { text: "Are you concerned about your long-term career growth or stability?", options: ["Not at all", "A little", "Quite a bit", "Extremely"] },
  { text: "How often have you felt nervous, anxious, or on edge recently?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"] },
  { text: "Are you having trouble falling or staying asleep, or sleeping too much?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"] },
  { text: "How often do you feel physically exhausted or drained after a day's work?", options: ["Never", "Almost never", "Sometimes", "Fairly often", "Very often"] },
  { text: "Do you feel that things are going your way most of the time?", options: ["Very often", "Fairly often", "Sometimes", "Almost never", "Never"], invertOptions: true },
];

const ELDER_QUESTIONS = [
  { text: "How often do you feel lonely or isolated from your family and friends?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"] },
  { text: "Are you concerned about your physical health or decreasing mobility?", options: ["Never", "Sometimes", "Often", "Always"] },
  { text: "Do you feel that you still have a strong sense of purpose in your daily life?", options: ["Always", "Often", "Sometimes", "Almost never", "Never"], invertOptions: true },
  { text: "How often do you worry about being a burden to your children or family?", options: ["Never", "Almost never", "Sometimes", "Fairly often", "Very often"] },
  { text: "Do you feel that you have enough social or emotional support around you?", options: ["Always", "Often", "Sometimes", "Almost never", "Never"], invertOptions: true },
  { text: "How often do you find yourself thinking about the past rather than the present?", options: ["Never", "Almost never", "Sometimes", "Fairly often", "Very often"] },
  { text: "Are you having trouble falling or staying asleep recently?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"] },
  { text: "How often do you feel tired or having little energy?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"] },
  { text: "In the last month, how often have you felt that things were going your way?", options: ["Very often", "Fairly often", "Sometimes", "Almost never", "Never"], invertOptions: true },
  { text: "How often do you feel that life has become less exciting than it used to be?", options: ["Never", "Almost never", "Sometimes", "Fairly often", "Very often"] },
];

const StressTest = () => {
    const navigate = useNavigate();
    const { addStressReport, userProfile, startSession } = useAppHelper();
    
    // Select questions based on age group
    let activeQuestions = MIDDLE_QUESTIONS;
    if (userProfile.ageGroup === 'Teenager') activeQuestions = TEEN_QUESTIONS;
    else if (userProfile.ageGroup === 'Elder') activeQuestions = ELDER_QUESTIONS;

    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState(Array(activeQuestions.length).fill(-1));
    const [isComplete, setIsComplete] = useState(false);

    const handleSelect = (idx) => {
        const newAnswers = [...answers];
        newAnswers[currentStep] = idx;
        setAnswers(newAnswers);
    };

    const handleNext = () => {
        if (currentStep < activeQuestions.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            calculateAndSaveResult();
        }
    };

    const handlePrev = () => {
        if (currentStep > 0) setCurrentStep(currentStep - 1);
    };

    const calculateAndSaveResult = () => {
        // Calculate Score out of 100 approx
        let totalScore = 0;
        let maxScore = 0;

        answers.forEach((ans, idx) => {
           // options length determines max score for this Q (ex: 4 options = max 3)
           const maxForQ = activeQuestions[idx].options.length - 1;
           maxScore += maxForQ;
           
           if(activeQuestions[idx].invertOptions) {
             // Inverted scoring (higher index = better/lower stress)
             totalScore += (maxForQ - ans); 
           } else {
             totalScore += ans;
           }
        });

        // Normalize to 0-100 scale
        const percentage = Math.round((totalScore / maxScore) * 100);
        
        let category = '';
        if (percentage <= 30) category = 'Low Stress';
        else if (percentage <= 60) category = 'Moderate Stress';
        else if (percentage <= 75) category = 'High Stress';
        else category = 'Severe Stress';

        startSession(percentage);

        const result = { 
            score: percentage, 
            category, 
            ageGroup: userProfile.ageGroup,
            userName: userProfile.name
        };
        addStressReport(result);
        navigate('/result', { state: result });
    };

    const currentQ = activeQuestions[currentStep];
    const progress = ((currentStep + 1) / activeQuestions.length) * 100;

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', minHeight: '100%' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: 'var(--color-primary-dark)' }}>Stress Assessment</h2>
            
            {/* Progress Bar */}
            <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--color-border)', borderRadius: '4px', marginBottom: '2rem' }}>
                <div style={{ height: '100%', width: `${progress}%`, backgroundColor: 'var(--color-primary)', borderRadius: '4px', transition: 'width 0.3s ease' }}></div>
            </div>

            <p style={{ textAlign: 'center', color: 'var(--color-text-light)', marginBottom: '1rem' }}>
                Question {currentStep + 1} of {activeQuestions.length}
            </p>

            <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '2rem', textAlign: 'center', fontWeight: '500' }}>
                    {currentQ.text}
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: 'auto' }}>
                    {currentQ.options.map((opt, idx) => (
                        <button 
                            key={idx}
                            className={`btn ${answers[currentStep] === idx ? 'btn-primary' : 'btn-outline'}`}
                            onClick={() => handleSelect(idx)}
                            style={{ 
                                justifyContent: 'flex-start', 
                                padding: '1rem',
                                border: answers[currentStep] === idx ? 'none' : '2px solid var(--color-border)',
                                color: answers[currentStep] === idx ? 'white' : 'var(--color-text)'
                            }}
                        >
                            {opt}
                        </button>
                    ))}
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem' }}>
                <button 
                    className="btn btn-outline" 
                    onClick={handlePrev} 
                    disabled={currentStep === 0}
                    style={{ width: 'auto', border: 'none', background: currentStep === 0 ? 'transparent' : 'var(--color-bg)' }}
                >
                    <ArrowLeft size={20} /> Back
                </button>

                <button 
                    className="btn btn-primary" 
                    onClick={handleNext} 
                    disabled={answers[currentStep] === -1}
                    style={{ width: 'auto' }}
                >
                    {currentStep === activeQuestions.length - 1 ? 'Finish' : 'Next'} <ArrowRight size={20} />
                </button>
            </div>
        </div>
    );
};

export default StressTest;
