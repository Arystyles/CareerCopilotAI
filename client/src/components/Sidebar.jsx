import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  FileText, 
  MessageSquare, 
  TrendingUp, 
  Briefcase, 
  Target, 
  Settings, 
  LogOut,
  Sparkles,
  User
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { cn } from '../utils/cn';

const Sidebar = () => {
  const { pathname } = useLocation();
  const { logout } = useAuth();

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Resume Builder', icon: FileText, path: '/resume-builder' },
    { name: 'Resume Analyzer', icon: Sparkles, path: '/resume-analyzer' },
    { name: 'Mock Interview', icon: MessageSquare, path: '/mock-interview' },
    { name: 'Career Roadmap', icon: TrendingUp, path: '/career-roadmap' },
    { name: 'Skill Gap Analyzer', icon: Target, path: '/skill-gap' },
    { name: 'Job Tracker', icon: Briefcase, path: '/job-tracker' },
    { name: 'Profile', icon: User, path: '/profile' },
  ];

  return (
    <aside className="w-64 h-screen fixed left-0 top-0 bg-[#030712] border-r border-slate-800 flex flex-col z-50">
      <div className="p-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
            <Sparkles className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight">Career<span className="text-primary-500">Copilot</span></span>
        </Link>
      </div>

      <nav className="flex-grow px-4 space-y-1 mt-4">
        {menuItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group",
                isActive 
                  ? "bg-primary-500/10 text-primary-500 shadow-[0_0_20px_rgba(14,165,233,0.1)]" 
                  : "text-slate-400 hover:text-white hover:bg-slate-800/50"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5",
                isActive ? "text-primary-500" : "text-slate-500 group-hover:text-slate-300"
              )} />
              {item.name}
              {isActive && (
                <motion.div 
                  layoutId="active-pill"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-500"
                />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto border-t border-slate-800">
        <button
          onClick={logout}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-sm font-medium text-slate-400 hover:text-red-400 hover:bg-red-400/5 transition-all duration-200"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
