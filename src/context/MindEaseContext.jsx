import React, { createContext, useContext, useState, useEffect } from 'react';

const MindEaseContext = createContext();

export const MindEaseProvider = ({ children }) => {

  // ---------------- USER PROFILE ----------------
  const [userProfile, setUserProfile] = useState(() => {
    const saved = localStorage.getItem('mindease_profile');
    if (saved) {
      try {
        const decoded = JSON.parse(saved);
        return {
          name: decoded.name || '',
          age: decoded.age || '',
          ageGroup: decoded.ageGroup || '',
          streak: decoded.streak || 1,
          lastLoginDate: decoded.lastLoginDate || new Date().toISOString()
        };
      } catch {
        return { name: '', age: '', ageGroup: '', streak: 1, lastLoginDate: new Date().toISOString() };
      }
    }
    return { name: '', age: '', ageGroup: '', streak: 0, lastLoginDate: new Date().toISOString() };
  });

  // ---------------- HISTORY ----------------
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('mindease_history');
    if (saved) {
      try { return JSON.parse(saved); } catch { return []; }
    }
    return [];
  });

  // ---------------- CHAT ----------------
  const [chatHistory, setChatHistory] = useState(() => {
    const saved = localStorage.getItem('mindease_chat');
    if (saved) {
      try { return JSON.parse(saved); }
      catch { return [{ id: Date.now(), sender: 'bot', text: 'Hi there! I am your MindEase companion. How are you feeling today?' }]; }
    }
    return [{ id: Date.now(), sender: 'bot', text: 'Hi there! I am your MindEase companion. How are you feeling today?' }];
  });

  // ---------------- SESSION TRACKING ----------------
  const [session, setSession] = useState({
    loginTime: null,
    preScore: null,
    postScore: null,
    showFlashcard: false,
    onboardingDone: false,
    pollDone: false
  });

  const startSession = (preScore) => {
    setSession({
      loginTime: new Date().toISOString(),
      preScore,
      postScore: null,
      showFlashcard: false,
      onboardingDone: true,
      pollDone: false
    });
  };

  const completeSession = (postScore) => {
    setSession(prev => ({
      ...prev,
      postScore,
      showFlashcard: true,
      pollDone: true
    }));
  };

  const dismissFlashcard = () => {
    setSession(prev => ({ ...prev, showFlashcard: false }));
  };

  // ---------------- STREAK LOGIC ----------------
  useEffect(() => {
    if (userProfile.name) {
      const lastDate = new Date(userProfile.lastLoginDate);
      const today = new Date();
      const lastMidnight = new Date(lastDate.getFullYear(), lastDate.getMonth(), lastDate.getDate());
      const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      const diffDays = Math.floor((todayMidnight - lastMidnight) / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        setUserProfile(prev => ({ ...prev, streak: (prev.streak || 0) + 1, lastLoginDate: today.toISOString() }));
      } else if (diffDays > 1) {
        setUserProfile(prev => ({ ...prev, streak: 1, lastLoginDate: today.toISOString() }));
      } else {
        setUserProfile(prev => ({ ...prev, lastLoginDate: today.toISOString() }));
      }
    }
  }, []);

  // ---------------- MUSIC ----------------
  const [musicState, setMusicState] = useState(() => {
    const saved = localStorage.getItem('mindease_music');
    if (saved) {
      try { return JSON.parse(saved); } catch { return { isPlaying: false, currentTrack: null }; }
    }
    return { isPlaying: false, currentTrack: null };
  });

  // ---------------- LOCAL STORAGE ----------------
  useEffect(() => { localStorage.setItem('mindease_profile', JSON.stringify(userProfile)); }, [userProfile]);
  useEffect(() => { localStorage.setItem('mindease_history', JSON.stringify(history)); }, [history]);
  useEffect(() => { localStorage.setItem('mindease_chat', JSON.stringify(chatHistory)); }, [chatHistory]);
  useEffect(() => { localStorage.setItem('mindease_music', JSON.stringify(musicState)); }, [musicState]);

  // ---------------- FUNCTIONS ----------------
  const addStressReport = (report) => {
    const newReport = { ...report, id: Date.now(), date: new Date().toISOString() };
    console.log("Saving report:", newReport);
    setHistory(prev => [newReport, ...prev].slice(0, 10));
  };

  const updateProfile = (profile) => {
    let ageGroup = 'Middle-aged';
    const ageValue = parseInt(profile.age);
    if (ageValue < 20) ageGroup = 'Teenager';
    else if (ageValue > 55) ageGroup = 'Elder';

    setUserProfile(prev => ({
      ...prev, ...profile, ageGroup,
      streak: prev.streak || 1,
      lastLoginDate: prev.lastLoginDate || new Date().toISOString()
    }));
  };

  const addChatMessage = (message) => {
    setChatHistory(prev => [...prev, { id: Date.now(), ...message }]);
  };

  const deleteStressReport = (id) => {
    setHistory(prev => prev.filter(r => r.id !== id));
  };

  const [isQuitting, setIsQuitting] = useState(false);

  // ---------------- PROVIDER ----------------
  return (
    <MindEaseContext.Provider value={{
      userProfile, updateProfile,
      history, addStressReport, deleteStressReport,
      chatHistory, setChatHistory, addChatMessage,
      musicState, setMusicState,
      session, startSession, completeSession, dismissFlashcard,
      isQuitting, setIsQuitting
    }}>
      {children}
    </MindEaseContext.Provider>
  );
};

export const useAppHelper = () => {
  const context = useContext(MindEaseContext);
  if (!context) throw new Error("useAppHelper must be used within a MindEaseProvider");
  return context;
};