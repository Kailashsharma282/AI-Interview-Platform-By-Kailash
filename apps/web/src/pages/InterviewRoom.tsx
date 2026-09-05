import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mic, MicOff, Video, VideoOff, PhoneOff } from 'lucide-react';
import { io, Socket } from 'socket.io-client';
import { useAuthStore } from '../store/useAuthStore';
import { useNavigate, useSearchParams } from 'react-router-dom';

export function InterviewRoom() {
  const [isMicOn, setIsMicOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState<{role: 'ai'|'user', text: string}[]>([]);
  const [isAiProcessing, setIsAiProcessing] = useState(false);
  const [currentQuestionId, setCurrentQuestionId] = useState<string | null>(null);
  const [, setScores] = useState<number[]>([]);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  
  const socketRef = useRef<Socket | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  
  const { accessToken: storeToken } = useAuthStore();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const interviewId = searchParams.get('id') || 'temp-interview-123';
  const urlToken = searchParams.get('token');
  const accessToken = urlToken || storeToken;

  useEffect(() => {
    // 1. Initialize Socket.io connection
    if (!accessToken) return;
    
    const wsUrl = import.meta.env.VITE_WS_URL || 'http://localhost:3002';
    socketRef.current = io(wsUrl, {
      auth: { token: `Bearer ${accessToken}` }
    });

    socketRef.current.on('connect', () => {
      console.log('Connected to Interview Service');
      socketRef.current?.emit('join_interview', { interviewId });
    });

    socketRef.current.on('INTERVIEW_STARTED', (data: any) => {
      console.log('Interview Started', data);
    });

    socketRef.current.on('ANSWER_SUBMITTED', () => {
      setIsAiProcessing(true);
      setTranscript(prev => [...prev, { role: 'user', text: "[Audio Submitted - Processing...]" }]);
    });

    socketRef.current.on('TRANSCRIPT_FINAL', (data: { transcript: string }) => {
      setTranscript(prev => {
        const newT = [...prev];
        // replace the placeholder with actual transcript
        const lastUserIdx = newT.findLastIndex(t => t.role === 'user');
        if (lastUserIdx !== -1) {
          newT[lastUserIdx] = { role: 'user', text: data.transcript };
        }
        return newT;
      });
    });

    socketRef.current.on('ANSWER_EVALUATED', (data: { score: number, feedback: string }) => {
      setIsAiProcessing(false);
      setScores(prev => [...prev, data.score]);
      setTranscript(prev => [...prev, { role: 'ai', text: `Feedback: ${data.feedback} (Score: ${data.score}/100)` }]);
    });

    socketRef.current.on('FOLLOWUP_GENERATED', (data: { question: string, questionId: string }) => {
      setCurrentQuestionId(data.questionId);
      setTranscript(prev => [...prev, { role: 'ai', text: data.question }]);
    });

    socketRef.current.on('INTERVIEW_COMPLETED', (data: { message: string }) => {
      setIsAiProcessing(false);
      setTranscript(prev => [...prev, { role: 'ai', text: data.message }]);
      setTimeout(() => navigate(`/results/${interviewId}`), 3000);
    });

    socketRef.current.on('ERROR', (data: { message?: string, text?: string }) => {
      setIsAiProcessing(false);
      setTranscript(prev => [...prev, { role: 'ai', text: data.text || data.message || "An error occurred." }]);
    });

    // 2. Initialize WebRTC Media Stream
    const initMedia = async () => {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        streamRef.current = mediaStream;
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (err) {
        console.error("Failed to get media devices", err);
      }
    };
    initMedia();

    return () => {
      if (streamRef.current) streamRef.current.getTracks().forEach(track => track.stop());
      if (socketRef.current) socketRef.current.disconnect();
    };
  }, [accessToken, interviewId, navigate]);

  // Audio Recording Logic
  const startRecording = () => {
    if (!stream) return;
    
    const mediaRecorder = new MediaRecorder(stream);
    mediaRecorderRef.current = mediaRecorder;
    audioChunksRef.current = [];

    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) {
        audioChunksRef.current.push(e.data);
      }
    };

    mediaRecorder.onstop = () => {
      const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
      
      // Emit the audio blob to the backend via WebSocket
      socketRef.current?.emit('submit_audio', {
        interviewId,
        questionId: currentQuestionId || 'initial-question', 
        audioBlob 
      });
    };

    mediaRecorder.start();
    setIsRecording(true);
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const toggleMic = () => {
    if (stream) {
      stream.getAudioTracks().forEach(track => track.enabled = !isMicOn);
      setIsMicOn(!isMicOn);
    }
  };

  const toggleVideo = () => {
    if (stream) {
      stream.getVideoTracks().forEach(track => track.enabled = !isVideoOn);
      setIsVideoOn(!isVideoOn);
    }
  };

  const endCall = () => {
    navigate('/dashboard');
  };

  return (
    <div className="flex-1 w-full flex flex-col md:flex-row h-[calc(100vh-64px)] overflow-hidden">
      {/* Video & Controls Area */}
      <div className="flex-1 flex flex-col p-4 gap-4 relative">
        <div className="flex-1 relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-700/50 shadow-2xl flex items-center justify-center">
          {isVideoOn ? (
            <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
          ) : (
            <div className="w-32 h-32 rounded-full bg-slate-800 flex items-center justify-center text-4xl font-bold text-slate-500">
              JD
            </div>
          )}
          
          {isRecording && (
            <div className="absolute top-4 left-4 glass-panel px-3 py-1.5 rounded-lg text-sm font-medium text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-danger animate-pulse"></span>
              Recording Answer...
            </div>
          )}
          
          <div className="absolute top-4 right-4 glass-panel px-3 py-1.5 rounded-lg text-sm font-medium text-white">
            Time Remaining: 44:12
          </div>
        </div>
        
        {/* Controls Bar */}
        <div className="glass-card p-4 flex items-center justify-center gap-4">
          <button 
            onClick={toggleMic}
            className={`p-4 rounded-full transition-all ${isMicOn ? 'bg-slate-700 hover:bg-slate-600 text-white' : 'bg-danger/20 text-danger hover:bg-danger/30'}`}
          >
            {isMicOn ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
          </button>
          <button 
            onClick={toggleVideo}
            className={`p-4 rounded-full transition-all ${isVideoOn ? 'bg-slate-700 hover:bg-slate-600 text-white' : 'bg-danger/20 text-danger hover:bg-danger/30'}`}
          >
            {isVideoOn ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
          </button>
          
          <div className="w-px h-8 bg-slate-700 mx-2"></div>
          
          {!isRecording ? (
             <button onClick={startRecording} className="btn-primary py-3 px-6 rounded-full flex items-center gap-2">
               Answer Question
             </button>
          ) : (
             <button onClick={stopRecording} className="bg-danger hover:bg-red-600 text-white py-3 px-6 rounded-full font-medium shadow-lg transition-all flex items-center gap-2">
               Stop Answering
             </button>
          )}

          <div className="w-px h-8 bg-slate-700 mx-2"></div>

          <button onClick={endCall} className="p-4 rounded-full bg-danger hover:bg-red-600 text-white shadow-lg shadow-danger/20 transition-all">
            <PhoneOff className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Transcript & AI Status Area */}
      <div className="w-full md:w-[400px] border-l border-slate-700/50 bg-surface/30 backdrop-blur flex flex-col">
        <div className="p-4 border-b border-slate-700/50 bg-slate-800/50">
          <h2 className="font-semibold text-lg flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-success"></div>
            AI Interviewer
          </h2>
          <p className="text-xs text-slate-400 mt-1">Topic: Technical • Difficulty: Hard</p>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {transcript.map((msg, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-3 rounded-xl max-w-[85%] ${msg.role === 'ai' ? 'bg-primary/20 text-slate-100 border border-primary/20 self-start mr-auto' : 'bg-slate-700 text-slate-200 self-end ml-auto'}`}
            >
              <div className="text-xs font-medium opacity-50 mb-1">
                {msg.role === 'ai' ? 'AI Interviewer' : 'You'}
              </div>
              <p className="text-sm leading-relaxed">{msg.text}</p>
            </motion.div>
          ))}
          
          {isAiProcessing && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-2 text-slate-400 text-sm italic p-2"
            >
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
              </div>
              Evaluating answer...
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
