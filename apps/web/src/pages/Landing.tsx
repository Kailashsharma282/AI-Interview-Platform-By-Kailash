import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Brain, Activity, Target, ArrowRight, Play, Users, TrendingUp, Trophy, Rocket, Star, ChevronDown, Mic } from 'lucide-react';

export function Landing() {
  return (
    <div className="flex-1 flex flex-col items-center w-full bg-slate-50 dark:bg-[#0B0C10] text-slate-900 dark:text-white font-sans overflow-hidden transition-colors duration-300">
      {/* Hero Section */}
      <section className="w-full max-w-7xl mx-auto px-4 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center relative">
        {/* Background Glows */}
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[150px] pointer-events-none" />

        {/* Left Content */}
        <div className="flex flex-col items-start z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary mb-8 text-sm font-medium"
          >
            <Sparkles className="w-4 h-4 text-warning" />
            <span>Next-Gen AI Interviewing Platform</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]"
          >
            Master your next <br className="hidden lg:block" />
            interview with <br className="hidden lg:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">AI Precision</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-600 dark:text-slate-400 max-w-xl mb-10 leading-relaxed"
          >
            Realistic AI interview simulations tailored to you. Practice smarter, improve faster, get hired.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-12 w-full sm:w-auto"
          >
            <Link to="/register" className="btn-primary text-base py-3.5 px-8 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(99,102,241,0.4)] text-white">
              Start Practicing Now <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/demo" className="px-8 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#15161E] hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 font-medium">
              View Live Demo <Play className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-4"
          >
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0B0C10] bg-slate-700 overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                </div>
              ))}
            </div>
            <div className="flex flex-col">
              <div className="flex gap-1 mb-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-warning text-warning" />
                ))}
              </div>
              <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">4.9/5 <span className="text-slate-500 font-normal">from 2,500+ users</span></span>
            </div>
          </motion.div>
        </div>

        {/* Right Graphic / Robot */}
        <div className="relative w-full aspect-square max-w-[600px] mx-auto z-10 hidden md:block mt-8">
          
          {/* Orbital Rings Background */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ perspective: '1200px' }}>
            {/* Ring 1 */}
            <div className="absolute w-[140%] h-[140%] rounded-full" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(65deg) rotateY(15deg)' }}>
              <motion.div 
                animate={{ rotateZ: 360 }} 
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="w-full h-full rounded-full border-2 border-blue-500/30"
                style={{ boxShadow: 'inset 0 0 40px rgba(59,130,246,0.2), 0 0 40px rgba(59,130,246,0.2)' }}
              >
                 {/* Glowing node on the ring */}
                 <div className="absolute top-0 left-1/2 w-3 h-3 bg-blue-400 rounded-full shadow-[0_0_20px_rgba(96,165,250,1)] -translate-x-1/2 -translate-y-1/2" />
              </motion.div>
            </div>

            {/* Ring 2 */}
            <div className="absolute w-[110%] h-[110%] rounded-full" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(70deg) rotateY(-20deg)' }}>
              <motion.div 
                animate={{ rotateZ: -360 }} 
                transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                className="w-full h-full rounded-full border-2 border-purple-500/30"
                style={{ boxShadow: 'inset 0 0 40px rgba(168,85,247,0.2), 0 0 40px rgba(168,85,247,0.2)' }}
              >
                 {/* Glowing node on the ring */}
                 <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-purple-400 rounded-full shadow-[0_0_15px_rgba(192,132,252,1)] -translate-x-1/2 translate-y-1/2" />
              </motion.div>
            </div>

            {/* Ring 3 (Inner vertical) */}
            <div className="absolute w-[80%] h-[80%] rounded-full" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(10deg) rotateY(70deg)' }}>
              <motion.div 
                animate={{ rotateZ: 360 }} 
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="w-full h-full rounded-full border border-cyan-400/20"
              />
            </div>
          </div>

          {/* Main 3D Robot Image with Pedestal Glow */}
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.8, ease: "easeOut" }}
             className="absolute inset-0 flex items-center justify-center"
          >
             {/* Base Glow */}
             <div className="absolute bottom-10 w-[60%] h-12 bg-blue-600/40 blur-[40px] rounded-full" />
             
             {/* Interactive 3D CSS Robot */}
             <InteractiveRobot />
          </motion.div>

          {/* Floating Card: Interview Type */}
          <motion.div 
            initial={{ y: 0 }}
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            whileHover={{ scale: 1.05, rotateX: 10, rotateY: -10, z: 50, boxShadow: '0 20px 40px rgba(59,130,246,0.4), inset 0 0 20px rgba(59,130,246,0.2)' }}
            className="absolute top-[8%] left-[0%] glass-panel border border-slate-200 dark:border-[#3A4367] p-3.5 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] bg-white/90 dark:bg-[#11131A]/90 backdrop-blur-xl z-20 min-w-[180px] origin-center cursor-pointer transition-colors hover:border-blue-500/50"
            style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
          >
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-2 font-medium tracking-wide">Interview Type</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-900 dark:text-white">
                <div className="w-6 h-6 rounded-md bg-blue-600 flex items-center justify-center shadow-[0_0_10px_rgba(37,99,235,0.5)]">
                  <Sparkles className="w-3.5 h-3.5 text-white" />
                </div>
                System Design
              </div>
              <ChevronDown className="w-4 h-4 text-slate-500" />
            </div>
          </motion.div>

          {/* Floating Card: Feedback */}
          <motion.div 
            initial={{ y: 0 }}
            animate={{ y: [0, 15, 0] }}
            transition={{ y: { repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 } }}
            whileHover={{ scale: 1.05, rotateX: -10, rotateY: -10, z: 50, boxShadow: '0 20px 40px rgba(34,211,238,0.3), inset 0 0 20px rgba(34,211,238,0.2)' }}
            className="absolute top-[12%] right-[-8%] glass-panel border border-slate-200 dark:border-[#3A4367] p-5 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] bg-white/90 dark:bg-[#11131A]/90 backdrop-blur-xl w-60 z-20 cursor-pointer transition-colors hover:border-cyan-400/50"
            style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
          >
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-4 font-medium tracking-wide">Real-time Feedback</p>
            <div className="flex items-center gap-4 mb-3">
              {/* Circular Progress Ring */}
              <div className="relative w-12 h-12 flex items-center justify-center">
                <motion.svg 
                  className="w-full h-full transform -rotate-90 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]" 
                  viewBox="0 0 36 36"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                >
                  <path className="text-slate-200 dark:text-slate-800" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <motion.path 
                    initial={{ strokeDasharray: "0, 100" }}
                    animate={{ strokeDasharray: "92, 100" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="text-cyan-500 dark:text-cyan-400" 
                    strokeWidth="3" 
                    strokeLinecap="round" 
                    stroke="currentColor" 
                    fill="none" 
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                  />
                </motion.svg>
                <span className="absolute text-sm font-bold text-slate-900 dark:text-white">92</span>
              </div>
              {/* Continuous Wave Chart Line */}
              <div className="flex-1 h-12 relative overflow-hidden flex items-center" style={{ maskImage: 'linear-gradient(to right, transparent, black 15%, black 100%)', WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 100%)' }}>
                <motion.svg 
                  className="absolute w-[200%] h-8" 
                  viewBox="0 0 200 30" 
                  preserveAspectRatio="none"
                  animate={{ x: ["0%", "-50%"] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                >
                  <path d="M0,15 Q25,5 50,15 T100,15 T150,15 T200,15" fill="none" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" className="drop-shadow-[0_0_4px_rgba(34,211,238,0.8)]" />
                </motion.svg>
                <div className="absolute right-1 w-2 h-2 rounded-full bg-cyan-400 drop-shadow-[0_0_6px_rgba(34,211,238,1)]" />
              </div>
            </div>
            <p className="text-[11px] text-slate-400 font-medium">Great answers!</p>
          </motion.div>

          {/* Floating Card: AI Interviewer */}
          <motion.div 
            initial={{ y: 0 }}
            animate={{ y: [0, -8, 0] }}
            transition={{ y: { repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.5 } }}
            whileHover={{ scale: 1.05, rotateX: 10, rotateY: 10, z: 50, boxShadow: '0 20px 40px rgba(139,92,246,0.3), inset 0 0 20px rgba(139,92,246,0.2)' }}
            className="absolute bottom-[20%] left-[-12%] glass-panel border border-slate-200 dark:border-[#3A4367] p-4 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] bg-white/90 dark:bg-[#11131A]/90 backdrop-blur-xl w-56 z-20 cursor-pointer transition-colors hover:border-purple-500/50"
            style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                 <Mic className="w-3 h-3 text-blue-600 dark:text-blue-400 animate-pulse" />
              </div>
              <p className="text-[11px] text-slate-700 dark:text-slate-300 font-medium tracking-wide">AI Interviewer</p>
            </div>
            <p className="text-xs text-slate-500 mb-3">Listening...</p>
            
            {/* Advanced Audio Waveform */}
            <div className="flex items-end justify-center gap-[5px] h-20 w-full mt-2 pb-3">
              {[
                { h: 4, c: 'bg-cyan-400', s: 'rgba(34,211,238,0.8)' },
                { h: 8, c: 'bg-fuchsia-500', s: 'rgba(217,70,239,0.8)' },
                { h: 5, c: 'bg-blue-500', s: 'rgba(59,130,246,0.8)' },
                { h: 14, c: 'bg-cyan-400', s: 'rgba(34,211,238,0.8)' },
                { h: 18, c: 'bg-indigo-500', s: 'rgba(99,102,241,0.8)' },
                { h: 10, c: 'bg-fuchsia-500', s: 'rgba(217,70,239,0.8)' },
                { h: 22, c: 'bg-cyan-400', s: 'rgba(34,211,238,0.8)' },
                { h: 15, c: 'bg-fuchsia-500', s: 'rgba(217,70,239,0.8)' },
                { h: 9, c: 'bg-blue-500', s: 'rgba(59,130,246,0.8)' },
                { h: 20, c: 'bg-cyan-400', s: 'rgba(34,211,238,0.8)' },
                { h: 12, c: 'bg-indigo-500', s: 'rgba(99,102,241,0.8)' },
                { h: 16, c: 'bg-fuchsia-500', s: 'rgba(217,70,239,0.8)' },
                { h: 20, c: 'bg-cyan-400', s: 'rgba(34,211,238,0.8)' },
                { h: 10, c: 'bg-blue-500', s: 'rgba(59,130,246,0.8)' },
                { h: 6, c: 'bg-indigo-500', s: 'rgba(99,102,241,0.8)' },
                { h: 12, c: 'bg-fuchsia-500', s: 'rgba(217,70,239,0.8)' },
                { h: 8, c: 'bg-cyan-400', s: 'rgba(34,211,238,0.8)' },
                { h: 4, c: 'bg-indigo-500', s: 'rgba(99,102,241,0.8)' }
              ].map((bar, i) => (
                <motion.div 
                  key={i} 
                  animate={{ height: [bar.h * 1.2, bar.h * 2.2, bar.h * 1.2] }} 
                  transition={{ repeat: Infinity, duration: 1 + (i % 3) * 0.2, delay: i * 0.05, ease: "easeInOut" }}
                  className={`w-2 rounded-full ${bar.c}`}
                  style={{ boxShadow: `0 0 8px ${bar.s}, 0 0 15px ${bar.s}` }}
                />
              ))}
            </div>
          </motion.div>

          {/* Floating Card: AI Text */}
          <motion.div 
            initial={{ y: 0 }}
            animate={{ y: [0, 10, 0] }}
            transition={{ y: { repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 1.5 } }}
            whileHover={{ scale: 1.05, rotateX: -10, rotateY: 10, z: 50, boxShadow: '0 20px 40px rgba(59,130,246,0.3), inset 0 0 20px rgba(59,130,246,0.2)' }}
            className="absolute bottom-[10%] right-[-2%] glass-panel border border-slate-200 dark:border-[#3A4367] p-5 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] bg-white/90 dark:bg-[#11131A]/90 backdrop-blur-xl w-52 z-20 cursor-pointer transition-colors hover:border-blue-500/50"
            style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-5 h-5 rounded bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center">
                 <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400">AI</span>
              </div>
            </div>
            <p className="text-sm text-slate-800 dark:text-slate-200 leading-snug mb-4">
              Can you explain the trade-offs in your approach?
            </p>
            <div className="flex gap-1.5">
               <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0 }} className="w-1.5 h-1.5 rounded-full bg-blue-400 drop-shadow-[0_0_3px_rgba(96,165,250,0.8)]" />
               <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }} className="w-1.5 h-1.5 rounded-full bg-blue-400 drop-shadow-[0_0_3px_rgba(96,165,250,0.8)]" />
               <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.4 }} className="w-1.5 h-1.5 rounded-full bg-blue-400 drop-shadow-[0_0_3px_rgba(96,165,250,0.8)]" />
            </div>
          </motion.div>

        </div>
      </section>

      {/* Features Grid */}
      <section className="w-full max-w-7xl mx-auto px-4 py-8 mb-12">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: <Brain className="w-6 h-6 text-purple-400" />, title: "Adaptive Questioning", desc: "AI tailors questions dynamically based on your previous answers." },
            { icon: <Activity className="w-6 h-6 text-blue-400" />, title: "Real-time Voice", desc: "Natural conversations with low-latency voice interaction." },
            { icon: <Target className="w-6 h-6 text-teal-400" />, title: "Actionable Feedback", desc: "Detailed rubric-based feedback to improve your weak areas." }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-[#15161E] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex items-start gap-4 hover:border-slate-300 dark:hover:border-slate-700 transition-colors cursor-pointer group shadow-sm dark:shadow-none"
            >
              <div className="p-3 bg-slate-100 dark:bg-slate-800/50 rounded-xl">
                {feature.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-base font-semibold mb-1 text-slate-900 dark:text-slate-100">{feature.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{feature.desc}</p>
              </div>
              <ChevronRightIcon className="w-5 h-5 text-slate-400 dark:text-slate-600 group-hover:text-slate-600 dark:group-hover:text-slate-400 mt-1 transition-colors" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats Row */}
      <section className="w-full max-w-7xl mx-auto px-4 py-8 mb-24 border-t border-b border-slate-200 dark:border-slate-800/50 bg-slate-100/50 dark:bg-[#0B0C10]/50 backdrop-blur-sm transition-colors duration-300">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-slate-200 dark:divide-slate-800/50">
          <div className="flex items-center justify-center gap-4 px-4">
            <Users className="w-8 h-8 text-purple-500" />
            <div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">10K+</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">Active Users</div>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 px-4">
            <TrendingUp className="w-8 h-8 text-blue-500" />
            <div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">25K+</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">Interviews Completed</div>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 px-4">
            <Trophy className="w-8 h-8 text-blue-400" />
            <div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">95%</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">Success Rate</div>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 px-4">
            <Rocket className="w-8 h-8 text-purple-400" />
            <div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">120+</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">Companies Cracked</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ChevronRightIcon(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 18 6-6-6-6"/>
    </svg>
  );
}

function InteractiveRobot() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      
      const maxMoveX = 15;
      const maxMoveY = 10;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      const moveX = dist > 0 ? (dx / dist) * Math.min(dist / 40, maxMoveX) : 0;
      const moveY = dist > 0 ? (dy / dist) * Math.min(dist / 40, maxMoveY) : 0;

      setMousePos({ x: moveX, y: moveY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative w-[340px] h-[340px] flex flex-col items-center justify-center z-10 pointer-events-none" style={{ perspective: '1200px' }}>
      
      {/* Floating Animation Wrapper */}
      <motion.div 
        animate={{ y: [0, -12, 0] }} 
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="flex flex-col items-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Top Antenna */}
        <div className="flex flex-col items-center mb-[-12px] z-0">
          <div className="w-5 h-5 bg-[radial-gradient(circle_at_30%_30%,_#67e8f9,_#06b6d4)] rounded-full shadow-[0_0_20px_rgba(34,211,238,0.8),inset_0_0_5px_rgba(255,255,255,0.8)] animate-pulse" />
          <div className="w-2 h-10 bg-gradient-to-r from-slate-500 via-slate-300 to-slate-600 rounded-full" />
        </div>
        
        {/* Robot Head (Sphere) */}
        <div className="relative z-30 w-52 h-44 bg-[radial-gradient(circle_at_35%_25%,_#ffffff_0%,_#cbd5e1_40%,_#64748b_90%,_#334155_100%)] rounded-[70px] shadow-[0_30px_60px_rgba(0,0,0,0.6),inset_-10px_-10px_20px_rgba(0,0,0,0.3)] flex flex-col items-center pt-6 overflow-hidden">
          
          {/* Ear Pieces (Cylinders) */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-3 w-6 h-16 bg-gradient-to-r from-slate-400 via-slate-200 to-slate-500 rounded-l-[20px] shadow-[inset_-2px_0_5px_rgba(0,0,0,0.5)] flex items-center justify-center">
            <div className="w-2 h-8 bg-cyan-400/50 rounded-full blur-[2px]" />
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-3 w-6 h-16 bg-gradient-to-l from-slate-400 via-slate-200 to-slate-500 rounded-r-[20px] shadow-[inset_2px_0_5px_rgba(0,0,0,0.5)] flex items-center justify-center">
            <div className="w-2 h-8 bg-cyan-400/50 rounded-full blur-[2px]" />
          </div>

          {/* Visor (Curved Glass) */}
          <div className="w-44 h-24 bg-[radial-gradient(ellipse_at_top,_#1e293b_0%,_#020617_100%)] rounded-[35px] border-4 border-slate-700/80 shadow-[inset_0_0_25px_rgba(0,0,0,1)] relative flex items-center justify-center overflow-hidden">
            {/* Ultra-realistic Glass Reflection Top */}
            <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[60%] bg-gradient-to-b from-white/20 to-transparent rounded-[50%] rotate-[-5deg] pointer-events-none" />
            
            {/* Dynamic Glowing Eyes */}
            <motion.div 
              animate={{ x: mousePos.x, y: mousePos.y }}
              transition={{ type: "spring", stiffness: 250, damping: 25 }}
              className="flex gap-7 mt-2"
            >
              {/* Left Eye */}
              <div className="w-10 h-6 bg-[radial-gradient(ellipse_at_center,_#22d3ee_0%,_#0891b2_100%)] rounded-[50%] shadow-[0_0_25px_rgba(34,211,238,1)] flex flex-col items-center justify-center overflow-hidden">
                <div className="w-[80%] h-[30%] bg-white/80 rounded-full blur-[1px] -mt-2" />
              </div>
              {/* Right Eye */}
              <div className="w-10 h-6 bg-[radial-gradient(ellipse_at_center,_#22d3ee_0%,_#0891b2_100%)] rounded-[50%] shadow-[0_0_25px_rgba(34,211,238,1)] flex flex-col items-center justify-center overflow-hidden">
                <div className="w-[80%] h-[30%] bg-white/80 rounded-full blur-[1px] -mt-2" />
              </div>
            </motion.div>
          </div>
          
          {/* Happy Mouth Curve */}
          <div className="mt-4 w-12 h-3 border-b-4 border-slate-800 rounded-full opacity-60" />
        </div>

        {/* Neck Shadow */}
        <div className="w-16 h-4 bg-black/60 blur-[4px] -mt-2 z-20" />

        {/* Robot Body and Limbs Container */}
        <div className="relative z-10 flex flex-col items-center -mt-3">
          
          {/* Realistic Arms */}
          <div className="absolute top-2 w-[160px] flex justify-between z-0 pointer-events-none">
            {/* Left Arm */}
            <motion.div 
              animate={{ rotateZ: [-5, 5, -5], rotateY: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 0.5 }}
              className="flex flex-col items-center origin-top absolute left-0"
            >
              {/* Shoulder */}
              <div className="w-10 h-10 rounded-full bg-[radial-gradient(circle_at_30%_30%,_#e2e8f0,_#64748b)] border border-slate-500 shadow-[0_5px_10px_rgba(0,0,0,0.5)] z-10" />
              {/* Upper Arm Cylinder */}
              <div className="w-6 h-14 bg-gradient-to-r from-slate-600 via-slate-300 to-slate-700 -mt-3 shadow-[inset_0_5px_10px_rgba(0,0,0,0.5)]" />
              {/* Elbow Joint */}
              <div className="w-8 h-8 rounded-full bg-slate-800 border-2 border-slate-600 -mt-2 z-10" />
              {/* Forearm Cylinder */}
              <div className="w-5 h-12 bg-gradient-to-r from-slate-600 via-slate-300 to-slate-700 -mt-2 shadow-[inset_0_5px_10px_rgba(0,0,0,0.5)]" />
              {/* Hand/Claw */}
              <div className="w-12 h-14 bg-[radial-gradient(circle_at_30%_30%,_#f1f5f9,_#94a3b8)] rounded-[40%] rounded-b-full border border-slate-400 -mt-2 shadow-[0_5px_15px_rgba(0,0,0,0.5)] flex items-center justify-center">
                 <div className="w-6 h-6 rounded-full bg-[radial-gradient(circle_at_center,_#22d3ee,_transparent)] shadow-[0_0_15px_rgba(34,211,238,0.8)]" />
              </div>
            </motion.div>
            
            {/* Right Arm (Waving) */}
            <motion.div 
              animate={{ rotateZ: [-120, -150, -120] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="flex flex-col items-center origin-top absolute right-0"
              style={{ transformOrigin: '50% 20px' }}
            >
              {/* Shoulder */}
              <div className="w-10 h-10 rounded-full bg-[radial-gradient(circle_at_30%_30%,_#e2e8f0,_#64748b)] border border-slate-500 shadow-[0_5px_10px_rgba(0,0,0,0.5)] z-10" />
              {/* Upper Arm Cylinder */}
              <div className="w-6 h-14 bg-gradient-to-r from-slate-600 via-slate-300 to-slate-700 -mt-3 shadow-[inset_0_5px_10px_rgba(0,0,0,0.5)]" />
              {/* Elbow Joint */}
              <div className="w-8 h-8 rounded-full bg-slate-800 border-2 border-slate-600 -mt-2 z-10" />
              {/* Forearm Cylinder */}
              <div className="w-5 h-12 bg-gradient-to-r from-slate-600 via-slate-300 to-slate-700 -mt-2 shadow-[inset_0_5px_10px_rgba(0,0,0,0.5)]" />
              {/* Hand/Claw */}
              <div className="w-12 h-14 bg-[radial-gradient(circle_at_30%_30%,_#f1f5f9,_#94a3b8)] rounded-[40%] rounded-b-full border border-slate-400 -mt-2 shadow-[0_5px_15px_rgba(0,0,0,0.5)] flex items-center justify-center">
                 <div className="w-6 h-6 rounded-full bg-[radial-gradient(circle_at_center,_#22d3ee,_transparent)] shadow-[0_0_15px_rgba(34,211,238,0.8)]" />
              </div>
            </motion.div>
          </div>

          {/* Main Body (Cylindrical) */}
          <div className="relative z-10 w-36 h-32 bg-[linear-gradient(90deg,_#475569_0%,_#f1f5f9_40%,_#94a3b8_80%,_#334155_100%)] rounded-[40px] rounded-b-[60px] shadow-[inset_0_-10px_20px_rgba(0,0,0,0.6),0_20px_40px_rgba(0,0,0,0.7)] flex flex-col items-center pt-8 border border-slate-400">
            {/* Chest Plate */}
            <div className="w-24 h-16 bg-slate-800 rounded-[20px] shadow-[inset_0_5px_15px_rgba(0,0,0,0.8)] border border-slate-700 flex items-center justify-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1/2 bg-white/5" />
              {/* Glowing Core */}
              <div className="w-10 h-10 rounded-full bg-[radial-gradient(circle_at_30%_30%,_#22d3ee,_#0ea5e9)] shadow-[0_0_20px_rgba(34,211,238,0.9)] flex items-center justify-center border-2 border-white/20 animate-pulse">
                 <div className="w-4 h-4 bg-white rounded-full blur-[2px]" />
              </div>
            </div>
            {/* Body Panels */}
            <div className="w-24 h-2 mt-3 bg-slate-800/30 rounded-full" />
            <div className="w-20 h-1 mt-1 bg-slate-800/30 rounded-full" />
          </div>

          {/* Realistic Legs */}
          <div className="relative w-24 flex justify-between z-0 -mt-4">
             {/* Left Leg */}
             <motion.div 
               animate={{ y: [0, -5, 0] }}
               transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 0.2 }}
               className="flex flex-col items-center"
             >
               {/* Thigh */}
               <div className="w-8 h-14 bg-gradient-to-r from-slate-700 via-slate-400 to-slate-800 rounded-b-[20px] shadow-[inset_0_5px_10px_rgba(0,0,0,0.8)]" />
               {/* Knee */}
               <div className="w-6 h-6 rounded-full bg-slate-800 border-2 border-slate-600 -mt-2 z-10" />
               {/* Foot Base */}
               <div className="w-14 h-8 bg-[radial-gradient(ellipse_at_top,_#e2e8f0,_#64748b)] rounded-t-[20px] rounded-b-[10px] border border-slate-400 shadow-[0_10px_20px_rgba(0,0,0,0.6)] -mt-2 flex flex-col items-center justify-end pb-1">
                 <div className="w-8 h-1.5 bg-cyan-400/50 rounded-full blur-[1px] shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
               </div>
             </motion.div>

             {/* Right Leg */}
             <motion.div 
               animate={{ y: [0, -4, 0] }}
               transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 0.8 }}
               className="flex flex-col items-center"
             >
               {/* Thigh */}
               <div className="w-8 h-14 bg-gradient-to-r from-slate-700 via-slate-400 to-slate-800 rounded-b-[20px] shadow-[inset_0_5px_10px_rgba(0,0,0,0.8)]" />
               {/* Knee */}
               <div className="w-6 h-6 rounded-full bg-slate-800 border-2 border-slate-600 -mt-2 z-10" />
               {/* Foot Base */}
               <div className="w-14 h-8 bg-[radial-gradient(ellipse_at_top,_#e2e8f0,_#64748b)] rounded-t-[20px] rounded-b-[10px] border border-slate-400 shadow-[0_10px_20px_rgba(0,0,0,0.6)] -mt-2 flex flex-col items-center justify-end pb-1">
                 <div className="w-8 h-1.5 bg-cyan-400/50 rounded-full blur-[1px] shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
               </div>
             </motion.div>
          </div>

        </div>
        
        {/* Huge Floor Reflection / Thruster Base */}
        <div className="w-48 h-8 mt-4 bg-cyan-500/20 blur-[20px] rounded-[100%]" />
      </motion.div>
    </div>
  );
}
