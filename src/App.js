import { useState } from 'react';
import ProfileScreen from './ProfileScreen';
import LabsScreen from './LabsScreen';
import './App.css';

function App() {
  const [screen, setScreen] = useState('profile');
  const [profile, setProfile] = useState({
    name: '', school: '', year: '', gpa: '',
    major: '', research: '', skills: '', looking: ''
  });

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">🔬</span>
            <span className="logo-text">ResearchFinder</span>
          </div>
          <nav className="nav">
            <button
              className={`nav-btn ${screen === 'profile' ? 'active' : ''}`}
              onClick={() => setScreen('profile')}
            >
              My Profile
            </button>
            <button
              className={`nav-btn ${screen === 'labs' ? 'active' : ''}`}
              onClick={() => setScreen('labs')}
            >
              Browse Labs
            </button>
          </nav>
        </div>
      </header>

      <main className="main">
        {screen === 'profile' && (
          <ProfileScreen
            profile={profile}
            setProfile={setProfile}
            onSubmit={() => setScreen('labs')}
          />
        )}
        {screen === 'labs' && (
          <LabsScreen profile={profile} />
        )}
      </main>
    </div>
  );
}

export default App;
