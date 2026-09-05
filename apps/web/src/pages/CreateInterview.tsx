import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Briefcase, Layers, UploadCloud, ChevronRight, ChevronLeft, CheckCircle2, Mic, MicOff, Video, VideoOff } from 'lucide-react';
import { useCreateInterview } from '../api/queries';
import { useAuthStore } from '../store/useAuthStore';

const ROLES = ['Frontend Engineer', 'Backend Engineer', 'Full Stack Engineer', 'System Design', 'Data Scientist'];
const DIFFICULTIES = ['Easy', 'Medium', 'Hard', 'Expert'];
const TOPICS = {
  'Backend Engineer': ['Node.js', 'Redis', 'Microservices', 'PostgreSQL', 'System Design', 'Algorithms'],
  'Frontend Engineer': ['React', 'CSS', 'DOM', 'Performance', 'WebRTC', 'State Management'],
  'Full Stack Engineer': ['React', 'Node.js', 'Database Design', 'System Architecture'],
};

export function CreateInterview() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const [step, setStep] = useState(1);
  const [config, setConfig] = useState({
    role: '',
    difficulty: '',
    topics: [] as string[],
    resume: null as File | null
  });
  const [deviceStatus, setDeviceStatus] = useState({ mic: false, cam: false });
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  const { mutate: createInterviewMutate, isPending: isSubmitting } = useCreateInterview();

  const nextStep = () => setStep(s => Math.min(5, s + 1));
  const prevStep = () => setStep(s => Math.max(1, s - 1));

  const toggleTopic = (topic: string) => {
    setConfig(prev => ({
      ...prev,
      topics: prev.topics.includes(topic)
        ? prev.topics.filter(t => t !== topic)
        : [...prev.topics, topic]
    }));
  };

  const testDevices = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
      setStream(mediaStream);
      setDeviceStatus({ mic: true, cam: true });
    } catch (e) {
      console.error('Failed to access devices', e);
      setDeviceStatus({ mic: false, cam: false });
    }
  };

  const handleStart = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop()); // release lock before moving to room
    }
    
    const formData = new FormData();
    formData.append('role', config.role);
    formData.append('difficulty', config.difficulty);
    formData.append('topics', JSON.stringify(config.topics));
    if (config.resume) {
      formData.append('resume', config.resume);
    }

    createInterviewMutate(formData, {
      onSuccess: (data) => {
        navigate(`/interview/room?id=${data.id}`);
      },
      onError: (err) => {
        console.error('Failed to create interview:', err);
        alert('Failed to create interview. Please try again.');
      }
    });
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2"><Briefcase className="text-primary" /> Select Target Role</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ROLES.map(role => (
                <button
                  key={role}
                  onClick={() => setConfig({...config, role, topics: []})}
                  className={`p-4 text-left rounded-xl border transition-all ${config.role === role ? 'border-primary bg-primary/10' : 'border-slate-700 bg-slate-800/50 hover:bg-slate-700/50'}`}
                >
                  <h3 className="font-semibold text-lg">{role}</h3>
                </button>
              ))}
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2"><Layers className="text-warning" /> Configure Difficulty & Topics</h2>
            
            <div className="mb-8">
              <h3 className="text-lg font-medium text-slate-300 mb-4">Difficulty</h3>
              <div className="flex flex-wrap gap-3">
                {DIFFICULTIES.map(diff => (
                  <button
                    key={diff}
                    onClick={() => setConfig({...config, difficulty: diff})}
                    className={`px-6 py-2 rounded-full border transition-all ${config.difficulty === diff ? 'border-warning bg-warning/20 text-warning' : 'border-slate-700 bg-slate-800/50 hover:bg-slate-700/50'}`}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>

            {config.role && TOPICS[config.role as keyof typeof TOPICS] && (
              <div>
                <h3 className="text-lg font-medium text-slate-300 mb-4">Technical Topics</h3>
                <div className="flex flex-wrap gap-3">
                  {TOPICS[config.role as keyof typeof TOPICS].map(topic => (
                    <button
                      key={topic}
                      onClick={() => toggleTopic(topic)}
                      className={`px-4 py-2 rounded-lg border transition-all ${config.topics.includes(topic) ? 'border-primary bg-primary/20 text-primary' : 'border-slate-700 bg-slate-800/50 hover:bg-slate-700/50'}`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        );
      case 3:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2"><UploadCloud className="text-accent" /> Upload Resume (Optional)</h2>
            <p className="text-slate-400 mb-6">Upload your resume and the AI will tailor the interview to your specific experience and projects.</p>
            
            <div className="border-2 border-dashed border-slate-600 hover:border-accent/50 bg-slate-800/30 rounded-2xl p-12 text-center transition-colors cursor-pointer relative">
              <input 
                type="file" 
                accept=".pdf,.docx"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={(e) => setConfig({...config, resume: e.target.files?.[0] || null})}
              />
              <UploadCloud className="w-12 h-12 text-slate-500 mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-1">Click to upload or drag and drop</h3>
              <p className="text-sm text-slate-500">PDF or DOCX (Max 5MB)</p>
              
              {config.resume && (
                <div className="mt-6 inline-flex items-center gap-2 bg-success/20 text-success px-4 py-2 rounded-lg">
                  <CheckCircle2 className="w-5 h-5" />
                  {config.resume.name}
                </div>
              )}
            </div>
          </motion.div>
        );
      case 4:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h2 className="text-2xl font-bold mb-6 text-center">Ready to Begin?</h2>
            
            <div className="glass-panel p-6 rounded-2xl space-y-4 mb-8">
              <div className="flex justify-between border-b border-slate-700 pb-4">
                <span className="text-slate-400">Role</span>
                <span className="font-semibold text-white">{config.role}</span>
              </div>
              <div className="flex justify-between border-b border-slate-700 pb-4">
                <span className="text-slate-400">Difficulty</span>
                <span className="font-semibold text-white">{config.difficulty}</span>
              </div>
              <div className="flex justify-between border-b border-slate-700 pb-4">
                <span className="text-slate-400">Topics</span>
                <span className="font-semibold text-white text-right">{config.topics.join(', ')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Resume Context</span>
                <span className={`font-semibold ${config.resume ? 'text-success' : 'text-slate-500'}`}>
                  {config.resume ? 'Enabled' : 'Disabled'}
                </span>
              </div>
            </div>
            
            <button onClick={nextStep} className="btn-primary w-full py-4 text-lg">
              Proceed to Device Check
            </button>
          </motion.div>
        );
      case 5:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h2 className="text-2xl font-bold mb-6 text-center">Device Check</h2>
            <p className="text-slate-400 text-center mb-8">Let's make sure your audio and video are working perfectly.</p>
            
            <div className="flex flex-col items-center justify-center space-y-6 mb-8">
               <button 
                 onClick={testDevices} 
                 className="px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-lg text-white font-medium transition-colors border border-slate-600"
               >
                 Test Microphone & Camera
               </button>
               
               <div className="flex gap-8 mt-4">
                 <div className={`flex flex-col items-center p-4 rounded-2xl border ${deviceStatus.mic ? 'border-success bg-success/10 text-success' : 'border-slate-700 text-slate-500'}`}>
                    {deviceStatus.mic ? <Mic className="w-8 h-8 mb-2" /> : <MicOff className="w-8 h-8 mb-2" />}
                    <span>Microphone</span>
                 </div>
                 <div className={`flex flex-col items-center p-4 rounded-2xl border ${deviceStatus.cam ? 'border-success bg-success/10 text-success' : 'border-slate-700 text-slate-500'}`}>
                    {deviceStatus.cam ? <Video className="w-8 h-8 mb-2" /> : <VideoOff className="w-8 h-8 mb-2" />}
                    <span>Camera</span>
                 </div>
               </div>
               
               {stream && (
                 <div className="mt-4 overflow-hidden rounded-xl w-64 h-48 bg-black relative border border-slate-600">
                    <video 
                      autoPlay 
                      playsInline 
                      muted
                      className="absolute inset-0 w-full h-full object-cover"
                      ref={(video) => { if (video) video.srcObject = stream; }}
                    />
                 </div>
               )}
            </div>
            
            <button 
              onClick={handleStart} 
              disabled={isSubmitting || !deviceStatus.mic} 
              className="btn-primary w-full py-4 text-lg flex items-center justify-center"
            >
              {isSubmitting ? 'Starting...' : 'Enter Interview Room'}
            </button>
          </motion.div>
        );
    }
  };

  return (
    <div className="flex-1 w-full max-w-4xl mx-auto px-4 py-12">
      {/* Progress Bar */}
      <div className="mb-12">
        <div className="flex justify-between mb-2">
          {['Role', 'Topics', 'Resume', 'Review', 'Device'].map((label, i) => (
            <span key={label} className={`text-sm font-medium ${step >= i + 1 ? 'text-primary' : 'text-slate-500'}`}>
              {label}
            </span>
          ))}
        </div>
        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-primary"
            initial={{ width: '0%' }}
            animate={{ width: `${((step - 1) / 4) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <div className="glass-card p-8 min-h-[400px] flex flex-col relative overflow-hidden">
        <AnimatePresence mode="wait">
          <div className="flex-1" key={step}>
            {renderStep()}
          </div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8 pt-6 border-t border-slate-700/50">
          <button 
            onClick={prevStep} 
            disabled={step === 1}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${step === 1 ? 'opacity-50 cursor-not-allowed text-slate-500' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}
          >
            <ChevronLeft className="w-5 h-5" /> Back
          </button>
          
          {step < 5 && (
            <button 
              onClick={nextStep}
              disabled={(step === 1 && !config.role) || (step === 2 && (!config.difficulty || config.topics.length === 0))}
              className={`flex items-center gap-2 px-6 py-2 rounded-lg font-medium transition-colors ${(step === 1 && !config.role) || (step === 2 && (!config.difficulty || config.topics.length === 0)) ? 'opacity-50 cursor-not-allowed bg-slate-800 text-slate-500' : 'bg-primary text-white hover:bg-primary-hover shadow-lg shadow-primary/20'}`}
            >
              Continue <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
