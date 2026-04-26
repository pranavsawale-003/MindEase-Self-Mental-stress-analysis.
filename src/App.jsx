import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Home as HomeIcon, ClipboardList, Activity, MessageCircle, HeartPulse, Power } from 'lucide-react';

import Home from './pages/Home';
import StressTest from './pages/StressTest';
import StressResult from './pages/StressResult';
import RelaxPage from './pages/RelaxPage';
import ChatSupport from './pages/ChatSupport';
import ProfessionalHelp from './pages/ProfessionalHelp';
import HistoryPage from './pages/History';
import Onboarding from './components/Onboarding';
import QuickPoll from './components/QuickPoll';
import SessionFlashcard from './components/SessionFlashcard';
import { useAppHelper } from './context/MindEaseContext';
import PersistentMusicPlayer from './components/PersistentMusicPlayer';

const BottomNav = () => {
  const location = useLocation();
  const path = location.pathname;

  return (
    <nav className="bottom-nav">
      <Link to="/" className={`nav-item ${path === '/' ? 'active' : ''}`}>
        <HomeIcon />
        <span>Home</span>
      </Link>
      <Link to="/test" className={`nav-item ${path.startsWith('/test') || path.startsWith('/result') ? 'active' : ''}`}>
        <ClipboardList />
        <span>Test</span>
      </Link>
      <Link to="/relax" className={`nav-item ${path.startsWith('/relax') ? 'active' : ''}`}>
        <Activity />
        <span>Relax</span>
      </Link>
      <Link to="/chat" className={`nav-item ${path.startsWith('/chat') ? 'active' : ''}`}>
        <MessageCircle />
        <span>Chat</span>
      </Link>
      <Link to="/help" className={`nav-item ${path.startsWith('/help') ? 'active' : ''}`}>
        <HeartPulse />
        <span>Help</span>
      </Link>
    </nav>
  );
};

function App() {
  console.log("MindEase App Version 3.0 - Session Tracking + Progress Reports");
  const { userProfile, session, setIsQuitting } = useAppHelper();

  // Show browser warning if trying to leave without completing exit poll
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (session.preScore !== null && !session.pollDone) {
        e.preventDefault();
        e.returnValue = "Please complete your exit check-in before leaving!";
        return e.returnValue;
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [session]);

  const handleQuit = () => {
    if (session.preScore !== null && !session.pollDone) {
      setIsQuitting(true);
    } else {
      // If no survey needed, just reset or show a message
      alert("Session safely ended. You may close the app.");
    }
  };

  return (
    <BrowserRouter>
      <div className="container">
        <Onboarding />
        <PersistentMusicPlayer />
        <QuickPoll />
        <SessionFlashcard />
        <header style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ textAlign: 'left' }}>
            <h1 style={{ color: 'var(--color-primary-dark)', margin: 0, fontSize: '1.8rem' }}>MindEase</h1>
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--color-text-light)' }}>Wellness Companion</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {userProfile.name && (
              <div style={{ color: 'var(--color-primary)', fontWeight: '600', fontSize: '0.9rem', marginTop: '0.2rem' }}>
                {userProfile.name} {userProfile.ageGroup && <span style={{ fontWeight: '400', opacity: 0.8 }}>({userProfile.ageGroup})</span>}
              </div>
            )}
            <button 
              onClick={handleQuit}
              title="Quit Session"
              style={{ background: '#fee2e2', border: 'none', borderRadius: '50%', padding: '0.4rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <Power size={18} color="#ef4444" />
            </button>
          </div>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/test" element={<StressTest />} />
            <Route path="/result" element={<StressResult />} />
            <Route path="/relax" element={<RelaxPage />} />
            <Route path="/chat" element={<ChatSupport />} />
            <Route path="/help" element={<ProfessionalHelp />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/settings" element={<div className="animate-fade-in card" style={{textAlign:'center'}}><h2>Coming Soon</h2><p>Settings placeholder</p></div>} />
          </Routes>
        </main>

        <BottomNav />
      </div>
    </BrowserRouter>
  );
}

export default App;
