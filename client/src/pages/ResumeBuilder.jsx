import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Trash2, 
  Sparkles, 
  Save, 
  Download, 
  ArrowLeft, 
  ArrowRight,
  User,
  Briefcase,
  GraduationCap,
  Wrench,
  Layers,
  Layout,
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Globe,
  FileText,
  X,
  CheckCircle2,
  RefreshCw,
  Zap
} from 'lucide-react';
import { aiAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { cn } from '../utils/cn';

const ResumeBuilder = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);
  const [loading, setLoading] = useState(false);
  const [resumeData, setResumeData] = useState({
    personalInfo: { fullName: '', email: '', phone: '', location: '', website: '', linkedin: '' },
    summary: '',
    experience: [{ id: 1, company: '', position: '', location: '', startDate: '', endDate: '', description: '' }],
    education: [{ id: 1, school: '', degree: '', location: '', year: '' }],
    skills: ['React', 'Node.js', 'Tailwind CSS'],
    projects: [{ id: 1, name: '', description: '', link: '' }]
  });

  const handlePersonalInfoChange = (e) => {
    const { name, value } = e.target;
    setResumeData(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [name]: value }
    }));
  };

  const handleAIImprove = async (field, index = null) => {
    let currentText = '';
    if (field === 'summary') currentText = resumeData.summary;
    else if (field === 'experience') currentText = resumeData.experience[index].description;

    if (!currentText.trim() && field === 'summary') {
      toast.error('Write a draft summary first!');
      return;
    }

    setLoading(true);
    const toastId = toast.loading('AI is crafting a high-impact version...');
    try {
      const { data } = await aiAPI.resumeSuggest({
        currentData: currentText,
        field: field === 'summary' ? 'professional summary' : 'job description bullet points',
        targetRole: resumeData.experience[0]?.position || 'Software Engineer'
      });

      if (field === 'summary') {
        setResumeData(prev => ({ ...prev, summary: data.suggestion }));
      } else if (field === 'experience') {
        const newExperience = [...resumeData.experience];
        newExperience[index].description = data.suggestion;
        setResumeData(prev => ({ ...prev, experience: newExperience }));
      }
      toast.success('Improved by AI!', { id: toastId });
    } catch (error) {
        console.error('AI improvement failed', error);
        toast.error('AI generation failed.', { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  const addExperience = () => {
    setResumeData(prev => ({
      ...prev,
      experience: [...prev.experience, { id: Date.now(), company: '', position: '', location: '', startDate: '', endDate: '', description: '' }]
    }));
  };

  const removeExperience = (id) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.filter(exp => exp.id !== id)
    }));
  };

  const addSkill = (skill) => {
    if (!skill.trim()) return;
    if (resumeData.skills.includes(skill)) return;
    setResumeData(prev => ({
      ...prev,
      skills: [...prev.skills, skill]
    }));
  };

  const removeSkill = (skill) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skill)
    }));
  };

  const exportPDF = () => {
    const printWindow = window.open('', '_blank');
    const content = `
      <html>
        <head>
          <title>Resume - ${resumeData.personalInfo.fullName}</title>
          <style>
            body { font-family: sans-serif; padding: 40px; color: #333; line-height: 1.6; }
            h1 { text-align: center; text-transform: uppercase; margin-bottom: 5px; }
            .contact { text-align: center; font-size: 12px; color: #666; margin-bottom: 30px; }
            h3 { border-bottom: 2px solid #333; text-transform: uppercase; font-size: 14px; margin-top: 30px; }
            .exp-item { margin-bottom: 15px; }
            .exp-header { display: flex; justify-content: space-between; font-weight: bold; }
            .skills { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px; }
            .skill { background: #f0f0f0; padding: 2px 8px; border-radius: 4px; font-size: 12px; }
          </style>
        </head>
        <body>
          <h1>${resumeData.personalInfo.fullName || 'RESUME'}</h1>
          <div class="contact">
            ${resumeData.personalInfo.email} | ${resumeData.personalInfo.phone} | ${resumeData.personalInfo.location}<br/>
            ${resumeData.personalInfo.linkedin}
          </div>
          
          <h3>Professional Summary</h3>
          <p>${resumeData.summary}</p>
          
          <h3>Professional Experience</h3>
          ${resumeData.experience.map(exp => `
            <div class="exp-item">
              <div class="exp-header">
                <span>${exp.company}</span>
                <span>${exp.startDate} - ${exp.endDate}</span>
              </div>
              <div><i>${exp.position}</i></div>
              <p>${exp.description}</p>
            </div>
          `).join('')}
          
          <h3>Skills</h3>
          <div class="skills">
            ${resumeData.skills.map(s => `<span class="skill">${s}</span>`).join('')}
          </div>
          
          <script>window.print();</script>
        </body>
      </html>
    `;
    printWindow.document.write(content);
    printWindow.document.close();
  };

  const architectResume = async () => {
    setLoading(true);
    const toastId = toast.loading('Architecting your professional identity...');
    try {
      // In a real app, we would save to DB here
      toast.success('Resume Architected! Redirecting to dashboard...', { id: toastId });
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (error) {
      toast.error('Failed to save resume.', { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { id: 1, title: 'Contact', icon: User },
    { id: 2, title: 'Summary', icon: Layers },
    { id: 3, title: 'Experience', icon: Briefcase },
    { id: 4, title: 'Education', icon: GraduationCap },
    { id: 5, title: 'Skills', icon: Wrench },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-10">
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="space-y-2">
          <h1 className="text-5xl font-black tracking-tight">AI Resume <span className="text-primary-500">Architect</span></h1>
          <p className="text-slate-400 text-lg">Engineering professional identities for high-growth roles.</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-slate-800 hover:bg-slate-700 px-6 py-3.5 rounded-2xl font-bold flex items-center gap-2 transition-all">
            <Save size={20} />
            Drafts
          </button>
          <button 
            onClick={exportPDF}
            className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3.5 rounded-2xl font-black flex items-center gap-2 transition-all shadow-xl shadow-emerald-500/20 active:scale-95"
          >
            <Download size={20} />
            Export PDF
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Side: Builder */}
        <div className="lg:col-span-7 space-y-8">
          {/* Progress Navigation */}
          <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-[2rem] flex justify-between gap-2 backdrop-blur-md">
            {steps.map((s) => (
              <button
                key={s.id}
                onClick={() => setStep(s.id)}
                className={cn(
                  "flex-1 flex flex-col items-center gap-2 py-4 rounded-2xl transition-all relative overflow-hidden group",
                  step === s.id ? "bg-primary-500 text-white shadow-lg" : "text-slate-500 hover:bg-slate-800/50"
                )}
              >
                <s.icon size={18} />
                <span className="text-[10px] font-black uppercase tracking-widest">{s.title}</span>
                {step > s.id && (
                  <div className="absolute top-2 right-2 text-emerald-400">
                    <CheckCircle2 size={12} />
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Step Content */}
          <motion.div
            key={step}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-slate-900/50 border border-slate-800 rounded-[3rem] p-10 backdrop-blur-md shadow-2xl min-h-[600px] flex flex-col"
          >
            <div className="flex-1 space-y-8">
              <div className="flex items-center gap-4 mb-2">
                <div className="w-12 h-12 rounded-2xl bg-primary-500/10 text-primary-500 flex items-center justify-center">
                  {React.createElement(steps[step-1].icon, { size: 24 })}
                </div>
                <div>
                  <h2 className="text-2xl font-black">{steps[step-1].title} Details</h2>
                  <p className="text-slate-500 text-xs uppercase tracking-[0.2em] font-black">Step {step} of 5</p>
                </div>
              </div>

              {step === 1 && (
                <div className="grid grid-cols-2 gap-6 animate-in fade-in slide-in-from-left-4">
                  <div className="col-span-2 space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Full Legal Name</label>
                    <input 
                      type="text" name="fullName" value={resumeData.personalInfo.fullName} onChange={handlePersonalInfoChange}
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary-500/50 outline-none transition-all font-bold" placeholder="Alex Rivers"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
                    <input 
                      type="email" name="email" value={resumeData.personalInfo.email} onChange={handlePersonalInfoChange}
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary-500/50 outline-none transition-all font-bold" placeholder="alex@rivers.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Phone Number</label>
                    <input 
                      type="text" name="phone" value={resumeData.personalInfo.phone} onChange={handlePersonalInfoChange}
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary-500/50 outline-none transition-all font-bold" placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Location</label>
                    <input 
                      type="text" name="location" value={resumeData.personalInfo.location} onChange={handlePersonalInfoChange}
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary-500/50 outline-none transition-all font-bold" placeholder="San Francisco, CA"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">LinkedIn Profile</label>
                    <input 
                      type="text" name="linkedin" value={resumeData.personalInfo.linkedin} onChange={handlePersonalInfoChange}
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary-500/50 outline-none transition-all font-bold" placeholder="linkedin.com/in/alex"
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-left-4">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 text-primary-500 flex items-center gap-2">
                      <Zap size={12} />
                      AI Assisted Summary
                    </label>
                    <button 
                      onClick={() => handleAIImprove('summary')}
                      className="text-[10px] font-black bg-primary-500/10 text-primary-500 px-3 py-1.5 rounded-lg border border-primary-500/20 hover:bg-primary-500 hover:text-white transition-all flex items-center gap-2"
                    >
                      <Sparkles size={12} />
                      {loading ? 'Thinking...' : 'AI Enhance'}
                    </button>
                  </div>
                  <textarea 
                    className="w-full h-80 bg-slate-800/30 border border-slate-700 rounded-[2.5rem] p-10 focus:ring-2 focus:ring-primary-500/50 outline-none transition-all font-medium leading-relaxed text-slate-300 resize-none"
                    placeholder="Draft your professional story. Don't worry about the polish, we'll help with that..."
                    value={resumeData.summary}
                    onChange={(e) => setResumeData(prev => ({ ...prev, summary: e.target.value }))}
                  />
                </div>
              )}

              {step === 3 && (
                <div className="space-y-8 animate-in fade-in slide-in-from-left-4 max-h-[500px] overflow-y-auto pr-4 scrollbar-hide">
                  {resumeData.experience.map((exp, idx) => (
                    <div key={exp.id} className="p-8 bg-slate-800/30 border border-slate-700/50 rounded-[2.5rem] relative group/item">
                      <button 
                        onClick={() => removeExperience(exp.id)}
                        className="absolute top-6 right-6 p-2 text-slate-600 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all opacity-0 group-hover/item:opacity-100"
                      >
                        <Trash2 size={16} />
                      </button>
                      
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Organization</label>
                          <input 
                            type="text" className="w-full bg-slate-900/50 border border-slate-700 rounded-xl py-3 px-5 focus:ring-2 focus:ring-primary-500/50 outline-none transition-all font-bold text-sm" placeholder="Google, Meta, etc."
                            value={exp.company}
                            onChange={(e) => {
                              const newExp = [...resumeData.experience];
                              newExp[idx].company = e.target.value;
                              setResumeData(prev => ({ ...prev, experience: newExp }));
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Designation</label>
                          <input 
                            type="text" className="w-full bg-slate-900/50 border border-slate-700 rounded-xl py-3 px-5 focus:ring-2 focus:ring-primary-500/50 outline-none transition-all font-bold text-sm" placeholder="Software Architect"
                            value={exp.position}
                            onChange={(e) => {
                              const newExp = [...resumeData.experience];
                              newExp[idx].position = e.target.value;
                              setResumeData(prev => ({ ...prev, experience: newExp }));
                            }}
                          />
                        </div>
                        <div className="col-span-2 space-y-4">
                          <div className="flex items-center justify-between">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Achievements & Responsibilities</label>
                            <button 
                              onClick={() => handleAIImprove('experience', idx)}
                              className="text-[9px] font-black text-primary-500 hover:text-primary-400 transition-colors flex items-center gap-1"
                            >
                              <Sparkles size={10} />
                              Generate Bullets
                            </button>
                          </div>
                          <textarea 
                            className="w-full h-32 bg-slate-900/50 border border-slate-700 rounded-2xl p-5 focus:ring-2 focus:ring-primary-500/50 outline-none transition-all font-medium text-sm text-slate-400 resize-none"
                            placeholder="Describe your impact..."
                            value={exp.description}
                            onChange={(e) => {
                              const newExp = [...resumeData.experience];
                              newExp[idx].description = e.target.value;
                              setResumeData(prev => ({ ...prev, experience: newExp }));
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                  <button 
                    onClick={addExperience}
                    className="w-full py-4 border-2 border-dashed border-slate-800 rounded-[1.5rem] text-slate-500 font-bold flex items-center justify-center gap-2 hover:border-primary-500/50 hover:text-primary-500 transition-all"
                  >
                    <Plus size={18} />
                    Add Work Experience
                  </button>
                </div>
              )}

              {step === 5 && (
                <div className="space-y-8 animate-in fade-in slide-in-from-left-4">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Technical Competencies</label>
                    <div className="flex flex-wrap gap-3">
                      {resumeData.skills.map(skill => (
                        <div key={skill} className="group flex items-center gap-3 pl-4 pr-2 py-2 bg-slate-800 border border-slate-700 rounded-xl transition-all hover:border-primary-500/30">
                          <span className="text-sm font-bold text-slate-300">{skill}</span>
                          <button 
                            onClick={() => removeSkill(skill)}
                            className="p-1 text-slate-600 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                          >
                            <X size={12} />
                          </button>
                        </div>
                      ))}
                      <div className="relative group/add">
                        <input 
                          type="text"
                          className="bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-2 text-sm font-bold focus:ring-2 focus:ring-primary-500/50 outline-none w-32 focus:w-48 transition-all"
                          placeholder="+ Add Skill"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              addSkill(e.target.value);
                              e.target.value = '';
                            }
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-8 bg-primary-500/5 border border-primary-500/10 rounded-[2.5rem] flex items-start gap-4">
                    <Sparkles className="text-primary-500 mt-1" size={20} />
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-slate-200">AI Skill Suggestion</p>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Based on your profile, adding <span className="text-primary-400 font-bold">Kubernetes</span> and <span className="text-primary-400 font-bold">System Design</span> could increase your score for Senior roles.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-12 pt-8 border-t border-slate-800 flex justify-between items-center">
              <button
                onClick={prevStep}
                disabled={step === 1}
                className="flex items-center gap-2 font-black text-xs uppercase tracking-[0.2em] text-slate-500 hover:text-white transition-all disabled:opacity-0"
              >
                <ArrowLeft size={16} />
                Backward
              </button>
              
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className={cn(
                    "w-1.5 h-1.5 rounded-full transition-all",
                    step === i ? "bg-primary-500 w-6" : "bg-slate-800"
                  )} />
                ))}
              </div>

              <button
                onClick={step === 5 ? architectResume : nextStep}
                className="bg-primary-600 hover:bg-primary-500 text-white px-8 py-4 rounded-2xl font-black text-sm flex items-center gap-3 transition-all shadow-xl shadow-primary-500/20 active:scale-95 group"
              >
                <span>{step === 5 ? 'Architect Resume' : 'Next sequence'}</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Live Preview */}
        <div className="lg:col-span-5 hidden lg:block sticky top-8 h-[calc(100vh-8rem)]">
          <div className="bg-white rounded-[1.5rem] h-full shadow-2xl overflow-hidden flex flex-col transform origin-top hover:scale-[1.01] transition-transform duration-500">
            <div className="bg-slate-100 p-4 border-b flex items-center justify-between">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Live Document Preview</p>
              <div className="w-8" />
            </div>

            <div className="flex-1 overflow-y-auto p-12 text-slate-900 space-y-8 scrollbar-hide select-none">
              <header className="text-center space-y-4">
                <h1 className="text-3xl font-black tracking-tight uppercase leading-none">{resumeData.personalInfo.fullName || 'FULL NAME'}</h1>
                <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[9px] font-bold text-slate-500">
                  {resumeData.personalInfo.email && <span className="flex items-center gap-1"><Mail size={10} /> {resumeData.personalInfo.email}</span>}
                  {resumeData.personalInfo.phone && <span className="flex items-center gap-1"><Phone size={10} /> {resumeData.personalInfo.phone}</span>}
                  {resumeData.personalInfo.location && <span className="flex items-center gap-1"><MapPin size={10} /> {resumeData.personalInfo.location}</span>}
                  {resumeData.personalInfo.linkedin && <span className="flex items-center gap-1"><Linkedin size={10} /> Profile</span>}
                </div>
              </header>

              <section className="space-y-3">
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] border-b-2 border-slate-900 pb-1">Professional Summary</h3>
                <p className="text-[10px] leading-relaxed text-slate-700 whitespace-pre-wrap">{resumeData.summary || 'Expert professional with experience in...'}</p>
              </section>

              <section className="space-y-4">
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] border-b-2 border-slate-900 pb-1">Professional Experience</h3>
                {resumeData.experience.map(exp => (
                  <div key={exp.id} className="space-y-2">
                    <div className="flex justify-between items-baseline">
                      <h4 className="text-[11px] font-black uppercase">{exp.company || 'Organization'}</h4>
                      <span className="text-[9px] font-bold text-slate-500">2020 — Present</span>
                    </div>
                    <p className="text-[10px] font-bold italic text-slate-600">{exp.position || 'Title'}</p>
                    <p className="text-[9px] leading-relaxed text-slate-700 whitespace-pre-wrap">{exp.description || '• Accomplished key objectives...'}</p>
                  </div>
                ))}
              </section>

              <section className="space-y-3">
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] border-b-2 border-slate-900 pb-1">Technical Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {resumeData.skills.map(skill => (
                    <span key={skill} className="px-2 py-0.5 bg-slate-100 rounded text-[9px] font-bold">{skill}</span>
                  ))}
                </div>
              </section>
            </div>
            
            <div className="p-4 bg-primary-600 text-white flex items-center justify-center gap-3">
              <Sparkles size={16} />
              <p className="text-[10px] font-black uppercase tracking-widest">Optimized for Tier 1 Companies</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;

