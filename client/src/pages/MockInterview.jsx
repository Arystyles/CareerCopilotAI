import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, 
  Send, 
  ChevronRight, 
  Award, 
  RefreshCw, 
  Timer, 
  Play,
  Briefcase,
  Lightbulb,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  BrainCircuit,
  Settings2,
  Target
} from 'lucide-react';
import { interviewAPI } from '../services/api';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { cn } from '../utils/cn';

const MockInterview = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState('setup'); // setup, interviewing, summary
  const [loading, setLoading] = useState(false);
  const [interviewData, setInterviewData] = useState({
    type: 'Technical',
    role: 'Senior Software Engineer',
    industry: 'Technology',
    difficulty: 'Intermediate'
  });
  const [currentInterview, setCurrentInterview] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [finalAnalysis, setFinalAnalysis] = useState(null);

  const handlePanicExit = () => {
    if (window.confirm('Are you sure you want to exit? Your progress will be lost.')) {
      setStep('setup');
      setCurrentInterview(null);
      setCurrentIndex(0);
      setUserAnswer('');
      navigate('/dashboard');
    }
  };

  const startInterview = async () => {
    setLoading(true);
    const toastId = toast.loading('Hiring Manager is preparing your questions...');
    try {
      const { data } = await interviewAPI.start(interviewData);
      setCurrentInterview(data);
      setStep('interviewing');
      toast.success('Interview started! Good luck.', { id: toastId });
    } catch (error) {
      console.error('Failed to start interview', error);
      toast.error('Failed to start interview. Check your API key.', { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  const handleNext = async () => {
    if (!userAnswer.trim()) return;
    
    setSubmitting(true);
    const toastId = toast.loading('Evaluating your response...');
    try {
      const { data } = await interviewAPI.submitAnswer(currentInterview._id, {
        questionIndex: currentIndex,
        answer: userAnswer
      });
      setCurrentInterview(data);
      toast.success('Response recorded.', { id: toastId });
      
      if (currentIndex < currentInterview.questions.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setUserAnswer('');
      } else {
        await completeInterview();
      }
    } catch (error) {
      console.error('Failed to submit answer', error);
      toast.error('Failed to save answer.', { id: toastId });
    } finally {
      setSubmitting(false);
    }
  };

  const completeInterview = async () => {
    setLoading(true);
    const toastId = toast.loading('Generating your final performance report...');
    try {
      const { data } = await interviewAPI.complete(currentInterview._id);
      setCurrentInterview(data);
      setFinalAnalysis(data.finalAnalysis);
      setStep('summary');
      toast.success('Analysis complete!', { id: toastId, duration: 5000 });
    } catch (error) {
      console.error('Failed to complete interview', error);
      toast.error('Failed to generate final report.', { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <AnimatePresence mode="wait">
        {step === 'setup' && (
          <motion.div 
            key="setup"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-10"
          >
            <header className="text-center space-y-4">
              <div className="w-20 h-20 bg-primary-500/10 text-primary-500 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <BrainCircuit size={40} />
              </div>
              <h1 className="text-4xl font-bold tracking-tight">AI Mock <span className="text-primary-500">Interview</span></h1>
              <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                Our AI simulates a real hiring manager from top tech companies to give you a highly realistic interview experience.
              </p>
            </header>

            <div className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-10 backdrop-blur-md shadow-2xl">
              <div className="flex items-center gap-3 mb-8 pb-6 border-b border-slate-800">
                <Settings2 size={20} className="text-primary-500" />
                <h3 className="text-xl font-bold">Interview Configuration</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                <div className="space-y-3">
                  <label className="text-sm font-black uppercase tracking-widest text-slate-500 ml-1">Role Type</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Technical', 'HR', 'Behavioral'].map(type => (
                      <button
                        key={type}
                        onClick={() => setInterviewData({...interviewData, type})}
                        className={cn(
                          "py-3 rounded-xl text-sm font-bold border transition-all",
                          interviewData.type === type 
                            ? "bg-primary-500/10 border-primary-500 text-primary-500" 
                            : "bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-500"
                        )}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-black uppercase tracking-widest text-slate-500 ml-1">Difficulty Level</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Beginner', 'Intermediate', 'Advanced'].map(diff => (
                      <button
                        key={diff}
                        onClick={() => setInterviewData({...interviewData, difficulty: diff})}
                        className={cn(
                          "py-3 rounded-xl text-sm font-bold border transition-all",
                          interviewData.difficulty === diff 
                            ? "bg-primary-500/10 border-primary-500 text-primary-500" 
                            : "bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-500"
                        )}
                      >
                        {diff}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-black uppercase tracking-widest text-slate-500 ml-1">Target Position</label>
                  <div className="relative group">
                    <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary-500 transition-colors" size={18} />
                    <input 
                      type="text" 
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3.5 pl-12 pr-6 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all font-medium" 
                      placeholder="e.g. Senior Software Engineer"
                      value={interviewData.role}
                      onChange={(e) => setInterviewData({...interviewData, role: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-black uppercase tracking-widest text-slate-500 ml-1">Industry</label>
                  <div className="relative group">
                    <Target className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary-500 transition-colors" size={18} />
                    <input 
                      type="text" 
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3.5 pl-12 pr-6 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all font-medium" 
                      placeholder="e.g. Fintech, E-commerce"
                      value={interviewData.industry}
                      onChange={(e) => setInterviewData({...interviewData, industry: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <button 
                onClick={startInterview}
                disabled={loading || !interviewData.role || !interviewData.industry}
                className="w-full bg-primary-600 hover:bg-primary-500 disabled:bg-slate-800 disabled:text-slate-600 py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all shadow-xl shadow-primary-500/20 active:scale-[0.98]"
              >
                {loading ? <RefreshCw className="animate-spin" /> : <Play className="fill-current" size={24} />}
                Enter Interview Room
              </button>
            </div>
          </motion.div>
        )}

        {step === 'interviewing' && currentInterview && (
          <motion.div 
            key="interviewing"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            className="max-w-4xl mx-auto space-y-8"
          >
            <div className="flex items-center justify-between bg-slate-900/50 border border-slate-800 px-6 py-4 rounded-[1.5rem]">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-500/10 text-primary-500 flex items-center justify-center">
                    <Timer size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Question</p>
                    <p className="text-sm font-bold">{currentIndex + 1} of {currentInterview.questions.length}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex-1 max-w-xs mx-10">
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentIndex + 1) / currentInterview.questions.length) * 100}%` }}
                    className="h-full bg-primary-500" 
                  />
                </div>
              </div>

              <button 
                onClick={handlePanicExit}
                className="text-xs font-bold text-red-400 hover:text-red-300 transition-colors uppercase tracking-widest px-4 py-2 border border-red-400/20 rounded-lg bg-red-400/5"
              >
                Panic Exit
              </button>
            </div>

            <div className="bg-slate-900/50 border-2 border-primary-500/20 rounded-[2.5rem] p-10 backdrop-blur-md shadow-2xl relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary-600 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-primary-500/20">
                ?
              </div>
              <h3 className="text-3xl font-bold leading-tight text-white mb-6">
                {currentInterview.questions[currentIndex].question}
              </h3>
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <Sparkles size={16} className="text-primary-400" />
                <span>Interviewing for <span className="text-primary-400 font-bold">{currentInterview.role}</span></span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <textarea 
                  className="w-full h-64 p-8 bg-slate-900/50 border border-slate-800 rounded-[2rem] focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 outline-none resize-none transition-all text-lg leading-relaxed placeholder:text-slate-700"
                  placeholder="The floor is yours. Explain your thought process..."
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                />
                <div className="absolute bottom-6 right-8 text-xs text-slate-500 font-bold uppercase tracking-widest">
                  {userAnswer.length} characters
                </div>
              </div>
              
              <div className="flex gap-4">
                <button 
                  onClick={() => setStep('setup')}
                  className="px-8 py-5 rounded-2xl border border-slate-800 text-slate-400 hover:bg-slate-800 transition-all font-bold"
                >
                  <ArrowLeft size={20} />
                </button>
                <button 
                  onClick={handleNext}
                  disabled={submitting || !userAnswer.trim()}
                  className="flex-1 bg-primary-600 hover:bg-primary-500 disabled:bg-slate-800 disabled:text-slate-600 py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all shadow-xl shadow-primary-500/20"
                >
                  {submitting ? <RefreshCw className="animate-spin" /> : <Send size={20} />}
                  {currentIndex === currentInterview.questions.length - 1 ? 'Finalize Interview' : 'Submit & Continue'}
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {step === 'summary' && currentInterview && (
          <motion.div 
            key="summary"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-10"
          >
            <div className="bg-slate-900/50 border border-slate-800 rounded-[3rem] p-12 text-center relative overflow-hidden backdrop-blur-md">
              <div className="absolute top-0 left-0 w-full h-2 bg-emerald-500" />
              <div className="w-24 h-24 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_40px_rgba(16,185,129,0.1)]">
                <Award size={48} />
              </div>
              <h2 className="text-5xl font-black mb-4">Evaluation Complete</h2>
              <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-10">You've successfully navigated the {currentInterview.type} interview process.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-4xl mx-auto bg-slate-800/30 p-8 rounded-[2rem] border border-slate-700/50">
                <div className="space-y-2">
                  <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Aggregated Score</p>
                  <h4 className="text-6xl font-black text-primary-500">{Math.round(currentInterview.overallScore)}<span className="text-2xl text-primary-500/50">%</span></h4>
                </div>
                <div className="hidden md:block w-px h-20 bg-slate-700/50 mx-auto" />
                <div className="md:col-span-1 text-left space-y-4">
                  <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Hiring Recommendation</p>
                  <div className={cn(
                    "inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold",
                    finalAnalysis?.recommendation?.includes('Hire') ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20" : "bg-red-500/10 text-red-500 border border-red-500/20"
                  )}>
                    {finalAnalysis?.recommendation?.includes('Hire') ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                    {finalAnalysis?.recommendation || 'Recommendation pending...'}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <h3 className="text-2xl font-black flex items-center gap-3">
                <BrainCircuit className="text-primary-500" />
                Question-by-Question Breakdown
              </h3>
              
              <div className="grid grid-cols-1 gap-6">
                {currentInterview.questions.map((q, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-slate-900/50 border border-slate-800 rounded-[2rem] p-8 hover:border-primary-500/30 transition-all group"
                  >
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-black text-primary-500 uppercase tracking-widest bg-primary-500/10 px-3 py-1 rounded-lg">Question {i+1}</span>
                          <span className={cn(
                            "text-xs font-black px-3 py-1 rounded-lg uppercase tracking-widest",
                            q.score >= 80 ? "bg-emerald-500/10 text-emerald-500" :
                            q.score >= 50 ? "bg-yellow-500/10 text-yellow-500" :
                            "bg-red-500/10 text-red-500"
                          )}>
                            Score: {q.score}%
                          </span>
                        </div>
                        <h4 className="text-xl font-bold leading-snug">{q.question}</h4>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                          <MessageSquare size={12} /> Your Response
                        </p>
                        <div className="p-5 bg-slate-800/30 rounded-2xl border border-slate-700/30 text-sm text-slate-300 leading-relaxed italic">
                          "{q.answer}"
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <p className="text-[10px] font-black text-primary-500 uppercase tracking-widest flex items-center gap-2">
                          <BrainCircuit size={12} /> AI Critique
                        </p>
                        <div className="p-5 bg-primary-500/5 rounded-2xl border border-primary-500/10 text-sm text-slate-300 leading-relaxed">
                          {q.aiFeedback}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-10">
              <button 
                onClick={() => {
                  setStep('setup');
                  setCurrentIndex(0);
                  setUserAnswer('');
                }}
                className="flex-1 bg-slate-800 hover:bg-slate-700 py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all"
              >
                <RefreshCw size={20} />
                Try Another Role
              </button>
              <Link to="/dashboard" className="flex-1 bg-primary-600 hover:bg-primary-500 py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all shadow-xl shadow-primary-500/20">
                Back to Command Center
                <ChevronRight size={24} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MockInterview;

