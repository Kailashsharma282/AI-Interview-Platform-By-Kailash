import { useState } from 'react';
import { motion } from 'framer-motion';
import { PlayCircle, ShieldAlert, Cpu } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { apiClient } from '../api/client';

export function Demo() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const startDemo = async (role: string, difficulty: string, topics: string[]) => {
    try {
      setIsLoading(true);
      // 1. Get Guest Token
      const { data: authData } = await apiClient.post('/auth/demo');
      const token = authData.access_token;
      
      // 2. Create Interview using the token (canonical plural route via api-gateway)
      const { data: interview } = await apiClient.post('/interviews/start', 
        { role, difficulty, topics: JSON.stringify(topics) }, 
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      // 3. Navigate to room with the interview ID and the guest token
      navigate(`/interview/room?id=${interview.id}&token=${token}`);
    } catch (err) {
      console.error("Failed to start demo:", err);
      alert("Failed to start demo. Please ensure backend services are running.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="flex-1 w-full max-w-4xl mx-auto px-4 py-12 flex flex-col items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-bold mb-4">Interactive Demo</h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
          Experience the AI Interview Platform firsthand. Choose a sample role below to start a quick 5-minute mock session without needing to create an account.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6 w-full mb-12">
        <div className="glass-card p-8 border border-primary/20 hover:border-primary/50 transition-colors cursor-pointer group">
          <div className="w-12 h-12 rounded-xl bg-primary/20 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Cpu className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Backend Engineer</h2>
          <p className="text-slate-400 mb-6">Test your knowledge on Node.js, Redis, Microservices, and System Design in this hard-level mock interview.</p>
          <button 
            disabled={isLoading}
            onClick={() => startDemo('Backend Engineer', 'Hard', ['Node.js', 'System Design'])}
            className="btn-primary inline-flex items-center gap-2 disabled:opacity-50"
          >
            {isLoading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <PlayCircle className="w-5 h-5" />} Start Demo
          </button>
        </div>
        
        <div className="glass-card p-8 border border-accent/20 hover:border-accent/50 transition-colors cursor-pointer group">
          <div className="w-12 h-12 rounded-xl bg-accent/20 text-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Cybersecurity Analyst</h2>
          <p className="text-slate-400 mb-6">Answer questions related to threat modeling, network security, and incident response.</p>
          <button 
            disabled={isLoading}
            onClick={() => startDemo('Cybersecurity Analyst', 'Medium', ['Network Security', 'Incident Response'])}
            className="bg-accent hover:bg-accent-hover text-white px-6 py-3 rounded-lg font-medium shadow-lg shadow-accent/20 transition-all inline-flex items-center gap-2 disabled:opacity-50"
          >
            {isLoading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <PlayCircle className="w-5 h-5" />} Start Demo
          </button>
        </div>
      </div>
      
      <div className="glass-panel p-6 rounded-2xl w-full text-center">
        <p className="text-slate-300">
          Want to upload your own resume and customize topics? <Link to="/register" className="text-primary hover:underline font-medium">Create a free account.</Link>
        </p>
      </div>
    </div>
  );
}
