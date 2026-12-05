import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, User, Loader2 } from 'lucide-react';
import { aiAPI } from '../services/api';

const QuickAction = ({ label, onClick }) => (
  <button 
    onClick={onClick}
    className="whitespace-nowrap px-3 py-1.5 bg-white dark:bg-slate-800 rounded-lg text-[10px] font-bold uppercase tracking-wider border border-slate-200 dark:border-slate-700 hover:border-primary-500 transition-colors shadow-sm"
  >
    {label}
  </button>
);

const ChatAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hi there! I am your Career Copilot. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const { data } = await aiAPI.chat(
        [...messages, userMessage].map(m => ({ role: m.role, content: m.content }))
      );
      setMessages(prev => [...prev, data.message]);
    } catch (error) {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'Sorry, I encountered an error. Please try again later.' 
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary-600 text-white rounded-full flex items-center justify-center shadow-2xl z-[100] border-4 border-white dark:border-slate-900"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-24 right-6 w-[400px] max-w-[calc(100vw-48px)] h-[600px] max-h-[calc(100vh-120px)] glass-card flex flex-col z-[100] p-0 overflow-hidden border-slate-200/50 dark:border-slate-800/50"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary-600 to-blue-600 p-6 text-white flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-inner">
                  <Bot size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Career Copilot</h3>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                    <p className="text-[10px] text-primary-100 uppercase font-bold tracking-widest">AI Agent Online</p>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1 rounded-lg transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Quick Actions Bar */}
            <div className="flex gap-2 p-3 bg-slate-100 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800 overflow-x-auto no-scrollbar">
              <QuickAction label="Fix Resume" onClick={() => setInput('How can I improve my resume?')} />
              <QuickAction label="Interview Prep" onClick={() => setInput('Give me some interview tips')} />
              <QuickAction label="Career Path" onClick={() => setInput('Help me plan my career')} />
            </div>

            {/* Messages */}
            <div className="flex-grow overflow-y-auto p-6 space-y-6 bg-slate-50/50 dark:bg-[#030712]">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex space-x-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center mt-1 shadow-sm ${
                      msg.role === 'user' ? 'bg-primary-600 text-white' : 'bg-slate-200 dark:bg-slate-800'
                    }`}>
                      {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                    </div>
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                      msg.role === 'user' 
                        ? 'bg-primary-600 text-white rounded-tr-none' 
                        : 'bg-white dark:bg-slate-800 rounded-tl-none border border-slate-200/50 dark:border-slate-700/50 text-slate-800 dark:text-slate-200'
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="flex space-x-3 items-center bg-white dark:bg-slate-800 p-4 rounded-2xl rounded-tl-none border border-slate-200/50 dark:border-slate-700/50 shadow-sm">
                    <div className="flex gap-1">
                      <span className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-bounce" />
                      <span className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-bounce delay-100" />
                      <span className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-bounce delay-200" />
                    </div>
                    <span className="text-xs text-slate-500 font-medium">Analyzing your request...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-white dark:bg-[#030712] border-t border-slate-200 dark:border-slate-800">
              <form onSubmit={handleSend} className="relative">
                <input
                  type="text"
                  placeholder="Ask your copilot anything..."
                  className="w-full pl-5 pr-12 py-4 bg-slate-100 dark:bg-slate-900 border-none rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none text-sm transition-all shadow-inner"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={loading}
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary-600 text-white rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                >
                  <Send size={18} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatAssistant;
