import { Play, FileText, History, Plus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useInterviews } from '../api/queries';
import { useAuthStore } from '../store/useAuthStore';

export function Dashboard() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuthStore();
  const { data: interviews = [], isLoading } = useInterviews();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const totalInterviews = interviews.length;
  
  // Backend shape (Prisma): Interview { role, questions: [{ answers: [{ transcript, evaluations: [{ score, feedback }] }] }] }
  // Helpers below stay backward-compatible with legacy { target_role, resume_text, questions[].answer.evaluation } shapes.
  const getInterviewRole = (interview: any) => interview.role || interview.target_role || 'General';
  const getQuestionScore = (q: any): number | null => {
    const legacy = q.answer?.evaluation?.score;
    if (typeof legacy === 'number') return legacy;
    const evaluations = q.answers?.[0]?.evaluations;
    if (Array.isArray(evaluations) && typeof evaluations[0]?.score === 'number') return evaluations[0].score;
    const single = q.answers?.[0]?.evaluation;
    if (typeof single?.score === 'number') return single.score;
    return null;
  };

  // Calculate average score
  let totalScore = 0;
  let scoredCount = 0;
  interviews.forEach((interview: any) => {
    let intScore = 0;
    let qs = 0;
    if (interview.questions && interview.questions.length > 0) {
      interview.questions.forEach((q: any) => {
        const score = getQuestionScore(q);
        if (typeof score === 'number') {
          intScore += score;
          qs++;
        }
      });
      if (qs > 0) {
        totalScore += (intScore / qs);
        scoredCount++;
      }
    }
  });
  
  const avgScore = scoredCount > 0 ? Math.round(totalScore / scoredCount) : 0;
  
  // Resumes are stored in a separate table; Interview payload carries no resume_text.
  // Count interviews that embed resume context when present (forward/backward compatible).
  const resumesCount = interviews.filter((i: any) => i.resume_text || i.resume).length;

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Welcome back{user?.name ? `, ${user.name}` : ''}!</h1>
          <p className="text-slate-400">Ready for your next interview{user?.target_role ? ` for ${user.target_role}` : ''}?</p>
        </div>
        <Link to="/interview/create" className="btn-primary flex items-center gap-2">
          <Plus className="w-5 h-5" />
          New Interview
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="glass-card p-6 flex flex-col">
          <div className="p-3 bg-primary/20 text-primary w-fit rounded-lg mb-4">
            <Play className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-medium text-slate-300">Total Interviews</h3>
          <p className="text-3xl font-bold text-white mt-1">{totalInterviews}</p>
        </div>
        <div className="glass-card p-6 flex flex-col">
          <div className="p-3 bg-success/20 text-success w-fit rounded-lg mb-4">
            <History className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-medium text-slate-300">Avg. Score</h3>
          <p className="text-3xl font-bold text-white mt-1">{avgScore}%</p>
        </div>
        <div className="glass-card p-6 flex flex-col">
          <div className="p-3 bg-warning/20 text-warning w-fit rounded-lg mb-4">
            <FileText className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-medium text-slate-300">Resumes Uploaded</h3>
          <p className="text-3xl font-bold text-white mt-1">{resumesCount}</p>
        </div>
      </div>

      <h2 className="text-2xl font-semibold mb-4">Recent Interviews</h2>
      <div className="glass-panel rounded-2xl overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center text-slate-400">Loading...</div>
        ) : interviews.length === 0 ? (
          <div className="p-8 text-center text-slate-400">No interviews yet. Start one today!</div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-700/50 bg-slate-800/30 text-slate-400 text-sm">
                <th className="p-4 font-medium">Role</th>
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Score</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50 text-sm">
              {interviews.map((interview: any) => {
                let s = 0;
                let c = 0;
                if (interview.questions) {
                  interview.questions.forEach((q: any) => {
                    const score = getQuestionScore(q);
                    if (typeof score === 'number') {
                      s += score;
                      c++;
                    }
                  });
                }
                const score = c > 0 ? `${Math.round(s / c)}%` : '-';
                
                return (
                  <tr key={interview.id} className="hover:bg-slate-800/20 transition-colors">
                    <td className="p-4 font-medium text-white">{getInterviewRole(interview)}</td>
                    <td className="p-4 text-slate-300">{new Date(interview.created_at).toLocaleDateString()}</td>
                    <td className="p-4 text-slate-300">{score}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-xs ${interview.status === 'COMPLETED' ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'}`}>
                        {interview.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      {interview.status === 'COMPLETED' ? (
                        <Link to={`/results/${interview.id}`} className="text-primary hover:underline">View Results</Link>
                      ) : (
                        <Link to={`/interview/room?id=${interview.id}`} className="text-warning hover:underline">Continue</Link>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
