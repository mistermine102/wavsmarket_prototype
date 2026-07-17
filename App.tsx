import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import GlobalPlayer from './components/GlobalPlayer';
import Home from './pages/Home';
import Browse from './pages/Browse';
import BeatDetail from './pages/BeatDetail';
import ProducerDetail from './pages/ProducerDetail';
import Login from './pages/Login';
import Signup from './pages/Signup';
import CheckEmail from './pages/CheckEmail';
import VerifyEmail from './pages/VerifyEmail';
import ForgotPassword from './pages/ForgotPassword';
import Upload from './pages/Upload';
import Settings from './pages/Settings';
import Dashboard from './pages/Dashboard';
import Notifications from './pages/Notifications';
import LikedBeats from './pages/LikedBeats';
import MyTracks from './pages/MyTracks';
import Admin from './pages/Admin';
import NicknameGate from './components/NicknameGate';
import { AuthProvider, useAuth } from './context/AuthContext';
import { PlayerProvider } from './context/PlayerContext';
import { LikesProvider } from './context/LikesContext';
import { NotificationProvider } from './context/NotificationContext';

// Spec §1: a signed-in account without a producer name (first Google sign-in)
// sees only the nickname gate — every route is blocked until a name is chosen.
const AppRoutes: React.FC = () => {
  const { user, isAuthenticated } = useAuth();

  if (isAuthenticated && user && !user.name) {
    return <NicknameGate />;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/beat/:id" element={<BeatDetail />} />
          <Route path="/producer/:id" element={<ProducerDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/check-email" element={<CheckEmail />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/liked" element={<LikedBeats />} />
          <Route path="/my-tracks" element={<MyTracks />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
      <Footer />
      <GlobalPlayer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <NotificationProvider>
        <LikesProvider>
          <PlayerProvider>
            <HashRouter>
              <AppRoutes />
            </HashRouter>
          </PlayerProvider>
        </LikesProvider>
      </NotificationProvider>
    </AuthProvider>
  );
};

export default App;
