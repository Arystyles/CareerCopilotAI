import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  MoreVertical, 
  Calendar, 
  MapPin, 
  ExternalLink, 
  Trash2, 
  Edit3,
  Briefcase,
  ChevronRight,
  RefreshCw,
  Search,
  Filter,
  Layout,
  DollarSign,
  Link2,
  FileText,
  X,
  PlusCircle,
  MoreHorizontal
} from 'lucide-react';
import { applicationAPI } from '../services/api';
import toast from 'react-hot-toast';
import { cn } from '../utils/cn';

const COLUMNS = ['Wishlist', 'Applied', 'Interviewing', 'Offer', 'Rejected'];

const JobTracker = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState({
    company: '',
    position: '',
    status: 'Applied',
    location: '',
    salary: '',
    link: '',
    notes: ''
  });

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const { data } = await applicationAPI.getApplications();
      setApplications(data);
    } catch (error) {
      console.error('Failed to fetch applications', error);
      toast.error('Failed to load your job applications');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    const toastId = toast.loading('Adding opportunity...');
    try {
      const { data } = await applicationAPI.addApplication(formData);
      setApplications([data, ...applications]);
      setShowModal(false);
      resetForm();
      toast.success('Opportunity added successfully!', { id: toastId });
    } catch (error) {
      console.error('Failed to add application', error);
      toast.error('Failed to add application', { id: toastId });
    }
  };

  const updateStatus = async (id, newStatus) => {
    const toastId = toast.loading(`Moving to ${newStatus}...`);
    try {
      const { data } = await applicationAPI.updateApplication(id, { status: newStatus });
      setApplications(applications.map(a => a._id === id ? data : a));
      toast.success('Status updated', { id: toastId });
    } catch (error) {
      console.error('Failed to update status', error);
      toast.error('Failed to update status', { id: toastId });
    }
  };

  const handleDelete = async (id) => {
    const toastId = toast.loading('Removing entry...');
    try {
      await applicationAPI.deleteApplication(id);
      setApplications(applications.filter(a => a._id !== id));
      toast.success('Opportunity removed', { id: toastId });
    } catch (error) {
      console.error('Failed to delete application', error);
      toast.error('Failed to delete application', { id: toastId });
    }
  };

  const resetForm = () => {
    setFormData({
      company: '',
      position: '',
      status: 'Applied',
      location: '',
      salary: '',
      link: '',
      notes: ''
    });
  };

  const filteredApps = applications.filter(app => 
    app.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    app.position.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-full mx-auto space-y-10">
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div>
          <h1 className="text-4xl font-black tracking-tight flex items-center gap-4">
            Pipeline <span className="text-emerald-500">Manager</span>
          </h1>
          <p className="text-slate-400 mt-2 text-lg">Central command for your career opportunities.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="relative group w-full sm:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-emerald-500 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search companies or roles..." 
              className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-12 pr-6 py-3.5 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all font-medium"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
          <button 
            onClick={() => setShowModal(true)}
            className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3.5 rounded-2xl font-black transition-all flex items-center justify-center gap-3 shadow-xl shadow-emerald-500/20 active:scale-[0.98]"
          >
            <PlusCircle size={20} />
            Track New Role
          </button>
        </div>
      </header>

      <div className="flex gap-8 overflow-x-auto pb-10 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
        {COLUMNS.map((column, idx) => (
          <div key={column} className="flex-shrink-0 w-[22rem]">
            <div className="flex items-center justify-between mb-6 px-4">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-2 h-2 rounded-full",
                  column === 'Offer' ? 'bg-emerald-500' :
                  column === 'Rejected' ? 'bg-red-500' :
                  column === 'Interviewing' ? 'bg-blue-500' :
                  'bg-slate-600'
                )} />
                <h3 className="font-black text-xs uppercase tracking-widest text-slate-400">
                  {column}
                </h3>
              </div>
              <span className="text-[10px] font-black px-2.5 py-1 bg-slate-800 rounded-lg text-slate-500 border border-slate-700/50">
                {filteredApps.filter(a => a.status === column).length}
              </span>
            </div>
            
            <div className="space-y-5 min-h-[65vh] bg-slate-900/20 rounded-[2.5rem] p-4 border border-slate-800/50 backdrop-blur-sm">
              <AnimatePresence mode="popLayout">
                {filteredApps
                  .filter(a => a.status === column)
                  .map(app => (
                    <ApplicationCard 
                      key={app._id} 
                      app={app} 
                      onDelete={handleDelete}
                      onStatusChange={updateStatus}
                    />
                  ))
                }
              </AnimatePresence>
              
              {filteredApps.filter(a => a.status === column).length === 0 && (
                <div className="flex flex-col items-center justify-center h-40 opacity-20 border-2 border-dashed border-slate-800 rounded-[2rem]">
                  <Layout size={32} />
                  <p className="text-[10px] font-black uppercase mt-2">Empty Column</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {showModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-slate-900 border border-slate-800 w-full max-w-xl p-10 rounded-[2.5rem] shadow-2xl relative"
            >
              <button 
                onClick={() => setShowModal(false)}
                className="absolute right-8 top-8 p-2 text-slate-500 hover:text-white hover:bg-slate-800 rounded-xl transition-all"
              >
                <X size={20} />
              </button>
              
              <h2 className="text-3xl font-black mb-2">Track New Role</h2>
              <p className="text-slate-500 mb-8">Add the details of your latest career move.</p>
              
              <form onSubmit={handleAdd} className="grid grid-cols-2 gap-6">
                <div className="col-span-2 space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Company Entity</label>
                  <input 
                    type="text" required className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3.5 px-6 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all font-medium" 
                    placeholder="e.g. Google, Tesla, Stripe"
                    value={formData.company}
                    onChange={e => setFormData({...formData, company: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Job Position</label>
                  <input 
                    type="text" required className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3.5 px-6 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all font-medium" 
                    placeholder="e.g. Lead Designer"
                    value={formData.position}
                    onChange={e => setFormData({...formData, position: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Entry Status</label>
                  <select 
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3.5 px-6 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all font-medium appearance-none cursor-pointer"
                    value={formData.status}
                    onChange={e => setFormData({...formData, status: e.target.value})}
                  >
                    {COLUMNS.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Geographic Location</label>
                  <input 
                    type="text" className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3.5 px-6 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all font-medium" 
                    placeholder="e.g. Remote, NYC"
                    value={formData.location}
                    onChange={e => setFormData({...formData, location: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Annual Compensation</label>
                  <input 
                    type="text" className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3.5 px-6 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all font-medium" 
                    placeholder="e.g. $160k - $220k"
                    value={formData.salary}
                    onChange={e => setFormData({...formData, salary: e.target.value})}
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Job Description URL</label>
                  <input 
                    type="url" className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3.5 px-6 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all font-medium" 
                    placeholder="https://careers.google.com/..."
                    value={formData.link}
                    onChange={e => setFormData({...formData, link: e.target.value})}
                  />
                </div>
                <div className="col-span-2 flex gap-4 mt-6">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-4 rounded-2xl font-bold text-slate-400 hover:bg-slate-800 transition-colors">Discard</button>
                  <button type="submit" className="flex-1 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-black shadow-xl shadow-emerald-500/20 active:scale-95 transition-all">Track Opportunity</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ApplicationCard = ({ app, onDelete, onStatusChange }) => {
  const [showOptions, setShowOptions] = useState(false);

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="bg-slate-800/40 border border-slate-700/50 p-6 rounded-[2rem] group relative hover:border-emerald-500/30 hover:bg-slate-800/60 transition-all"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h4 className="font-black text-slate-100 text-lg leading-tight group-hover:text-emerald-400 transition-colors">{app.position}</h4>
          <p className="text-xs font-black text-slate-500 uppercase tracking-widest mt-1">{app.company}</p>
        </div>
        <div className="relative">
          <button 
            onClick={() => setShowOptions(!showOptions)}
            className="p-2 text-slate-600 hover:text-white hover:bg-slate-700 rounded-xl transition-all"
          >
            <MoreHorizontal size={18} />
          </button>
          
          <AnimatePresence>
            {showOptions && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 mt-2 z-20 bg-slate-900 border border-slate-700 p-2 rounded-2xl shadow-2xl min-w-[160px]"
              >
                <div className="p-2 border-b border-slate-800 mb-2">
                  <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Move to</p>
                </div>
                {COLUMNS.filter(c => c !== app.status).map(c => (
                  <button 
                    key={c}
                    onClick={() => { onStatusChange(app._id, c); setShowOptions(false); }}
                    className="w-full text-left px-4 py-2 text-xs font-bold hover:bg-slate-800 rounded-xl transition-colors text-slate-400 hover:text-white"
                  >
                    {c}
                  </button>
                ))}
                <div className="my-2 border-t border-slate-800 pt-2">
                  <button 
                    onClick={() => { onDelete(app._id); setShowOptions(false); }}
                    className="w-full text-left px-4 py-2 text-xs font-bold text-red-400 hover:bg-red-400/10 rounded-xl transition-colors flex items-center gap-2"
                  >
                    <Trash2 size={12} /> Remove
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-4 mb-6">
        {app.location && (
          <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500">
            <MapPin size={12} className="text-emerald-500/50" />
            {app.location}
          </div>
        )}
        {app.salary && (
          <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500">
            <DollarSign size={12} className="text-emerald-500/50" />
            {app.salary}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-700/30">
        <div className="flex items-center gap-2 text-[10px] font-black text-slate-600 uppercase tracking-widest">
          <Calendar size={12} />
          {new Date(app.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
        </div>
        
        {app.link && (
          <a 
            href={app.link} target="_blank" rel="noreferrer"
            className="flex items-center gap-2 text-[10px] font-black text-emerald-500 hover:text-emerald-400 transition-colors uppercase tracking-widest bg-emerald-500/5 px-3 py-1.5 rounded-lg border border-emerald-500/10"
          >
            <Link2 size={12} />
            Job Link
          </a>
        )}
      </div>
    </motion.div>
  );
};

export default JobTracker;

