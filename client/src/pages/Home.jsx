import { motion } from 'framer-motion';
import { 
  FileText, 
  Search, 
  MessageSquare, 
  Map, 
  CheckCircle, 
  ArrowRight, 
  Zap, 
  BarChart3, 
  ShieldCheck 
} from 'lucide-react';
import { Link } from 'react-router-dom';

const FeatureCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    className="glass-card flex flex-col items-start"
  >
    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center text-primary-600 mb-6">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
      {description}
    </p>
  </motion.div>
);

const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-48">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-[128px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[128px] animate-pulse delay-700" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 text-sm font-bold mb-8">
              ✨ The future of career growth is here
            </span>
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-8">
              Your AI-Powered <br />
              <span className="gradient-text">Career Copilot</span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed">
              Navigate your professional journey with confidence. Build ATS-ready resumes, practice interviews with AI, and track your path to the dream job.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link to="/register" className="btn-primary text-lg px-8 py-4 flex items-center space-x-2">
                <span>Start for Free</span>
                <ArrowRight size={20} />
              </Link>
              <Link to="/#features" className="btn-secondary text-lg px-8 py-4">
                Explore Features
              </Link>
            </div>
          </motion.div>

          {/* Hero Image Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-20 relative mx-auto max-w-5xl"
          >
            <div className="glass rounded-3xl overflow-hidden shadow-2xl border-slate-200/20 dark:border-slate-800/20">
              <div className="h-12 bg-slate-100/50 dark:bg-slate-800/50 border-b border-slate-200/20 dark:border-slate-800/20 flex items-center px-4 space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="aspect-[16/9] bg-white dark:bg-[#030712] p-8 flex items-center justify-center">
                 <div className="w-full h-full rounded-2xl bg-slate-50 dark:bg-slate-900/50 flex flex-col p-6 animate-pulse">
                    <div className="flex justify-between mb-8">
                        <div className="w-48 h-8 bg-slate-200 dark:bg-slate-800 rounded-lg" />
                        <div className="w-32 h-8 bg-primary-500/20 rounded-lg" />
                    </div>
                    <div className="grid grid-cols-3 gap-6 mb-8">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="h-32 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
                        ))}
                    </div>
                    <div className="h-full bg-slate-200 dark:bg-slate-800 rounded-2xl" />
                 </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-slate-50/50 dark:bg-slate-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">Powerful AI Features</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg">
              Everything you need to land your next big role, powered by state-of-the-art AI models.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={FileText}
              title="AI Resume Builder"
              description="Create professional, ATS-friendly resumes in minutes with AI-generated bullet points and styling."
              delay={0.1}
            />
            <FeatureCard 
              icon={Search}
              title="Resume Analyzer"
              description="Get instant feedback and ATS scores. Identify skill gaps and optimize for specific job descriptions."
              delay={0.2}
            />
            <FeatureCard 
              icon={MessageSquare}
              title="Mock Interviews"
              description="Practice with our cinematic AI interviewer. Get real-time scores and improvement suggestions."
              delay={0.3}
            />
            <FeatureCard 
              icon={Map}
              title="Career Roadmaps"
              description="Don't just guess your next step. Get a personalized learning path tailored to your goals."
              delay={0.4}
            />
            <FeatureCard 
              icon={Zap}
              title="Skill Gap Analysis"
              description="Know exactly what you need to learn to qualify for your dream roles at top tech companies."
              delay={0.5}
            />
            <FeatureCard 
              icon={CheckCircle}
              title="Application Tracker"
              description="Manage your job hunt with a premium Kanban board. Stay organized and never miss a follow-up."
              delay={0.6}
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">95%</div>
              <div className="text-slate-500 dark:text-slate-400">ATS Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">10k+</div>
              <div className="text-slate-500 dark:text-slate-400">Resumes Generated</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">80%</div>
              <div className="text-slate-500 dark:text-slate-400">Interview Improvement</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">24/7</div>
              <div className="text-slate-500 dark:text-slate-400">AI Career Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass rounded-[3rem] p-12 lg:p-20 relative overflow-hidden text-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-[80px]" />
            <h2 className="text-4xl lg:text-6xl font-bold mb-8">Ready to accelerate your career?</h2>
            <p className="text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-12">
              Join thousands of professionals who are using Career Copilot to land their dream jobs.
            </p>
            <Link to="/register" className="btn-primary text-xl px-12 py-5 inline-flex items-center space-x-2">
              <span>Get Started Now</span>
              <ArrowRight size={24} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
