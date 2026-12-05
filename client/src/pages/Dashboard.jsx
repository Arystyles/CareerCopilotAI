import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  MessageSquare, 
  TrendingUp, 
  Calendar, 
  Briefcase, 
  Target,
  ArrowRight,
  ChevronRight,
  Clock,
  CheckCircle2,
  Sparkles,
  Zap,
  Star,
  Activity
} from 'lucide-react';
import { 
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';
import { Link } from 'react-router-dom';
import { careerAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { cn } from '../utils/cn';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await careerAPI.getAnalytics();
        setStats(data);
      } catch (error) {
        console.error('Failed to fetch stats', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const chartData = stats?.history || [
    { name: 'Mon', score: 0 },
    { name: 'Tue', score: 0 },
    { name: 'Wed', score: 0 },
    { name: 'Thu', score: 0 },
    { name: 'Fri', score: 0 },
    { name: 'Sat', score: 0 },
    { name: 'Sun', score: 0 },
  ];

  const dailyTasks = [
    { id: 1, task: 'Analyze your latest resume', completed: stats?.resumeScore > 0, icon: FileText },
    { id: 2, task: 'Complete a mock interview session', completed: stats?.interviewScore > 0, icon: MessageSquare },
    { id: 3, task: 'Update job application status', completed: stats?.applicationsCount > 0, icon: Briefcase },
  ];

  if (loading) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="space-y-10">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-4xl font-bold tracking-tight">
            Welcome back, <span className="text-primary-500">{user?.name?.split(' ')[0]}</span>
          </h1>
          <p className="text-slate-400 mt-2 text-lg">Your AI Career Agent has identified 3 new opportunities today.</p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-4 bg-slate-800/30 p-2 rounded-2xl border border-slate-700/50 backdrop-blur-sm"
        >
          <div className="flex -space-x-3 ml-2">
            {[1, 2, 3].map(i => (
              <div key={i} className="w-10 h-10 rounded-full border-2 border-[#030712] bg-slate-700 overflow-hidden">
                <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="AI Agent" />
              </div>
            ))}
          </div>
          <div className="pr-4 border-l border-slate-700 pl-4 py-1">
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Account Tier</p>
            <p className="text-sm font-bold text-primary-400 flex items-center gap-1">
              <Zap size={14} className="fill-current" />
              Premium Plan
            </p>
          </div>
        </motion.div>
      </header>

      {/* Analytics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatWidget 
          label="Resume Score" 
          value={`${stats?.resumeScore || 0}%`} 
          icon={Sparkles} 
          trend="+5%"
          description="Based on ATS standards"
          color="blue"
        />
        <StatWidget 
          label="Interview Score" 
          value={`${stats?.interviewScore || 0}%`} 
          icon={MessageSquare} 
          trend="+12%"
          description="Readiness for technical roles"
          color="purple"
        />
        <StatWidget 
          label="Applications" 
          value={stats?.applicationsCount || 0} 
          icon={Briefcase} 
          trend="+2"
          description="Active tracking status"
          color="emerald"
        />
        <StatWidget 
          label="Career Level" 
          value="Mid-Level" 
          icon={Star} 
          trend="Senior Soon"
          description="Projected growth path"
          color="orange"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart Section */}
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 backdrop-blur-md">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Activity size={20} className="text-primary-500" />
                  Growth Trajectory
                </h3>
                <p className="text-sm text-slate-400 mt-1">AI-driven performance tracking over time.</p>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 text-xs font-semibold bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">W</button>
                <button className="px-3 py-1.5 text-xs font-semibold bg-primary-600 rounded-lg">M</button>
                <button className="px-3 py-1.5 text-xs font-semibold bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">Y</button>
              </div>
            </div>
            
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" opacity={0.5} />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                  <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                    itemStyle={{ color: '#0ea5e9' }}
                    cursor={{ stroke: '#0ea5e9', strokeWidth: 2 }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="score" 
                    stroke="#0ea5e9" 
                    fillOpacity={1} 
                    fill="url(#colorScore)" 
                    strokeWidth={3}
                    animationDuration={2000}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Quick AI Tools Section */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Link to="/resume-analyzer" className="group">
              <div className="p-6 bg-blue-500/5 border border-blue-500/10 rounded-3xl hover:bg-blue-500/10 transition-all duration-300">
                <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Sparkles className="text-blue-400" />
                </div>
                <h4 className="text-lg font-bold mb-2">Resume Intelligence</h4>
                <p className="text-sm text-slate-400">Get an instant ATS score and keyword optimization suggestions.</p>
                <div className="mt-4 flex items-center gap-2 text-blue-400 text-sm font-semibold">
                  Launch Analyzer <ArrowRight size={16} />
                </div>
              </div>
            </Link>
            <Link to="/mock-interview" className="group">
              <div className="p-6 bg-purple-500/5 border border-purple-500/10 rounded-3xl hover:bg-purple-500/10 transition-all duration-300">
                <div className="w-12 h-12 bg-purple-500/20 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <MessageSquare className="text-purple-400" />
                </div>
                <h4 className="text-lg font-bold mb-2">Mock Interview</h4>
                <p className="text-sm text-slate-400">Practice with industry-specific AI interviewers today.</p>
                <div className="mt-4 flex items-center gap-2 text-purple-400 text-sm font-semibold">
                  Start Session <ArrowRight size={16} />
                </div>
              </div>
            </Link>
          </section>
        </div>

        {/* Sidebar Content */}
        <div className="space-y-8">
          {/* Daily Tasks */}
          <section className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <CheckCircle2 size={18} className="text-primary-500" />
              Daily Missions
            </h3>
            <div className="space-y-4">
              {dailyTasks.map((task) => (
                <div key={task.id} className="flex items-center gap-4 p-3 rounded-2xl bg-slate-800/20 border border-slate-700/30 hover:border-slate-600 transition-colors">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center",
                    task.completed ? "bg-emerald-500/10 text-emerald-500" : "bg-slate-700/30 text-slate-500"
                  )}>
                    <task.icon size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={cn("text-sm font-medium truncate", task.completed && "text-slate-500 line-through")}>{task.task}</p>
                    <p className="text-xs text-slate-500">{task.completed ? 'Completed' : '15m task'}</p>
                  </div>
                  {task.completed ? (
                    <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border-2 border-slate-700 shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Recent Activity */}
          <section className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <Clock size={18} className="text-primary-500" />
              AI Activity Log
            </h3>
            <div className="space-y-6 relative before:absolute before:left-5 before:top-2 before:bottom-2 before:w-px before:bg-slate-800">
              {stats?.recentActivity?.length > 0 ? stats.recentActivity.map((activity, i) => (
                <div key={i} className="flex gap-4 relative">
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center shrink-0 z-10",
                    activity.type === 'Resume' ? 'bg-blue-500/20 text-blue-500 border border-blue-500/20' :
                    activity.type === 'Interview' ? 'bg-purple-500/20 text-purple-500 border border-purple-500/20' :
                    'bg-emerald-500/20 text-emerald-500 border border-emerald-500/20'
                  )}>
                    {activity.type === 'Resume' ? <FileText size={18} /> : 
                     activity.type === 'Interview' ? <MessageSquare size={18} /> : 
                     <Briefcase size={18} />}
                  </div>
                  <div className="pt-0.5">
                    <p className="text-sm font-semibold">{activity.title}</p>
                    <p className="text-xs text-slate-500 mt-1">{new Date(activity.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                </div>
              )) : (
                <div className="text-center py-8">
                  <p className="text-sm text-slate-500 italic">Initiate your first scan to see activity</p>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

const StatWidget = ({ label, value, icon: Icon, trend, description, color }) => {
  const colorClasses = {
    blue: 'bg-blue-500/10 text-blue-400 bg-blue-500',
    purple: 'bg-purple-500/10 text-purple-400 bg-purple-500',
    emerald: 'bg-emerald-500/10 text-emerald-400 bg-emerald-500',
    orange: 'bg-orange-500/10 text-orange-400 bg-orange-500',
  };

  const selectedClasses = colorClasses[color] || colorClasses.blue;
  const [bgLight, textCol, bgSolid] = selectedClasses.split(' ');

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 backdrop-blur-md relative overflow-hidden group"
    >
      <div className={cn(
        "absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-5 group-hover:opacity-10 transition-opacity",
        bgSolid
      )} />
      
      <div className="flex items-center justify-between mb-4">
        <div className={cn(
          "p-3 rounded-2xl",
          bgLight,
          textCol
        )}>
          <Icon size={20} />
        </div>
        <span className={cn(
          "text-xs font-bold px-2 py-1 rounded-lg",
          trend.includes('+') ? "bg-emerald-500/10 text-emerald-500" : "bg-primary-500/10 text-primary-500"
        )}>
          {trend}
        </span>
      </div>
      
      <div className="space-y-1">
        <h4 className="text-3xl font-bold tracking-tight">{value}</h4>
        <p className="text-sm font-medium text-slate-300">{label}</p>
        <p className="text-xs text-slate-500">{description}</p>
      </div>
    </motion.div>
  );
};

export default Dashboard;

