import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { useLogin } from '../api/queries';
import { Mail, Lock, Eye, EyeOff, Shield, Target, Activity, Trophy, Rocket, Star, Check, ArrowRight } from 'lucide-react';

function AnimatedStars() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
       <div className="absolute w-full h-full opacity-40 dark:opacity-60">
          <svg width="100%" height="100%">
             <pattern id="stars" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
                <circle fill="currentColor" className="text-slate-300 dark:text-blue-200 animate-[pulse_3s_ease-in-out_infinite]" cx="10" cy="10" r="1.5" />
                <circle fill="currentColor" className="text-slate-400 dark:text-purple-200 animate-[pulse_4s_ease-in-out_infinite_1s]" cx="60" cy="40" r="1" />
                <circle fill="currentColor" className="text-slate-300 dark:text-blue-100 animate-[pulse_2.5s_ease-in-out_infinite_0.5s]" cx="30" cy="80" r="2" />
                <circle fill="currentColor" className="text-slate-400 dark:text-purple-300 animate-[pulse_5s_ease-in-out_infinite_2s]" cx="90" cy="90" r="1.5" />
                <circle fill="currentColor" className="text-slate-300 dark:text-blue-200 animate-[pulse_6s_ease-in-out_infinite_3s]" cx="110" cy="20" r="1" />
             </pattern>
             <rect x="0" y="0" width="100%" height="100%" fill="url(#stars)" />
          </svg>
       </div>
    </div>
  );
}

function GlowingIDCard() {
  return (
    <div className="relative w-[360px] h-[360px] flex flex-col items-center justify-center mt-12 pl-8" style={{ perspective: '1500px' }}>
      
      {/* Floating Card */}
      <motion.div 
        animate={{ y: [-8, 8, -8] }} 
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="relative z-10 w-full flex justify-center"
        style={{ transformStyle: 'preserve-3d', transform: 'rotateX(12deg) rotateY(25deg) rotateZ(-2deg)' }}
      >
        {/* The Card (Neon style) */}
        <div className="w-[280px] h-[170px] bg-white/70 dark:bg-[#060913]/90 backdrop-blur-md border-[2px] border-blue-400 dark:border-[#3b82f6] rounded-2xl shadow-xl dark:shadow-[0_0_50px_rgba(59,130,246,0.3),inset_0_0_20px_rgba(59,130,246,0.2)] p-6 flex relative transition-colors duration-300">
           
           {/* Inner Border Glow */}
           <div className="absolute inset-2 border border-blue-400/40 dark:border-[#3b82f6]/40 rounded-lg pointer-events-none" />

           {/* ID Photo Area */}
           <div className="w-16 h-[85px] border-[2px] border-blue-400 dark:border-[#3b82f6] rounded-xl flex flex-col items-center justify-end p-1.5 mr-6 shadow-sm dark:shadow-[0_0_20px_rgba(59,130,246,0.4),inset_0_0_15px_rgba(59,130,246,0.4)] bg-blue-50/50 dark:bg-[#0A1229]/50 transition-colors duration-300">
             <div className="w-6 h-6 border-[2px] border-blue-400 dark:border-[#3b82f6] rounded-full mb-1 shadow-sm dark:shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
             <div className="w-10 h-6 border-[2px] border-blue-400 dark:border-[#3b82f6] rounded-t-xl border-b-0 shadow-sm dark:shadow-[0_-5px_10px_rgba(59,130,246,0.6)]" />
           </div>
           
           {/* Lines */}
           <div className="flex-1 flex flex-col justify-center gap-3.5">
             <div className="w-full h-[3px] bg-blue-500 dark:bg-[#3b82f6] rounded-full shadow-sm dark:shadow-[0_0_8px_rgba(59,130,246,1)]" />
             <div className="w-full h-[3px] bg-blue-500 dark:bg-[#3b82f6] rounded-full shadow-sm dark:shadow-[0_0_8px_rgba(59,130,246,1)]" />
             <div className="w-2/3 h-[3px] bg-blue-500 dark:bg-[#3b82f6] rounded-full shadow-sm dark:shadow-[0_0_8px_rgba(59,130,246,1)]" />
           </div>
        </div>
        
        {/* Floating Shield */}
        <motion.div 
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4, delay: 0.5, ease: "easeInOut" }}
          className="absolute -bottom-8 -right-6 w-[100px] h-[110px] z-20"
          style={{ transform: 'translateZ(30px)' }}
        >
          <div className="w-full h-full bg-white/90 dark:bg-[#060B19]/90 backdrop-blur-xl border-[3px] border-cyan-400 shadow-lg dark:shadow-[0_0_30px_rgba(34,211,238,0.5),inset_0_0_20px_rgba(34,211,238,0.4)] flex items-center justify-center p-2 transition-colors duration-300" style={{ clipPath: 'polygon(50% 0%, 100% 15%, 100% 70%, 50% 100%, 0% 70%, 0% 15%)', borderRadius: '8px' }}>
             <Check className="w-14 h-14 text-cyan-500 dark:text-[#22d3ee] drop-shadow-sm dark:drop-shadow-[0_0_10px_rgba(34,211,238,0.8)] mt-2" strokeWidth={4} />
          </div>
        </motion.div>
      </motion.div>
      
      {/* Pedestal Base */}
      <div className="absolute -bottom-2 w-[400px] h-[120px] bg-[radial-gradient(ellipse_at_center,_#93c5fd_0%,_#d8b4fe_40%,_transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,_#2563eb_0%,_#7e22ce_40%,_transparent_70%)] rounded-[100%] shadow-[0_20px_50px_rgba(168,85,247,0.3)] dark:shadow-[0_15px_80px_rgba(126,34,206,0.6)] border border-purple-300/40 dark:border-purple-500/20 opacity-90 transition-colors duration-300" style={{ transform: 'rotateX(75deg) rotateZ(5deg)', transformStyle: 'preserve-3d' }}>
         {/* Concentric glowing rings */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[90px] border-[2px] border-purple-400/40 dark:border-purple-400/30 rounded-[100%] shadow-[0_0_15px_rgba(168,85,247,0.3)] dark:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-colors duration-300" />
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[60px] border-[3px] border-blue-400 dark:border-[#3b82f6]/80 rounded-[100%] shadow-[0_0_20px_rgba(59,130,246,0.4)] dark:shadow-[0_0_30px_rgba(59,130,246,0.7)] transition-colors duration-300" />
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100px] h-[25px] bg-cyan-400 dark:bg-[#22d3ee] rounded-[100%] blur-[12px] shadow-[0_0_30px_rgba(34,211,238,0.6)] dark:shadow-[0_0_50px_rgba(34,211,238,0.9)] transition-colors duration-300" />
      </div>
    </div>
  )
}

function FeatureCards() {
  return (
    <div className="relative w-full h-[450px] flex flex-col justify-between items-end py-4">
      {/* Dotted path connecting cards */}
      <svg className="absolute top-[10%] right-[145px] w-[140px] h-[80%] -z-10 pointer-events-none" viewBox="0 0 140 400" preserveAspectRatio="none">
         <path d="M120,0 C120,80 20,120 20,200 C20,280 100,320 100,400" fill="none" className="stroke-purple-300 dark:stroke-purple-600/40" strokeWidth="2" strokeDasharray="4,6" />
      </svg>

      {/* Card 1: Smart & Adaptive */}
      <motion.div animate={{ y: [-3, 3, -3] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} className="w-[320px] bg-white/90 dark:bg-[#0A0D14]/90 backdrop-blur-xl border border-slate-200 dark:border-slate-800/80 rounded-[20px] p-4 flex items-center gap-4 shadow-xl dark:shadow-[0_15px_40px_rgba(0,0,0,0.6)] z-10 mr-0">
        <div className="w-14 h-14 rounded-2xl bg-purple-100 dark:bg-[#2e1065] flex-shrink-0 flex items-center justify-center border border-purple-200 dark:border-[#a855f7]/30 shadow-sm dark:shadow-[0_0_20px_rgba(168,85,247,0.15)]">
           <Target className="w-7 h-7 text-purple-600 dark:text-[#d8b4fe]" />
        </div>
        <div>
          <h4 className="text-[14px] font-bold text-slate-900 dark:text-slate-100 mb-1">Smart & Adaptive</h4>
          <p className="text-[12px] text-slate-500 dark:text-slate-400 leading-snug">AI tailors questions to your experience and skills.</p>
        </div>
      </motion.div>

      {/* Card 2: Real-time Voice */}
      <motion.div animate={{ y: [3, -3, 3] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }} className="w-[320px] bg-white/90 dark:bg-[#0A0D14]/90 backdrop-blur-xl border border-slate-200 dark:border-slate-800/80 rounded-[20px] p-4 flex items-center gap-4 shadow-xl dark:shadow-[0_15px_40px_rgba(0,0,0,0.6)] z-10 mr-20">
        <div className="w-14 h-14 rounded-2xl bg-blue-100 dark:bg-[#1e3a8a]/50 flex-shrink-0 flex items-center justify-center border border-blue-200 dark:border-[#3b82f6]/30 shadow-sm dark:shadow-[0_0_20px_rgba(59,130,246,0.15)]">
           <Activity className="w-7 h-7 text-blue-600 dark:text-[#93c5fd]" />
        </div>
        <div>
          <h4 className="text-[14px] font-bold text-slate-900 dark:text-slate-100 mb-1">Real-time Voice</h4>
          <p className="text-[12px] text-slate-500 dark:text-slate-400 leading-snug">Practice with real-time voice interaction powered by AI.</p>
        </div>
      </motion.div>

      {/* Card 3: Actionable Feedback */}
      <motion.div animate={{ y: [-3, 3, -3] }} transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }} className="w-[320px] bg-white/90 dark:bg-[#0A0D14]/90 backdrop-blur-xl border border-slate-200 dark:border-slate-800/80 rounded-[20px] p-4 flex items-center gap-4 shadow-xl dark:shadow-[0_15px_40px_rgba(0,0,0,0.6)] z-10 mr-6">
        <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-[#064e3b]/60 flex-shrink-0 flex items-center justify-center border border-emerald-200 dark:border-[#10b981]/30 shadow-sm dark:shadow-[0_0_20px_rgba(16,185,129,0.15)]">
           <Activity className="w-7 h-7 text-emerald-600 dark:text-[#6ee7b7]" />
        </div>
        <div>
          <h4 className="text-[14px] font-bold text-slate-900 dark:text-slate-100 mb-1">Actionable Feedback</h4>
          <p className="text-[12px] text-slate-500 dark:text-slate-400 leading-snug">Get detailed feedback to improve and ace your interviews.</p>
        </div>
      </motion.div>
    </div>
  )
}

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const login = useAuthStore(state => state.login);
  const { mutate: loginMutate, isPending: isLoading } = useLogin();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    loginMutate({ email, password }, {
      onSuccess: (data) => {
        login(data.access_token);
        navigate('/dashboard');
      },
      onError: (err: any) => {
        setError(err.response?.data?.message || 'Invalid credentials');
      }
    });
  };

  return (
    <div className="flex-1 w-full bg-slate-50 dark:bg-[#05050A] text-slate-900 dark:text-white overflow-hidden relative flex flex-col min-h-[calc(100vh-80px)] font-sans transition-colors duration-300">
      
      {/* Background Animated Stars & Gradients */}
      <AnimatedStars />
      <div className="absolute top-[20%] -left-[10%] w-[800px] h-[800px] bg-blue-400/20 dark:bg-[#1d4ed8]/15 rounded-full blur-[150px] pointer-events-none transition-colors duration-300" />
      <div className="absolute bottom-[20%] -right-[10%] w-[600px] h-[600px] bg-purple-400/20 dark:bg-[#7e22ce]/15 rounded-full blur-[150px] pointer-events-none transition-colors duration-300" />
      
      {/* Main Content Area */}
      <div className="flex-1 flex items-center justify-center p-6 py-12 w-full max-w-[1500px] mx-auto z-10">
        <div className="grid lg:grid-cols-[1fr_auto_1fr] gap-12 xl:gap-24 items-center w-full">
          
          {/* Left Column: Welcome & 3D ID Card */}
          <div className="hidden lg:flex flex-col items-start pl-4 xl:pl-8">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[52px] xl:text-[64px] font-extrabold mb-4 leading-[1.1] tracking-tight"
            >
              Welcome back,<br />
              <span className="text-purple-600 dark:text-[#c084fc] drop-shadow-md dark:drop-shadow-[0_0_20px_rgba(192,132,252,0.5)] transition-all duration-300">champ! 👋</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-slate-600 dark:text-slate-400 text-[16px] mb-12 max-w-[320px] leading-relaxed transition-colors duration-300"
            >
              Sign in to continue your AI-powered interview preparation journey.
            </motion.p>
            <div className="ml-6">
              <GlowingIDCard />
            </div>
          </div>

          {/* Center Column: Login Form Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-[460px] bg-white/95 dark:bg-[#060810]/95 backdrop-blur-3xl border border-slate-200 dark:border-blue-500/20 rounded-[32px] p-10 pb-12 shadow-2xl dark:shadow-[0_40px_100px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.05)] relative transition-colors duration-300 mx-auto"
          >
            {/* Top Glowing Lock Icon */}
            <div className="absolute -top-8 left-1/2 -translate-x-1/2">
               <div className="w-16 h-16 rounded-full border-[1.5px] border-blue-400 dark:border-[#3b82f6] bg-white dark:bg-[#060810] flex items-center justify-center shadow-lg dark:shadow-[0_0_30px_rgba(59,130,246,0.3),inset_0_0_15px_rgba(59,130,246,0.2)] z-10 relative transition-colors duration-300">
                 <Lock className="w-6 h-6 text-blue-500 dark:text-[#60a5fa] drop-shadow-sm dark:drop-shadow-[0_0_5px_rgba(96,165,250,0.8)]" />
               </div>
               {/* Dashed outer ring */}
               <div className="absolute -inset-[6px] border-[1.5px] border-dashed border-blue-300 dark:border-[#1e3a8a] rounded-full animate-[spin_20s_linear_infinite] transition-colors duration-300 opacity-70" />
            </div>

            <div className="text-center mt-6 mb-10">
              <h2 className="text-[28px] font-bold mb-2 text-slate-900 dark:text-white transition-colors duration-300 tracking-tight">Welcome Back</h2>
              <p className="text-slate-500 dark:text-slate-400 text-[14px] transition-colors duration-300">Sign in to continue your interview prep</p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-500/50 text-red-600 dark:text-red-300 rounded-2xl flex items-center gap-2 text-sm transition-colors duration-300">
                <p>{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-[13px] font-semibold text-slate-700 dark:text-slate-300 mb-2.5 ml-1 transition-colors duration-300">Email</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-[18px] w-[18px] text-slate-400 dark:text-slate-500 group-focus-within:text-blue-500 dark:group-focus-within:text-blue-400 transition-colors duration-300" />
                  </div>
                  <input 
                    type="email" 
                    className="w-full bg-slate-50 dark:bg-[#090C15] border border-slate-200 dark:border-slate-800 rounded-2xl pl-12 pr-4 py-4 text-[15px] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:focus:ring-[#3b82f6] focus:border-blue-500 dark:focus:border-[#3b82f6] transition-colors shadow-inner dark:shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]"
                    placeholder="you@example.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-slate-700 dark:text-slate-300 mb-2.5 ml-1 transition-colors duration-300">Password</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-[18px] w-[18px] text-slate-400 dark:text-slate-500 group-focus-within:text-blue-500 dark:group-focus-within:text-blue-400 transition-colors duration-300" />
                  </div>
                  <input 
                    type={showPassword ? "text" : "password"} 
                    className="w-full bg-slate-50 dark:bg-[#090C15] border border-slate-200 dark:border-slate-800 rounded-2xl pl-12 pr-12 py-4 text-[15px] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:focus:ring-[#3b82f6] focus:border-blue-500 dark:focus:border-[#3b82f6] transition-colors shadow-inner dark:shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]"
                    placeholder="••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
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
              
              <div className="flex items-center justify-between text-[13px] pt-1">
                <label className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300 cursor-pointer transition-colors duration-300 font-medium">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0D1222] text-blue-500 dark:text-[#3b82f6] focus:ring-0 focus:ring-offset-0 transition-colors duration-300" />
                  Remember me
                </label>
                <a href="#" className="text-blue-600 dark:text-[#3b82f6] hover:text-blue-500 dark:hover:text-[#60a5fa] transition-colors font-medium">Forgot Password?</a>
              </div>

              <button 
                type="submit" 
                disabled={isLoading} 
                className="w-full mt-6 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 dark:from-[#3b82f6] dark:to-[#a855f7] hover:from-blue-500 hover:to-purple-500 dark:hover:from-[#60a5fa] dark:hover:to-[#c084fc] text-white font-bold text-[16px] flex items-center justify-center gap-2 shadow-lg dark:shadow-[0_0_30px_rgba(168,85,247,0.3)] transition-all active:scale-[0.98] disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>Sign In <ArrowRight className="w-5 h-5" /></>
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
              <button type="button" className="py-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0A0D15] hover:bg-slate-50 dark:hover:bg-slate-800/80 flex items-center justify-center transition-colors duration-300 shadow-sm dark:shadow-none">
                 <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/><path fill="none" d="M1 1h22v22H1z"/></svg>
              </button>
              <button type="button" className="py-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0A0D15] hover:bg-slate-50 dark:hover:bg-slate-800/80 flex items-center justify-center text-slate-700 dark:text-white transition-colors duration-300 shadow-sm dark:shadow-none">
                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/></svg>
              </button>
              <button type="button" className="py-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0A0D15] hover:bg-slate-50 dark:hover:bg-slate-800/80 flex items-center justify-center transition-colors duration-300 shadow-sm dark:shadow-none">
                 <svg className="w-5 h-5 text-[#0A66C2]" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </button>
            </div>

            <p className="text-center mt-8 text-[14px] text-slate-500 dark:text-slate-400 transition-colors duration-300">
              Don't have an account? <Link to="/register" className="text-blue-600 dark:text-[#3b82f6] hover:text-blue-500 dark:hover:text-[#60a5fa] hover:underline font-medium transition-colors">Register here</Link>
            </p>
          </motion.div>

          {/* Right Column: Feature Cards */}
          <div className="hidden xl:flex flex-col items-end w-full relative pr-8">
            <FeatureCards />
          </div>
          
        </div>
      </div>
      
      {/* Bottom Stats Row */}
      <div className="w-full px-6 pb-8 z-10 hidden md:block mt-auto">
        <div className="max-w-[1400px] mx-auto bg-white/90 dark:bg-[#070A12]/90 backdrop-blur-2xl border border-slate-200 dark:border-slate-800/80 rounded-3xl p-6 flex justify-between items-center shadow-2xl dark:shadow-[0_20px_60px_rgba(0,0,0,0.8)] transition-colors duration-300">
           {/* Stat 1 */}
           <div className="flex items-center gap-5 px-8 flex-1 border-r border-slate-200 dark:border-slate-800/80 transition-colors duration-300">
             <div className="w-14 h-14 rounded-full bg-purple-100 dark:bg-[#2e1065]/60 border border-purple-200 dark:border-[#a855f7]/30 flex items-center justify-center shadow-sm dark:shadow-[0_0_20px_rgba(168,85,247,0.15)] transition-colors duration-300">
                <Shield className="w-7 h-7 text-purple-600 dark:text-[#d8b4fe]" />
             </div>
             <div>
               <div className="text-[12px] text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1 transition-colors duration-300 font-medium">Trusted by</div>
               <div className="text-[28px] font-extrabold text-slate-900 dark:text-white leading-none mb-1 transition-colors duration-300">10,000+</div>
               <div className="text-[13px] text-slate-500 leading-none transition-colors duration-300">learners worldwide</div>
             </div>
           </div>
           
           {/* Stat 2 */}
           <div className="flex items-center gap-5 px-8 flex-1 border-r border-slate-200 dark:border-slate-800/80 transition-colors duration-300">
             <div className="w-14 h-14 rounded-full bg-blue-100 dark:bg-[#1e3a8a]/50 border border-blue-200 dark:border-[#3b82f6]/30 flex items-center justify-center shadow-sm dark:shadow-[0_0_20px_rgba(59,130,246,0.15)] transition-colors duration-300">
                <Trophy className="w-7 h-7 text-blue-600 dark:text-[#93c5fd]" />
             </div>
             <div>
               <div className="text-[28px] font-extrabold text-blue-600 dark:text-[#60a5fa] leading-none mb-1 transition-colors duration-300">95%</div>
               <div className="text-[12px] text-slate-500 dark:text-slate-400 uppercase tracking-widest transition-colors duration-300 font-medium mt-1">success rate</div>
             </div>
           </div>

           {/* Stat 3 */}
           <div className="flex items-center gap-5 px-8 flex-1 border-r border-slate-200 dark:border-slate-800/80 transition-colors duration-300">
             <div className="w-14 h-14 rounded-full bg-purple-100 dark:bg-[#4c1d95]/50 border border-purple-200 dark:border-[#a855f7]/30 flex items-center justify-center shadow-sm dark:shadow-[0_0_20px_rgba(168,85,247,0.15)] transition-colors duration-300">
                <Rocket className="w-7 h-7 text-purple-600 dark:text-[#d8b4fe]" />
             </div>
             <div>
               <div className="text-[28px] font-extrabold text-purple-600 dark:text-[#c084fc] leading-none mb-1 transition-colors duration-300">25K+</div>
               <div className="text-[12px] text-slate-500 dark:text-slate-400 uppercase tracking-widest transition-colors duration-300 font-medium mt-1">interviews completed</div>
             </div>
           </div>

           {/* Stat 4 */}
           <div className="flex items-center gap-5 px-8 flex-1">
             <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-[#064e3b]/60 border border-emerald-200 dark:border-[#10b981]/30 flex items-center justify-center shadow-sm dark:shadow-[0_0_20px_rgba(16,185,129,0.15)] transition-colors duration-300">
                <Star className="w-7 h-7 text-emerald-600 dark:text-[#6ee7b7]" />
             </div>
             <div>
               <div className="text-[28px] font-extrabold text-emerald-600 dark:text-[#34d399] leading-none mb-1 transition-colors duration-300">4.9/5</div>
               <div className="text-[12px] text-slate-500 dark:text-slate-400 uppercase tracking-widest transition-colors duration-300 font-medium mt-1">user rating</div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}
