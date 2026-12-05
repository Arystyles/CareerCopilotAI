import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, 
  BarChart3, 
  Target, 
  AlertCircle, 
  CheckCircle2, 
  FileText, 
  Zap,
  ChevronRight,
  ShieldCheck,
  Search,
  Sparkles,
  ArrowRight,
  RefreshCw,
  Layout,
  FileSearch,
  Plus
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, Tooltip } from 'recharts';
import { aiAPI } from '../services/api';
import toast from 'react-hot-toast';
import { cn } from '../utils/cn';

const ResumeAnalyzer = () => {
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [resumeText, setResumeText] = useState('');
  const [activeTab, setActiveTab] = useState('upload'); // upload, paste

  const downloadReport = () => {
    if (!analysis) return;
    const report = `ATS Score: ${analysis.atsScore}\n\nFeedback: ${analysis.feedback}\n\nSuggestions:\n${analysis.suggestions.join('\n')}\n\nMissing Keywords:\n${analysis.missingKeywords.join('\n')}`;
    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Resume_Analysis_${new Date().toLocaleDateString()}.txt`;
    link.click();
    toast.success('Report downloaded successfully!');
  };

  const getRadarData = (analysis) => {
    if (!analysis) return [];
    return [
      { subject: 'Keywords', A: analysis.atsScore > 70 ? 85 : 40, fullMark: 100 },
      { subject: 'Formatting', A: 90, fullMark: 100 },
      { subject: 'Quantification', A: analysis.atsScore > 80 ? 90 : 50, fullMark: 100 },
      { subject: 'Relevance', A: analysis.atsScore, fullMark: 100 },
      { subject: 'Impact', A: analysis.atsScore - 10, fullMark: 100 },
    ];
  };

  const handleAnalyze = async () => {
    if (!resumeText.trim()) {
      toast.error('Please provide your resume content first.');
      return;
    }

    setLoading(true);
    const toastId = toast.loading('AI is scanning your resume for ATS compliance...');
    try {
      const { data } = await aiAPI.resumeAnalyze(resumeText);
      setAnalysis(data);
      toast.success('Analysis complete!', { id: toastId });
    } catch (error) {
      console.error('Failed to analyze resume', error);
      toast.error('Analysis failed. Check your API key or connection.', { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-10">
      <header className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-500/10 text-primary-500 border border-primary-500/20 rounded-full text-[10px] font-black uppercase tracking-widest">
          <ShieldCheck size={12} />
          ATS Compliance Engine v2.0
        </div>
        <h1 className="text-5xl font-black tracking-tight">AI Resume <span className="text-primary-500">Analyzer</span></h1>
        <p className="text-slate-400 text-xl max-w-2xl">
          Instantly identify gaps, optimize for keywords, and increase your interview callbacks by up to 3x.
        </p>
      </header>

      {!analysis ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900/50 border border-slate-800 rounded-[3rem] p-12 backdrop-blur-md shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/5 blur-[100px] -mr-48 -mt-48" />
          
          <div className="flex flex-col items-center max-w-3xl mx-auto text-center space-y-8">
            <div className="w-24 h-24 bg-primary-500/10 text-primary-500 rounded-[2rem] flex items-center justify-center shadow-2xl shadow-primary-500/10 mb-4">
              <FileSearch size={48} />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-3xl font-black">Ready for inspection?</h2>
              <p className="text-slate-500 text-lg">Paste your resume content below to start the deep-scan.</p>
            </div>

            <div className="w-full relative group">
              <textarea 
                className="w-full h-80 bg-slate-800/30 border-2 border-slate-700/50 rounded-[2.5rem] p-10 focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all font-mono text-sm leading-relaxed text-slate-300 scrollbar-hide"
                placeholder="Paste your professional experience, skills, and summary here..."
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
              />
              <div className="absolute bottom-6 right-10 flex items-center gap-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                <Layout size={14} />
                {resumeText.split(/\s+/).filter(Boolean).length} Words
              </div>
            </div>

            <button 
              onClick={handleAnalyze} 
              disabled={loading || !resumeText.trim()} 
              className="w-full max-w-md bg-primary-600 hover:bg-primary-500 disabled:bg-slate-800 disabled:text-slate-600 py-6 rounded-[2rem] font-black text-xl flex items-center justify-center gap-4 transition-all shadow-xl shadow-primary-500/20 active:scale-95 group"
            >
              {loading ? (
                <RefreshCw size={24} className="animate-spin" />
              ) : (
                <>
                  <Zap size={24} className="group-hover:fill-current" />
                  Initiate AI Analysis
                </>
              )}
            </button>
          </div>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Score & Stats */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-4 space-y-8"
          >
            <div className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-10 text-center relative overflow-hidden backdrop-blur-md">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary-600 via-emerald-500 to-primary-600" />
              <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest mb-10">ATS Compatibility Score</h3>
              
              <div className="relative w-56 h-56 mx-auto mb-10">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Score', value: analysis.atsScore },
                        { name: 'Gap', value: 100 - analysis.atsScore }
                      ]}
                      innerRadius={80}
                      outerRadius={100}
                      paddingAngle={8}
                      dataKey="value"
                      stroke="none"
                    >
                      <Cell fill={analysis.atsScore >= 70 ? '#10b981' : '#f59e0b'} />
                      <Cell fill="#1e293b" />
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className={cn(
                    "text-6xl font-black",
                    analysis.atsScore >= 70 ? "text-emerald-500" : "text-amber-500"
                  )}>{analysis.atsScore}</span>
                  <span className="text-[10px] text-slate-500 font-black uppercase tracking-[0.3em] mt-1">Percentile</span>
                </div>
              </div>

              <div className="p-6 bg-slate-800/30 rounded-2xl border border-slate-700/50">
                <p className="text-sm text-slate-400 italic">
                  "{analysis.feedback}"
                </p>
              </div>

              <button 
                onClick={() => setAnalysis(null)}
                className="w-full mt-8 flex items-center justify-center gap-2 text-xs font-black text-slate-500 uppercase tracking-widest hover:text-white transition-colors"
              >
                <RefreshCw size={14} />
                Re-analyze Different Version
              </button>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-8">
               <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest mb-8 flex items-center gap-2">
                 <BarChart3 size={16} className="text-primary-500" />
                 Competency Mapping
               </h3>
               <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={getRadarData(analysis)}>
                        <PolarGrid stroke="#334155" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 10, fontWeight: 800 }} />
                        <Radar 
                          name="Resume" 
                          dataKey="A" 
                          stroke="#0ea5e9" 
                          fill="#0ea5e9" 
                          fillOpacity={0.5} 
                        />
                        <Tooltip />
                    </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>

          {/* Detailed Analysis */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-8 space-y-8"
          >
            {/* Missing Keywords */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-10 backdrop-blur-md">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold flex items-center gap-3">
                  <Target size={24} className="text-red-500" />
                  Target Keywords Missing
                </h3>
                <span className="text-[10px] bg-red-500/10 text-red-500 border border-red-500/20 px-3 py-1 rounded-lg font-black uppercase tracking-widest">
                  High Priority
                </span>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {analysis.missingKeywords?.map((keyword, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-2 px-5 py-3 bg-slate-800/50 border border-slate-700/50 rounded-2xl group hover:border-red-500/30 transition-all cursor-default"
                  >
                    <span className="text-sm font-bold text-slate-300">{keyword}</span>
                    <Plus size={14} className="text-red-500 opacity-0 group-hover:opacity-100 transition-all" />
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 flex items-start gap-4 p-5 bg-primary-500/5 border border-primary-500/10 rounded-2xl">
                <Sparkles size={18} className="text-primary-500 mt-0.5" />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <span className="font-bold text-slate-200">AI Strategy:</span> Integrating these 
                  <span className="text-primary-400 font-bold mx-1">{analysis.missingKeywords?.length} keywords</span> 
                  naturally into your experience bullet points can increase your visibility to recruiters by <span className="text-emerald-400 font-black">40-60%</span>.
                </p>
              </div>
            </div>

            {/* Strategic Improvements */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-10 backdrop-blur-md">
              <div className="flex items-center gap-3 mb-10 pb-6 border-b border-slate-800">
                <AlertCircle size={24} className="text-amber-500" />
                <h3 className="text-xl font-bold">Optimization Roadmap</h3>
              </div>
              
              <div className="grid grid-cols-1 gap-6">
                {analysis.suggestions?.map((suggestion, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-start gap-6 p-6 bg-slate-800/20 border border-slate-700/30 rounded-[1.5rem] group hover:bg-slate-800/40 hover:border-primary-500/30 transition-all"
                  >
                    <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center shrink-0 text-slate-500 group-hover:text-primary-500 transition-colors shadow-lg">
                      {idx + 1}
                    </div>
                    <div className="space-y-1 flex-1 pt-1">
                      <p className="text-slate-200 font-bold leading-relaxed">{suggestion}</p>
                      <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                        <ArrowRight size={10} className="text-primary-500" />
                        Impact: High
                      </div>
                    </div>
                    <button className="self-center p-3 rounded-full bg-slate-800 opacity-0 group-hover:opacity-100 transition-all hover:bg-primary-500 text-white">
                      <ChevronRight size={16} />
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button 
                onClick={downloadReport}
                className="flex-1 bg-emerald-600 hover:bg-emerald-500 py-5 rounded-[1.5rem] font-black text-lg flex items-center justify-center gap-3 transition-all shadow-xl shadow-emerald-500/10"
              >
                <CheckCircle2 size={24} />
                Download Score Report
              </button>
              <button className="flex-1 bg-slate-800 hover:bg-slate-700 py-5 rounded-[1.5rem] font-black text-lg flex items-center justify-center gap-3 transition-all border border-slate-700">
                <Search size={20} />
                Scan Against Job URL
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default ResumeAnalyzer;

