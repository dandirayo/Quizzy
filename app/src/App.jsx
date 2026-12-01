import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import MiniGamesTab from './components/layout/MiniGamesTab';
import LandingPage from './pages/LandingPage';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import QuizPlayPage from './pages/QuizPlayPage';
import ProfilePage from './pages/ProfilePage';
import FriendsPage from './pages/FriendsPage';
import ComparePage from './pages/ComparePage';
import MiniGamesPage from './pages/MiniGamesPage';
import DailyDilemmaPage from './pages/DailyDilemmaPage';
import SwipeGamePage from './pages/SwipeGamePage';
import WouldYouRatherPage from './pages/WouldYouRatherPage';
import GuessPersonalityPage from './pages/GuessPersonalityPage';
import ChatLobbyPage from './pages/ChatLobbyPage';
import ChatRoomPage from './pages/ChatRoomPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import NotFoundPage from './pages/NotFoundPage';
import { initGlobalClickSound } from './utils/sound';

function App() {
  const location = useLocation();

  useEffect(() => {
    return initGlobalClickSound();
  }, []);

  return (
    <>
      <Navbar />
      <MiniGamesTab />
      <main>
        <div key={location.pathname} className="page-transition">
          <Routes location={location}>
            {/* Public & Explore Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/quiz/:quizId" element={<QuizPlayPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/profile/:username" element={<ProfilePage />} />
            <Route path="/friends" element={<FriendsPage />} />
            <Route path="/compare/:username" element={<ComparePage />} />
            <Route path="/games" element={<MiniGamesPage />} />
            <Route path="/games/dilemma" element={<DailyDilemmaPage />} />
            <Route path="/games/swipe" element={<SwipeGamePage />} />
            <Route path="/games/would-you-rather" element={<WouldYouRatherPage />} />
            <Route path="/games/guess" element={<GuessPersonalityPage />} />
            <Route path="/chat" element={<ChatLobbyPage />} />
            <Route path="/chat/:roomId" element={<ChatRoomPage />} />
            <Route path="/privacy" element={<PrivacyPolicyPage />} />
            {/* Wildcard 404 Route */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
      </main>
    </>
  );
}

export default App;
