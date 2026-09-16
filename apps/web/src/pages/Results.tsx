import { Link, useParams } from 'react-router-dom';
import { Target, MessageSquare, Zap, Clock, Award, ChevronLeft } from 'lucide-react';
import { useInterviewDetails } from '../api/queries';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function Results() {
  const { id } = useParams<{ id: string }>();
  const { data: interview, isLoading } = useInterviewDetails(id!);

  if (isLoading) {
    return <div className="p-12 text-center text-slate-400">Loading your results...</div>;
  }

  if (!interview) {
    return <div className="p-12 text-center text-slate-400">Results not found.</div>;
  }

  const questions = interview.questions || [];
  // Backend shape (Prisma): Question { content, answers: [{ transcript, evaluations: [{ score, feedback }] }] }
  // Helpers stay backward-compatible with legacy { answer: { content, evaluation } } shape.
  const getEvaluation = (q: any) => {
    if (q.answer?.evaluation) return q.answer.evaluation;
    if (q.answers?.[0]?.evaluation) return q.answers[0].evaluation;
    if (Array.isArray(q.answers?.[0]?.evaluations)) return q.answers[0].evaluations[0];
    return undefined;
  };
  const getTranscript = (q: any) =>
    q.answer?.content || q.answers?.[0]?.transcript || q.answers?.[0]?.content || '';
  const getFeedbackText = (evaluation: any) => {
    if (!evaluation) return '';
    const feedback = evaluation.feedback;
    if (typeof feedback === 'string') return feedback;
    if (typeof feedback?.text === 'string') return feedback.text;
    try {
      return JSON.stringify(feedback);
    } catch {
      return String(feedback);
    }
  };
  const getRole = () => interview.role || interview.target_role || 'General';
  const scoredQuestions = questions.filter((q: any) => getEvaluation(q));
  
  let totalScore = 0;
  const chartData: any[] = [];
  
  scoredQuestions.forEach((q: any, i: number) => {
    const score = getEvaluation(q).score;
    totalScore += score;
    chartData.push({
      name: `Q${i + 1}`,
      score: score
    });
  });

  const overallScore = scoredQuestions.length > 0 ? Math.round(totalScore / scoredQuestions.length) : 0;
  
  // Mock dimensional scores relative to overall for demo purposes
  const scores = {
    overall: overallScore,
    technical: Math.min(100, overallScore + 5),
    communication: Math.max(0, overallScore - 5),
    problemSolving: overallScore,
    confidence: Math.min(100, overallScore + 2)
  };

  return (
    <div className="flex-1 w-full max-w-5xl mx-auto px-4 py-8">
      <Link to="/dashboard" className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors">
        <ChevronLeft className="w-4 h-4" /> Back to Dashboard
      </Link>

      <div className="flex flex-col md:flex-row items-start justify-between gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">{getRole()} Interview Results</h1>
          <p className="text-slate-400">Completed on {new Date(interview.created_at).toLocaleDateString()} • Difficulty: {interview.difficulty}</p>
        </div>
        
        <div className="glass-panel px-6 py-4 rounded-2xl flex items-center gap-6">
          <div>
            <p className="text-sm text-slate-400 mb-1">Overall Score</p>
            <div className="flex items-end gap-2">
              <span className="text-4xl font-bold text-success">{scores.overall}</span>
              <span className="text-slate-500 mb-1">/ 100</span>
            </div>
          </div>
          <Award className="w-12 h-12 text-success opacity-50" />
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <div className="glass-card p-4">
          <div className="flex items-center gap-2 text-primary mb-2"><Zap className="w-5 h-5"/> Technical</div>
          <div className="text-2xl font-bold">{scores.technical}%</div>
        </div>
        <div className="glass-card p-4">
          <div className="flex items-center gap-2 text-accent mb-2"><MessageSquare className="w-5 h-5"/> Comm.</div>
          <div className="text-2xl font-bold">{scores.communication}%</div>
        </div>
        <div className="glass-card p-4">
          <div className="flex items-center gap-2 text-warning mb-2"><Target className="w-5 h-5"/> Problem Solving</div>
          <div className="text-2xl font-bold">{scores.problemSolving}%</div>
        </div>
        <div className="glass-card p-4">
          <div className="flex items-center gap-2 text-success mb-2"><Clock className="w-5 h-5"/> Confidence</div>
          <div className="text-2xl font-bold">{scores.confidence}%</div>
        </div>
      </div>

      <div className="mb-12 glass-panel p-6 rounded-2xl">
        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">Performance Over Time</h2>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis domain={[0, 100]} stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }}
                itemStyle={{ color: '#38bdf8' }}
              />
              <Line type="monotone" dataKey="score" stroke="#38bdf8" strokeWidth={3} dot={{ r: 6, fill: '#38bdf8', strokeWidth: 2, stroke: '#0f172a' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-6">Question by Question Analysis</h2>
      <div className="space-y-6">
        {questions.map((q: any, i: number) => {
          const evalData = getEvaluation(q);
          if (!evalData) return null;
          
          return (
            <div key={q.id} className="glass-card p-6 border-l-4 border-l-primary">
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-lg font-medium text-white pr-8"><span className="text-primary mr-2">Q{i+1}:</span>{q.content}</h4>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${evalData.score >= 80 ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'}`}>
                  {evalData.score}/100
                </span>
              </div>
              <div className="bg-slate-900/50 p-4 rounded-xl mb-4 text-slate-300">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Your Answer</span>
                {getTranscript(q)}
              </div>
              <div className="bg-primary/10 p-4 rounded-xl text-slate-200">
                <span className="text-xs font-bold text-primary uppercase tracking-wider block mb-1">AI Feedback</span>
                {getFeedbackText(evalData)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
