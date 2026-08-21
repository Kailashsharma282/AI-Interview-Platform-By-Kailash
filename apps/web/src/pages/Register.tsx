import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { useRegister } from '../api/queries';
import { Mail, Lock, Eye, EyeOff, User, Briefcase, ArrowRight } from 'lucide-react';
import { AnimatedStars, GlowingIDCard, FeatureCards, StatsRow } from '../components/AuthLayoutElements';

export function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', target_role: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const login = useAuthStore(state => state.login);
  const { mutate: registerMutate, isPending: isLoading } = useRegister();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    registerMutate(formData, {
      onSuccess: (data) => {
        login(data.access_token, data.refresh_token);
        navigate('/dashboard');
      },
      onError: (err: any) => {
        setError(err.response?.data?.message || 'Failed to create account');
      }
    });
  };

  return (
    <div className="flex-1 w-full bg-slate-50 dark:bg-[#05050A] text-slate-900 dark:text-white overflow-hidden relative flex flex-col min-h-[calc(100vh-80px)] font-sans transition-colors duration-300">
      
      <AnimatedStars />
      <div className="absolute top-[20%] -left-[10%] w-[800px] h-[800px] bg-blue-400/20 dark:bg-[#1d4ed8]/15 rounded-full blur-[150px] pointer-events-none transition-colors duration-300" />
      <div className="absolute bottom-[20%] -right-[10%] w-[600px] h-[600px] bg-purple-400/20 dark:bg-[#7e22ce]/15 rounded-full blur-[150px] pointer-events-none transition-colors duration-300" />
      
      <div className="flex-1 flex items-center justify-center p-6 py-12 w-full max-w-[1500px] mx-auto z-10">
        <div className="grid lg:grid-cols-[1fr_auto_1fr] gap-12 xl:gap-24 items-center w-full">
          
          {/* Left Column */}
          <div className="hidden lg:flex flex-col items-start pl-4 xl:pl-8">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[52px] xl:text-[64px] font-extrabold mb-4 leading-[1.1] tracking-tight"
            >
              Start your<br />
              <span className="text-purple-600 dark:text-[#c084fc] drop-shadow-md dark:drop-shadow-[0_0_20px_rgba(192,132,252,0.5)] transition-all duration-300">journey! 🚀</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-slate-600 dark:text-slate-400 text-[16px] mb-12 max-w-[320px] leading-relaxed transition-colors duration-300"
            >
              Join thousands of others mastering their interviews with AI.
            </motion.p>
            <div className="ml-6">
              <GlowingIDCard />
            </div>
          </div>

          {/* Center Column: Register Form Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-[460px] bg-white/95 dark:bg-[#060810]/95 backdrop-blur-3xl border border-slate-200 dark:border-blue-500/20 rounded-[32px] p-10 pb-12 shadow-2xl dark:shadow-[0_40px_100px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.05)] relative transition-colors duration-300 mx-auto"
          >
            {/* Top Glowing User Icon */}
            <div className="absolute -top-8 left-1/2 -translate-x-1/2">
               <div className="w-16 h-16 rounded-full border-[1.5px] border-blue-400 dark:border-[#3b82f6] bg-white dark:bg-[#060810] flex items-center justify-center shadow-lg dark:shadow-[0_0_30px_rgba(59,130,246,0.3),inset_0_0_15px_rgba(59,130,246,0.2)] z-10 relative transition-colors duration-300">
                 <User className="w-6 h-6 text-blue-500 dark:text-[#60a5fa] drop-shadow-sm dark:drop-shadow-[0_0_5px_rgba(96,165,250,0.8)]" />
               </div>
               <div className="absolute -inset-[6px] border-[1.5px] border-dashed border-blue-300 dark:border-[#1e3a8a] rounded-full animate-[spin_20s_linear_infinite] transition-colors duration-300 opacity-70" />
            </div>

            <div className="text-center mt-6 mb-8">
              <h2 className="text-[28px] font-bold mb-2 text-slate-900 dark:text-white transition-colors duration-300 tracking-tight">Create Account</h2>
              <p className="text-slate-500 dark:text-slate-400 text-[14px] transition-colors duration-300">Start your journey to interview mastery</p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-500/50 text-red-600 dark:text-red-300 rounded-2xl flex items-center gap-2 text-sm transition-colors duration-300">
                <p>{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className="h-[18px] w-[18px] text-slate-400 dark:text-slate-500 group-focus-within:text-blue-500 dark:group-focus-within:text-blue-400 transition-colors duration-300" />
                  </div>
                  <input 
                    type="text" 
                    className="w-full bg-slate-50 dark:bg-[#090C15] border border-slate-200 dark:border-slate-800 rounded-2xl pl-12 pr-4 py-3.5 text-[15px] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:focus:ring-[#3b82f6] focus:border-blue-500 dark:focus:border-[#3b82f6] transition-colors shadow-inner dark:shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-[18px] w-[18px] text-slate-400 dark:text-slate-500 group-focus-within:text-blue-500 dark:group-focus-within:text-blue-400 transition-colors duration-300" />
                  </div>
                  <input 
                    type="email" 
                    className="w-full bg-slate-50 dark:bg-[#090C15] border border-slate-200 dark:border-slate-800 rounded-2xl pl-12 pr-4 py-3.5 text-[15px] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:focus:ring-[#3b82f6] focus:border-blue-500 dark:focus:border-[#3b82f6] transition-colors shadow-inner dark:shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    required
                  />
                </div>
              </div>
              
              <div>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Briefcase className="h-[18px] w-[18px] text-slate-400 dark:text-slate-500 group-focus-within:text-blue-500 dark:group-focus-within:text-blue-400 transition-colors duration-300" />
                  </div>
                  <input 
                    type="text" 
                    className="w-full bg-slate-50 dark:bg-[#090C15] border border-slate-200 dark:border-slate-800 rounded-2xl pl-12 pr-4 py-3.5 text-[15px] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:focus:ring-[#3b82f6] focus:border-blue-500 dark:focus:border-[#3b82f6] transition-colors shadow-inner dark:shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]"
                    placeholder="Target Role (e.g. Backend Engineer)"
                    value={formData.target_role}
                    onChange={e => setFormData({...formData, target_role: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-[18px] w-[18px] text-slate-400 dark:text-slate-500 group-focus-within:text-blue-500 dark:group-focus-within:text-blue-400 transition-colors duration-300" />
                  </div>
                  <input 
                    type={showPassword ? "text" : "password"} 
                    className="w-full bg-slate-50 dark:bg-[#090C15] border border-slate-200 dark:border-slate-800 rounded-2xl pl-12 pr-12 py-3.5 text-[15px] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:focus:ring-[#3b82f6] focus:border-blue-500 dark:focus:border-[#3b82f6] transition-colors shadow-inner dark:shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]"
                    placeholder="Password"
                    value={formData.password}
                    onChange={e => setFormData({...formData, password: e.target.value})}
                    required
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isLoading} 
                className="w-full mt-4 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 dark:from-[#3b82f6] dark:to-[#a855f7] hover:from-blue-500 hover:to-purple-500 dark:hover:from-[#60a5fa] dark:hover:to-[#c084fc] text-white font-bold text-[16px] flex items-center justify-center gap-2 shadow-lg dark:shadow-[0_0_30px_rgba(168,85,247,0.3)] transition-all active:scale-[0.98] disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>Create Account <ArrowRight className="w-5 h-5" /></>
                )}
              </button>
            </form>

            <div className="mt-8 relative flex items-center justify-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200 dark:border-slate-800 transition-colors duration-300"></div>
              </div>
              <span className="relative px-4 text-[12px] text-slate-500 bg-white dark:bg-[#060810] transition-colors duration-300">or continue with</span>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4">
              <button onClick={() => window.location.href = `${import.meta.env.VITE_API_URL || 'http://localhost:3000/api'}/auth/google`} type="button" className="py-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0A0D15] hover:bg-slate-50 dark:hover:bg-slate-800/80 flex items-center justify-center transition-colors duration-300 shadow-sm dark:shadow-none">
                 <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/><path fill="none" d="M1 1h22v22H1z"/></svg>
              </button>
              <button onClick={() => window.location.href = `${import.meta.env.VITE_API_URL || 'http://localhost:3000/api'}/auth/github`} type="button" className="py-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0A0D15] hover:bg-slate-50 dark:hover:bg-slate-800/80 flex items-center justify-center text-slate-700 dark:text-white transition-colors duration-300 shadow-sm dark:shadow-none">
                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/></svg>
              </button>
              <button onClick={() => window.location.href = `${import.meta.env.VITE_API_URL || 'http://localhost:3000/api'}/auth/linkedin`} type="button" className="py-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0A0D15] hover:bg-slate-50 dark:hover:bg-slate-800/80 flex items-center justify-center transition-colors duration-300 shadow-sm dark:shadow-none">
                 <svg className="w-5 h-5 text-[#0A66C2]" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </button>
            </div>

            <p className="text-center mt-8 text-[14px] text-slate-500 dark:text-slate-400 transition-colors duration-300">
              Already have an account? <Link to="/login" className="text-blue-600 dark:text-[#3b82f6] hover:text-blue-500 dark:hover:text-[#60a5fa] hover:underline font-medium transition-colors">Sign In here</Link>
            </p>
          </motion.div>

          {/* Right Column */}
          <div className="hidden xl:flex flex-col items-end w-full relative pr-8">
            <FeatureCards />
          </div>
          
        </div>
      </div>
      
      <StatsRow />
    </div>
  );
}
