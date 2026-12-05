import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  BarChart, 
  Activity, 
  ShieldCheck, 
  Settings, 
  Search,
  ArrowUpRight,
  TrendingUp,
  Briefcase,
  MessageSquare
} from 'lucide-react';
import { 
  BarChart as ReBarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import API from '../services/api';

const AdminPanel = () => {
  const [stats, setStats] = useState({ users: 0, aiActions: 0, successStories: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await API.get('/stats');
        setStats(data);
      } catch (error) {
        console.error('Failed to fetch admin stats', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const data = [
    { name: 'Jan', users: 400, ai: 240 },
    { name: 'Feb', users: 300, ai: 139 },
    { name: 'Mar', users: 200, ai: 980 },
    { name: 'Apr', users: 278, ai: 390 },
    { name: 'May', users: 189, ai: 480 },
    { name: 'Jun', users: 239, ai: 380 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
            <ShieldCheck className="text-primary-500" />
            Admin <span className="gradient-text">Console</span>
          </h1>
          <p className="text-slate-500">Platform-wide analytics and user management.</p>
        </div>
        <div className="flex gap-3">
          <button className="btn-secondary flex items-center gap-2">
            <Settings size={18} />
            Settings
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <AdminStat icon={<Users />} label="Total Users" value={stats.users.toLocaleString()} change="+12%" />
        <AdminStat icon={<Activity />} label="Active Sessions" value="156" change="+5%" />
        <AdminStat icon={<MessageSquare />} label="AI Tokens Used" value={stats.aiActions.toLocaleString()} change="+24%" />
        <AdminStat icon={<Briefcase />} label="Success Stories" value={stats.successStories.toLocaleString()} change="+15%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2 glass-card p-8">
          <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
            <TrendingUp size={20} className="text-primary-500" />
            Growth Analytics
          </h3>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <ReBarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                />
                <Bar dataKey="users" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                <Bar dataKey="ai" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </ReBarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-8">
          <h3 className="text-xl font-bold mb-6">User Activity</h3>
          <div className="space-y-6">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="flex items-center justify-between border-b border-slate-800 pb-4 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center font-bold text-xs">
                    JD
                  </div>
                  <div>
                    <p className="text-sm font-bold">John Doe {i}</p>
                    <p className="text-[10px] text-slate-500">Premium Plan</p>
                  </div>
                </div>
                <button className="p-2 hover:bg-slate-800 rounded-lg text-primary-500">
                  <ArrowUpRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const AdminStat = ({ icon, label, value, change }) => (
  <div className="glass-card p-6">
    <div className="flex items-center gap-4 mb-4">
      <div className="p-2 bg-primary-500/10 text-primary-500 rounded-lg">
        {icon}
      </div>
      <span className="text-xs font-bold text-slate-500 uppercase">{label}</span>
    </div>
    <div className="flex items-end justify-between">
      <h4 className="text-2xl font-bold">{value}</h4>
      <span className="text-xs font-bold text-emerald-500 flex items-center gap-1 mb-1">
        <TrendingUp size={12} /> {change}
      </span>
    </div>
  </div>
);

export default AdminPanel;
