import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, LogOut, User, Menu, X, Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-200/20 dark:border-slate-800/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30">
              <span className="text-white font-bold text-xl">C</span>
            </div>
            <span className="text-xl font-bold tracking-tight">
              Career<span className="text-primary-600">Copilot</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/#features" className="nav-link">Features</Link>
            <Link to="/#pricing" className="nav-link">Pricing</Link>
            
            <button 
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {user ? (
              <div className="flex items-center space-x-2 lg:space-x-4">
                <Link to="/resume-builder" className="nav-link text-sm">Resume</Link>
                <Link to="/mock-interview" className="nav-link text-sm">Interview</Link>
                <Link to="/career-roadmap" className="nav-link text-sm">Roadmap</Link>
                <Link to="/job-tracker" className="nav-link text-sm">Tracker</Link>
                <Link to="/dashboard" className="btn-primary flex items-center space-x-2 py-2 px-4 text-sm">
                  <LayoutDashboard size={16} />
                  <span>Dashboard</span>
                </Link>
                <button onClick={handleLogout} className="p-2 text-slate-500 hover:text-red-500 transition-colors">
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="nav-link">Login</Link>
                <Link to="/register" className="btn-primary py-2">Get Started</Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-slate-600 dark:text-slate-400">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-slate-200/20 dark:border-slate-800/20"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              <Link to="/#features" className="block nav-link">Features</Link>
              <Link to="/#pricing" className="block nav-link">Pricing</Link>
              {user ? (
                <>
                  <Link to="/dashboard" className="block nav-link">Dashboard</Link>
                  <Link to="/resume-builder" className="block nav-link">Resume Builder</Link>
                  <Link to="/mock-interview" className="block nav-link">Mock Interview</Link>
                  <Link to="/career-roadmap" className="block nav-link">Career Roadmap</Link>
                  <Link to="/job-tracker" className="block nav-link">Job Tracker</Link>
                  <button onClick={handleLogout} className="w-full text-left nav-link text-red-500">Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="block nav-link">Login</Link>
                  <Link to="/register" className="block btn-primary text-center">Get Started</Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
