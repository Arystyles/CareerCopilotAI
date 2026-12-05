import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TrendingUp, 
  Map, 
  Plus, 
  CheckCircle2, 
  Circle, 
  ExternalLink, 
  BookOpen, 
  Briefcase,
  ChevronRight,
  RefreshCw,
  Sparkles,
  Zap,
  Calendar,
  Layers,
  Clock,
  Layout
} from 'lucide-react';
import { roadmapAPI } from '../services/api';
import toast from 'react-hot-toast';
import { cn } from '../utils/cn';

const Roadmap = () => {
  const [roadmaps, setRoadmaps] = useState([]);
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    targetRole: 'Full Stack Developer',
    currentSkills: 'HTML, CSS, JavaScript'
  });
  const [activeRoadmap, setActiveRoadmap] = useState(null);

  useEffect(() => {
    fetchRoadmaps();
  }, []);

  const fetchRoadmaps = async () => {
    setLoading(true);
    try {
      const { data } = await roadmapAPI.getRoadmaps();
      setRoadmaps(data);
      if (data.length > 0) setActiveRoadmap(data[0]);
    } catch (error) {
      console.error('Failed to fetch roadmaps', error);
      toast.error('Failed to load roadmaps');
    } finally {
      setLoading(false);
    }
  };

  const generateNewRoadmap = async (e) => {
    e.preventDefault();
    setGenerating(true);
    const toastId = toast.loading('AI is calculating your career trajectory...');
    try {
      const skillsArray = formData.currentSkills.split(',').map(s => s.trim());
      const { data } = await roadmapAPI.generate({
        targetRole: formData.targetRole,
        currentSkills: skillsArray
      });
      setRoadmaps([data, ...roadmaps]);
      setActiveRoadmap(data);
      setShowForm(false);
      toast.success('Your personalized roadmap is ready!', { id: toastId });
    } catch (error) {
      console.error('Failed to generate roadmap', error);
      toast.error('Generation failed. Please try again.', { id: toastId });
    } finally {
      setGenerating(false);
    }
  };

  const toggleStep = async (roadmapId, stepIndex, currentStatus) => {
    const newStatus = currentStatus === 'Completed' ? 'Pending' : 'Completed';
    try {
      const { data } = await roadmapAPI.updateStep(roadmapId, stepIndex, newStatus);
      setRoadmaps(roadmaps.map(r => r._id === roadmapId ? data : r));
      if (activeRoadmap?._id === roadmapId) setActiveRoadmap(data);
      toast.success(newStatus === 'Completed' ? 'Step marked as complete!' : 'Step reverted to pending');
    } catch (error) {
      console.error('Failed to update step', error);
      toast.error('Failed to update step status');
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-10">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold tracking-tight flex items-center gap-3">
            Career <span className="text-primary-500">Roadmaps</span>
          </h1>
          <p className="text-slate-400 mt-2 text-lg">AI-architected paths for your professional evolution.</p>
        </div>
        <button 
          onClick={() => setShowForm(true)}
          className="bg-primary-600 hover:bg-primary-500 px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-primary-500/20"
        >
          <Plus size={20} />
          New Blueprint
        </button>
      </header>

      <AnimatePresence>
        {showForm && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-slate-900 border border-slate-800 w-full max-w-lg p-10 rounded-[2.5rem] shadow-2xl"
            >
              <h2 className="text-3xl font-bold mb-2">Initiate Blueprint</h2>
              <p className="text-slate-500 mb-8">Define your target and we'll handle the strategy.</p>
              
              <form onSubmit={generateNewRoadmap} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Target Role</label>
                  <input 
                    type="text" 
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all font-medium" 
                    required
                    placeholder="e.g. Senior Cloud Architect"
                    value={formData.targetRole}
                    onChange={(e) => setFormData({...formData, targetRole: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Current Competencies</label>
                  <textarea 
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all font-medium h-32 resize-none" 
                    required
                    placeholder="e.g. Python, AWS, Docker..."
                    value={formData.currentSkills}
                    onChange={(e) => setFormData({...formData, currentSkills: e.target.value})}
                  />
                </div>
                <div className="flex gap-4 pt-4">
                  <button 
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 py-4 rounded-xl font-bold text-slate-400 hover:bg-slate-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    disabled={generating}
                    className="flex-1 bg-primary-600 hover:bg-primary-500 disabled:bg-slate-800 disabled:text-slate-600 py-4 rounded-xl font-black flex items-center justify-center gap-2 transition-all shadow-lg shadow-primary-500/20"
                  >
                    {generating ? <RefreshCw className="animate-spin" /> : <Sparkles size={18} />}
                    Generate Path
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar: Roadmap List */}
        <div className="lg:col-span-1 space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">History</h3>
            <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded-lg">{roadmaps.length}</span>
          </div>
          {roadmaps.map(roadmap => (
            <button 
              key={roadmap._id}
              onClick={() => setActiveRoadmap(roadmap)}
              className={cn(
                "w-full p-5 rounded-[1.5rem] text-left transition-all border group relative overflow-hidden",
                activeRoadmap?._id === roadmap._id 
                  ? 'bg-primary-600 border-primary-500 text-white shadow-xl shadow-primary-500/20' 
                  : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-700'
              )}
            >
              {activeRoadmap?._id === roadmap._id && (
                <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 blur-2xl -mr-8 -mt-8" />
              )}
              <h4 className="font-bold line-clamp-1">{roadmap.targetRole}</h4>
              <div className="flex items-center gap-3 mt-2 text-[10px] font-bold uppercase tracking-wider opacity-60">
                <span className="flex items-center gap-1"><Layers size={10} /> {roadmap.steps.length} Steps</span>
                <span className="flex items-center gap-1"><Clock size={10} /> {roadmap.estimatedTime}</span>
              </div>
            </button>
          ))}
          {roadmaps.length === 0 && !loading && (
            <div className="text-center py-10 bg-slate-900/30 rounded-[1.5rem] border border-dashed border-slate-800">
              <p className="text-sm text-slate-600">No active blueprints</p>
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {activeRoadmap ? (
            <div className="space-y-10">
              {/* Active Roadmap Hero */}
              <div className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-10 relative overflow-hidden backdrop-blur-md">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/5 blur-[100px] -mr-32 -mt-32" />
                
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-10">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 bg-primary-500/10 text-primary-500 border border-primary-500/20 rounded-lg text-[10px] font-black uppercase tracking-[0.2em]">Active Blueprint</span>
                      <span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded-lg text-[10px] font-black uppercase tracking-[0.2em]">In Progress</span>
                    </div>
                    <h2 className="text-4xl font-black leading-tight">{activeRoadmap.targetRole}</h2>
                  </div>
                  
                  <div className="flex items-center gap-8 bg-slate-800/30 px-8 py-4 rounded-2xl border border-slate-700/50">
                    <div className="text-center">
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Timeframe</p>
                      <p className="text-lg font-bold">{activeRoadmap.estimatedTime}</p>
                    </div>
                    <div className="w-px h-10 bg-slate-700/50" />
                    <div className="text-center">
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Progress</p>
                      <p className="text-lg font-bold text-primary-500">
                        {Math.round((activeRoadmap.steps.filter(s => s.status === 'Completed').length / activeRoadmap.steps.length) * 100)}%
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <p className="w-full text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 ml-1">Core Tech Stack</p>
                  {activeRoadmap.techStack?.map((tech, i) => (
                    <span key={i} className="px-4 py-2 bg-slate-800/80 border border-slate-700 rounded-xl text-xs font-bold text-slate-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Learning Sections Tabs/Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Weekly Plan */}
                <section className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-8">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <Calendar size={20} className="text-primary-500" />
                    4-Week Kickstart Plan
                  </h3>
                  <div className="space-y-6">
                    {activeRoadmap.weeklyPlan?.map((week, i) => (
                      <div key={i} className="relative pl-8 before:absolute before:left-2 before:top-2 before:bottom-0 before:w-px before:bg-slate-800 last:before:hidden group">
                        <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-slate-800 border-4 border-[#030712] group-hover:border-primary-500 transition-colors" />
                        <h4 className="text-sm font-black text-primary-500 uppercase tracking-widest mb-2">{week.week}</h4>
                        <div className="bg-slate-800/30 border border-slate-700/30 rounded-2xl p-4">
                          <p className="text-sm font-bold mb-3">{week.focus}</p>
                          <ul className="space-y-2">
                            {week.tasks.map((task, j) => (
                              <li key={j} className="text-xs text-slate-400 flex items-start gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-slate-700 mt-1.5 shrink-0" />
                                {task}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Strategic Steps */}
                <section className="space-y-6">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2 px-2">
                    <TrendingUp size={20} className="text-primary-500" />
                    Strategic Milestone Path
                  </h3>
                  <div className="space-y-4">
                    {activeRoadmap.steps.map((step, i) => (
                      <div 
                        key={i}
                        className={cn(
                          "group p-6 rounded-[2rem] border transition-all relative overflow-hidden",
                          step.status === 'Completed' 
                            ? "bg-emerald-500/5 border-emerald-500/20" 
                            : "bg-slate-900/50 border-slate-800 hover:border-slate-700"
                        )}
                      >
                        <div className="flex items-start justify-between gap-4 mb-4">
                          <div className="flex items-center gap-4">
                            <button 
                              onClick={() => toggleStep(activeRoadmap._id, i, step.status)}
                              className={cn(
                                "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                                step.status === 'Completed' 
                                  ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20" 
                                  : "bg-slate-800 text-slate-500 hover:bg-primary-500/20 hover:text-primary-500"
                              )}
                            >
                              {step.status === 'Completed' ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                            </button>
                            <div>
                              <h4 className="font-bold">{step.title}</h4>
                              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{step.duration}</span>
                            </div>
                          </div>
                        </div>
                        
                        <p className="text-sm text-slate-400 mb-6 leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all">
                          {step.description}
                        </p>
                        
                        <div className="flex flex-wrap gap-3">
                          {step.resources.map((res, j) => (
                            <div key={j} className="flex items-center gap-1.5 text-[10px] font-bold text-primary-400 bg-primary-500/5 border border-primary-500/10 px-3 py-1.5 rounded-lg hover:bg-primary-500/10 transition-colors cursor-pointer">
                              <BookOpen size={12} />
                              {res}
                              <ExternalLink size={10} />
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              {/* Recommended Projects */}
              <section className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-10">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-2xl font-bold flex items-center gap-3">
                    <Layout size={24} className="text-primary-500" />
                    Required Portfolio Projects
                  </h3>
                  <Zap size={20} className="text-yellow-500 fill-yellow-500/20" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {activeRoadmap.projects?.map((project, i) => (
                    <div key={i} className="p-6 bg-slate-800/30 border border-slate-700/50 rounded-[1.5rem] hover:bg-slate-800/50 transition-all flex flex-col justify-between">
                      <div>
                        <h4 className="text-lg font-bold mb-3">{project.title}</h4>
                        <p className="text-xs text-slate-400 leading-relaxed mb-6">{project.description}</p>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-slate-700/50">
                        {project.techStack.map((tech, j) => (
                          <span key={j} className="px-2 py-0.5 bg-primary-500/10 text-primary-500 rounded text-[9px] font-black uppercase tracking-wider">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          ) : (
            <div className="h-[70vh] bg-slate-900/30 border border-dashed border-slate-800 rounded-[3rem] flex flex-col items-center justify-center text-center p-12">
              <div className="w-24 h-24 bg-slate-800 rounded-[2rem] flex items-center justify-center mb-8 rotate-12">
                <Map size={48} className="text-slate-700 -rotate-12" />
              </div>
              <h3 className="text-3xl font-black mb-4">No Trajectory Selected</h3>
              <p className="text-slate-500 max-w-sm mb-10 text-lg leading-relaxed">Choose an existing blueprint from the history or initiate a new career mapping sequence.</p>
              <button 
                onClick={() => setShowForm(true)} 
                className="bg-primary-600 hover:bg-primary-500 px-10 py-5 rounded-[2rem] font-black text-xl shadow-2xl shadow-primary-500/20 transition-all active:scale-95"
              >
                Initiate New Mapping
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Roadmap;

