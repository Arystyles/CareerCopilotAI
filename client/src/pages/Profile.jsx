import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Mail, 
  Briefcase, 
  MapPin, 
  Wrench, 
  GraduationCap, 
  Plus, 
  X, 
  Save,
  Trash2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import toast from 'react-hot-toast';
import { cn } from '../utils/cn';

const Profile = () => {
  const { user, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    title: user?.title || '',
    bio: user?.bio || '',
    skills: user?.skills || [],
    location: user?.location || '',
  });
  const [newSkill, setNewSkill] = useState('');

  const addSkill = () => {
    if (newSkill && !formData.skills.includes(newSkill)) {
      setFormData({ ...formData, skills: [...formData.skills, newSkill] });
      setNewSkill('');
    }
  };

  const removeSkill = (skill) => {
    setFormData({ ...formData, skills: formData.skills.filter(s => s !== skill) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const toastId = toast.loading('Updating profile...');
    try {
      await API.put('/auth/profile', formData);
      toast.success('Profile updated successfully!', { id: toastId });
    } catch (error) {
      toast.error('Failed to update profile.', { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <header>
        <h1 className="text-4xl font-black tracking-tight">Professional <span className="text-primary-500">Identity</span></h1>
        <p className="text-slate-400 mt-2 text-lg">Manage your profile and skills to power AI insights.</p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="glass-card p-10 space-y-8">
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3.5 pl-12 pr-6 focus:ring-2 focus:ring-primary-500 outline-none transition-all font-bold"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Current Title</label>
              <div className="relative">
                <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3.5 pl-12 pr-6 focus:ring-2 focus:ring-primary-500 outline-none transition-all font-bold"
                  placeholder="e.g. Senior Product Designer"
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Professional Bio</label>
            <textarea 
              className="w-full h-32 bg-slate-800/50 border border-slate-700 rounded-xl p-6 focus:ring-2 focus:ring-primary-500 outline-none transition-all font-medium resize-none"
              placeholder="Tell us about your career journey..."
              value={formData.bio}
              onChange={e => setFormData({ ...formData, bio: e.target.value })}
            />
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Technical Stack</label>
            <div className="flex flex-wrap gap-3">
              {formData.skills.map(skill => (
                <div key={skill} className="flex items-center gap-2 bg-primary-500/10 text-primary-500 border border-primary-500/20 px-4 py-2 rounded-xl text-sm font-bold">
                  {skill}
                  <button type="button" onClick={() => removeSkill(skill)} className="hover:text-red-400">
                    <X size={14} />
                  </button>
                </div>
              ))}
              <div className="flex gap-2">
                <input 
                  type="text"
                  placeholder="Add skill..."
                  className="bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-2 text-sm font-bold focus:ring-2 focus:ring-primary-500 outline-none w-32"
                  value={newSkill}
                  onChange={e => setNewSkill(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                />
                <button 
                  type="button" 
                  onClick={addSkill}
                  className="p-2 bg-primary-600 rounded-xl text-white hover:bg-primary-500 transition-all"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button 
            type="submit" 
            disabled={loading}
            className="bg-primary-600 hover:bg-primary-500 text-white px-10 py-4 rounded-2xl font-black flex items-center gap-3 transition-all shadow-xl shadow-primary-500/20 active:scale-95"
          >
            <Save size={20} />
            {loading ? 'Saving Changes...' : 'Save Identity'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Profile;
