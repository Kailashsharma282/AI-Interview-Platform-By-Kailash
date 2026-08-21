import { motion } from 'framer-motion';
import { Target, Activity, Check, Shield, Trophy, Rocket, Star } from 'lucide-react';

export function AnimatedStars() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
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

export function GlowingIDCard() {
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
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[90px] border-[2px] border-purple-400/40 dark:border-purple-400/30 rounded-[100%] shadow-[0_0_15px_rgba(168,85,247,0.3)] dark:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-colors duration-300" />
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[60px] border-[3px] border-blue-400 dark:border-[#3b82f6]/80 rounded-[100%] shadow-[0_0_20px_rgba(59,130,246,0.4)] dark:shadow-[0_0_30px_rgba(59,130,246,0.7)] transition-colors duration-300" />
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100px] h-[25px] bg-cyan-400 dark:bg-[#22d3ee] rounded-[100%] blur-[12px] shadow-[0_0_30px_rgba(34,211,238,0.6)] dark:shadow-[0_0_50px_rgba(34,211,238,0.9)] transition-colors duration-300" />
      </div>
    </div>
  )
}

export function FeatureCards() {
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

export function StatsRow() {
  return (
    <div className="w-full px-6 pb-8 z-10 hidden md:block mt-auto">
      <div className="max-w-[1400px] mx-auto bg-white/90 dark:bg-[#070A12]/90 backdrop-blur-2xl border border-slate-200 dark:border-slate-800/80 rounded-3xl p-6 flex justify-between items-center shadow-2xl dark:shadow-[0_20px_60px_rgba(0,0,0,0.8)] transition-colors duration-300">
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
         
         <div className="flex items-center gap-5 px-8 flex-1 border-r border-slate-200 dark:border-slate-800/80 transition-colors duration-300">
           <div className="w-14 h-14 rounded-full bg-blue-100 dark:bg-[#1e3a8a]/50 border border-blue-200 dark:border-[#3b82f6]/30 flex items-center justify-center shadow-sm dark:shadow-[0_0_20px_rgba(59,130,246,0.15)] transition-colors duration-300">
              <Trophy className="w-7 h-7 text-blue-600 dark:text-[#93c5fd]" />
           </div>
           <div>
             <div className="text-[28px] font-extrabold text-blue-600 dark:text-[#60a5fa] leading-none mb-1 transition-colors duration-300">95%</div>
             <div className="text-[12px] text-slate-500 dark:text-slate-400 uppercase tracking-widest transition-colors duration-300 font-medium mt-1">success rate</div>
           </div>
         </div>

         <div className="flex items-center gap-5 px-8 flex-1 border-r border-slate-200 dark:border-slate-800/80 transition-colors duration-300">
           <div className="w-14 h-14 rounded-full bg-purple-100 dark:bg-[#4c1d95]/50 border border-purple-200 dark:border-[#a855f7]/30 flex items-center justify-center shadow-sm dark:shadow-[0_0_20px_rgba(168,85,247,0.15)] transition-colors duration-300">
              <Rocket className="w-7 h-7 text-purple-600 dark:text-[#d8b4fe]" />
           </div>
           <div>
             <div className="text-[28px] font-extrabold text-purple-600 dark:text-[#c084fc] leading-none mb-1 transition-colors duration-300">25K+</div>
             <div className="text-[12px] text-slate-500 dark:text-slate-400 uppercase tracking-widest transition-colors duration-300 font-medium mt-1">interviews completed</div>
           </div>
         </div>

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
  );
}
