import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Menu, X, User, LogOut, Settings, Home, Music, UploadCloud,
  LayoutDashboard, Bell, Heart, ListMusic, ShieldCheck
} from 'lucide-react';
import Button from './Button';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const profileRef = useRef<HTMLDivElement>(null);

  const isActive = (path: string) => location.pathname === path ? 'text-brand-500' : 'text-zinc-400 hover:text-white';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setIsProfileOpen(false);
    navigate('/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-900/90 backdrop-blur-lg border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl font-heading font-extrabold text-brand-500 tracking-wider">
              WavsMarket
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={`flex items-center gap-2 text-sm font-medium transition-colors ${isActive('/')}`}>
              <Home size={18} />
              Home
            </Link>
            <Link to="/browse" className={`flex items-center gap-2 text-sm font-medium transition-colors ${isActive('/browse')}`}>
              <Music size={18} />
              Browse
            </Link>
            <Link to="/upload" className={`flex items-center gap-2 text-sm font-medium transition-colors ${isActive('/upload')}`}>
              <UploadCloud size={18} />
              Upload
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated && user ? (
              <>
                {/* Liked beats */}
                <Link
                  to="/liked"
                  className={`p-2 transition-colors ${isActive('/liked')}`}
                  title="Liked Beats"
                >
                  <Heart size={20} />
                </Link>

                {/* Notifications bell with unread indicator */}
                <Link
                  to="/notifications"
                  className={`relative p-2 transition-colors ${isActive('/notifications')}`}
                  title="Notifications"
                >
                  <Bell size={20} />
                  {unreadCount > 0 && (
                    <span className="absolute top-0.5 right-0.5 bg-brand-500 text-white text-[9px] font-bold rounded-full min-w-[16px] h-4 px-1 flex items-center justify-center border-2 border-zinc-900">
                      {unreadCount}
                    </span>
                  )}
                </Link>

                <div className="relative" ref={profileRef}>
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center gap-3 text-white hover:text-brand-500 transition-colors focus:outline-none"
                  >
                    <span className="text-sm font-medium hidden lg:block">Welcome, {user.name}</span>
                    <div className="w-9 h-9 bg-zinc-800 rounded-full border border-zinc-700 flex items-center justify-center hover:border-brand-500 transition-colors">
                      <User size={18} />
                    </div>
                  </button>

                  {isProfileOpen && (
                    <div className="absolute right-0 mt-2 w-52 bg-zinc-900 border border-zinc-800 rounded-xl shadow-xl py-2 animate-in fade-in slide-in-from-top-2">
                      <Link to="/dashboard" onClick={() => setIsProfileOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-zinc-400 hover:text-white hover:bg-zinc-800/50">
                        <LayoutDashboard size={16} /> Dashboard
                      </Link>
                      <Link to="/my-tracks" onClick={() => setIsProfileOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-zinc-400 hover:text-white hover:bg-zinc-800/50">
                        <ListMusic size={16} /> My Tracks
                      </Link>
                      <Link to={`/producer/${user.name}`} onClick={() => setIsProfileOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-zinc-400 hover:text-white hover:bg-zinc-800/50">
                        <User size={16} /> Profile
                      </Link>
                      <Link to="/settings" onClick={() => setIsProfileOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-zinc-400 hover:text-white hover:bg-zinc-800/50">
                        <Settings size={16} /> Settings
                      </Link>
                      <div className="border-t border-zinc-800 my-1"></div>
                      <Link to="/admin" onClick={() => setIsProfileOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-zinc-400 hover:text-white hover:bg-zinc-800/50">
                        <ShieldCheck size={16} /> Admin Panel
                      </Link>
                      <div className="border-t border-zinc-800 my-1"></div>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-zinc-800/50 text-left"
                      >
                        <LogOut size={16} /> Logout
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-3">
                 <Link to="/upload">
                   <Button variant="secondary" size="md">Start Selling</Button>
                </Link>
                 <Link to="/login">
                   <Button size="md" variant="primary">Sign In</Button>
                 </Link>
              </div>
            )}
          </div>

          <div className="md:hidden flex items-center gap-4">
            {isAuthenticated && (
              <Link to="/notifications" className="relative p-1 text-zinc-300">
                <Bell size={22} />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-brand-500 text-white text-[9px] font-bold rounded-full min-w-[16px] h-4 px-1 flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </Link>
            )}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-zinc-300 hover:text-white p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-zinc-900 border-b border-zinc-800">
          <div className="px-4 pt-2 pb-4 space-y-3">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium text-zinc-300 hover:text-white hover:bg-zinc-800">
              <Home size={18} /> Home
            </Link>
            <Link to="/browse" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium text-zinc-300 hover:text-white hover:bg-zinc-800">
              <Music size={18} /> Browse
            </Link>
            <Link to="/upload" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium text-zinc-300 hover:text-white hover:bg-zinc-800">
              <UploadCloud size={18} /> Upload
            </Link>
            {isAuthenticated && (
              <>
                <Link to="/dashboard" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium text-zinc-300 hover:text-white hover:bg-zinc-800">
                  <LayoutDashboard size={18} /> Dashboard
                </Link>
                <Link to="/my-tracks" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium text-zinc-300 hover:text-white hover:bg-zinc-800">
                  <ListMusic size={18} /> My Tracks
                </Link>
                <Link to="/liked" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium text-zinc-300 hover:text-white hover:bg-zinc-800">
                  <Heart size={18} /> Liked Beats
                </Link>
                <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium text-zinc-300 hover:text-white hover:bg-zinc-800">
                  <ShieldCheck size={18} /> Admin Panel
                </Link>
              </>
            )}
             {!isAuthenticated && (
               <div className="pt-4 flex flex-col gap-2">
                  <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                    <Button fullWidth variant="outline">Log In</Button>
                  </Link>
                  <Link to="/signup" onClick={() => setIsMenuOpen(false)}>
                    <Button fullWidth variant="primary">Sign Up</Button>
                  </Link>
               </div>
             )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
