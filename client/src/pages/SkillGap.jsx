import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Target, 
  Zap, 
  CheckCircle2, 
  AlertCircle, 
  BookOpen, 
  ArrowRight,
  Search,
  RefreshCw,
  Sparkles,
  Award,
  History
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { skillGapAPI } from '../services/api';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const SkillGap = () => {
  const { user } = useAuth();
  const [targetRole, setTargetRole] = useState('Senior Frontend Engineer');
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const { data } = await skillGapAPI.getHistory();
      setHistory(data);
      if (data.length > 0) setAnalysis(data[0]);
    } catch (error) {
      console.error('Failed to fetch history', error);
    }
  };

  const downloadReport = () => {
    if (!analysis) return;
    const report = `Skill Gap Analysis for ${analysis.targetRole}\nMatch Percentage: ${analysis.matchPercentage}%\n\nCurrent Skills: ${analysis.currentSkills.join(', ')}\n\nMissing Skills:\n${analysis.missingSkills.map(s => `- ${s.name} (${s.importance} Priority)`).join('\n')}`;
    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `SkillGap_Analysis_${analysis.targetRole.replace(/\s+/g, '_')}.txt`;
    link.click();
    toast.success('Report downloaded successfully!');
  };

  const analyzeGap = async () => {
    setLoading(true);
    const toastId = toast.loading('Analyzing your skills against market standards...');
    try {
      const { data } = await skillGapAPI.analyze({ 
        targetRole, 
        currentSkills: user?.skills || [] 
      });
      setAnalysis(data);
      setHistory([data, ...history]);
      toast.success('Analysis complete!', { id: toastId });
    } catch (error) {
      console.error('Skill gap analysis failed', error);
      toast.error('Analysis failed. Please try again.', { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">
            Skill <span className="text-primary-500">Gap Analyzer</span>
          </h1>
          <p className="text-slate-400 mt-2 text-lg">Compare your profile with top-tier role requirements.</p>
        </div>
        <div className="flex items-center gap-3 bg-slate-800/30 p-1 rounded-2xl border border-slate-700/50">
          <button className="px-4 py-2 text-sm font-bold bg-primary-600 rounded-xl shadow-lg shadow-primary-500/20">New Analysis</button>
          <button className="px-4 py-2 text-sm font-bold text-slate-400 hover:text-white transition-colors">History</button>
        </div>
      </header>

      {/* Input Section */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-[2rem] p-8 backdrop-blur-md">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary-500 transition-colors" size={20} />
            <input 
              type="text" 
              className="w-full bg-slate-800/50 border border-slate-700 rounded-2xl py-4 pl-14 pr-6 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all text-lg font-medium" 
              placeholder="Enter your target role (e.g. Data Scientist)"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
            />
          </div>
          <button 
            onClick={analyzeGap}
            disabled={loading || !targetRole}
            className="bg-primary-600 hover:bg-primary-500 disabled:bg-slate-800 disabled:text-slate-600 px-10 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-primary-500/20"
          >
            {loading ? <RefreshCw className="animate-spin" /> : <Sparkles size={20} />}
            Analyze Skills
          </button>
        </div>
      </div>

      {analysis && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Score Card */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-[2rem] p-8 flex flex-col items-center justify-center text-center relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/10 blur-3xl -mr-16 -mt-16 group-hover:bg-primary-500/20 transition-colors" />
              
              <div className="relative w-40 h-40 flex items-center justify-center mb-6">
                <svg className="w-full h-full transform -rotate-90">
                  <circle 
                    cx="80" cy="80" r="75" stroke="currentColor" strokeWidth="10" fill="transparent"
                    className="text-slate-800"
                  />
                  <motion.circle 
                    initial={{ strokeDashoffset: 471 }}
                    animate={{ strokeDashoffset: 471 - (471 * analysis.matchPercentage) / 100 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    cx="80" cy="80" r="75" stroke="currentColor" strokeWidth="10" fill="transparent"
                    strokeDasharray={471}
                    className="text-primary-500"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-4xl font-black">{analysis.matchPercentage}%</span>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Match</span>
                </div>
              </div>
              <h4 className="font-bold text-xl mb-2">Role Readiness</h4>
              <p className="text-sm text-slate-400">Current alignment with market requirements for <span className="text-primary-400 font-bold">{analysis.targetRole}</span>.</p>
            </div>

            {/* Existing Skills Card */}
            <div className="lg:col-span-2 bg-slate-900/50 border border-slate-800 rounded-[2rem] p-8 flex flex-col justify-between">
              <div>
                <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Award size={20} className="text-emerald-500" />
                  Your Strength Profile
                </h4>
                <p className="text-slate-400 leading-relaxed text-sm">
                  You already possess several key competencies that are highly valued for this role.
                </p>
                <div className="flex flex-wrap gap-2 mt-6">
                  {analysis.currentSkills.map((s, i) => (
                    <span key={i} className="px-4 py-2 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded-xl text-xs font-bold flex items-center gap-2">
                      <CheckCircle2 size={12} />
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="mt-8 pt-8 border-t border-slate-800 flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1"><History size={14} /> Analyzed on {new Date(analysis.createdAt).toLocaleDateString()}</span>
                <span onClick={downloadReport} className="text-primary-500 font-bold cursor-pointer hover:underline">Download PDF Report</span>
              </div>
            </div>
          </div>

          {/* Missing Skills Section */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-[2rem] p-8">
            <h4 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <Zap className="text-yellow-500 fill-yellow-500/20" />
              Strategic Upskilling Plan
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {analysis.missingSkills.map((rec, i) => (
                <div key={i} className="group p-6 bg-slate-800/20 border border-slate-700/30 rounded-[1.5rem] hover:border-primary-500/30 hover:bg-slate-800/40 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
                        rec.importance === 'High' ? 'bg-red-500/10 text-red-500' :
                        rec.importance === 'Medium' ? 'bg-yellow-500/10 text-yellow-500' :
                        'bg-blue-500/10 text-blue-500'
                      )}>
                        <BookOpen size={24} />
                      </div>
                      <div>
                        <h5 className="text-lg font-bold">{rec.name}</h5>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={cn(
                            "text-[10px] font-bold uppercase px-2 py-0.5 rounded-lg",
                            rec.importance === 'High' ? 'bg-red-500/10 text-red-500' :
                            rec.importance === 'Medium' ? 'bg-yellow-500/10 text-yellow-500' :
                            'bg-blue-500/10 text-blue-500'
                          )}>
                            {rec.importance} Priority
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Recommended Resources</p>
                      <div className="space-y-1">
                        {rec.learningResources.map((res, idx) => (
                          <div key={idx} className="text-sm flex items-center gap-2 text-slate-300 hover:text-white transition-colors cursor-pointer">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                            {res}
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <Link to="/career-roadmap" className="w-full py-3 bg-slate-700/50 group-hover:bg-primary-600 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-primary-500/20">
                      View Learning Path
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations Summary */}
          <div className="bg-primary-600/10 border border-primary-500/20 rounded-[2rem] p-8">
            <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Sparkles size={20} className="text-primary-500" />
              AI Recommendations
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {analysis.recommendations.map((rec, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-slate-900/40 rounded-2xl border border-slate-800/50">
                  <div className="w-6 h-6 rounded-lg bg-primary-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-primary-500 text-xs font-bold">{i + 1}</span>
                  </div>
                  <p className="text-sm text-slate-300 font-medium">{rec}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default SkillGap;

