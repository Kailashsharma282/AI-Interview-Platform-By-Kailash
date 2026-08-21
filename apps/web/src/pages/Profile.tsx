import { User, Mail, Briefcase, Award } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

export function Profile() {
  const user = useAuthStore(state => state.user);

  return (
    <div className="flex-1 w-full max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Profile</h1>
      
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <div className="glass-card p-6 text-center">
            <div className="w-32 h-32 mx-auto rounded-full bg-slate-800 border-4 border-slate-700 flex items-center justify-center mb-4 overflow-hidden">
              <User className="w-16 h-16 text-slate-500" />
            </div>
            <h2 className="text-xl font-bold">{user?.name || 'User'}</h2>
            <p className="text-slate-400 mb-4">{user?.target_role || 'Software Engineer'}</p>
            <button className="btn-primary w-full py-2">Edit Profile</button>
          </div>
        </div>
        
        <div className="md:col-span-2 space-y-6">
          <div className="glass-panel p-6 rounded-2xl">
            <h3 className="text-lg font-semibold border-b border-slate-700 pb-3 mb-4">Account Information</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-300">
                <User className="w-5 h-5 text-slate-500" />
                <div className="flex-1">
                  <p className="text-sm text-slate-500">Full Name</p>
                  <p className="font-medium text-white">{user?.name || 'John Doe'}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <Mail className="w-5 h-5 text-slate-500" />
                <div className="flex-1">
                  <p className="text-sm text-slate-500">Email Address</p>
                  <p className="font-medium text-white">{user?.email || 'user@example.com'}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="glass-panel p-6 rounded-2xl">
            <h3 className="text-lg font-semibold border-b border-slate-700 pb-3 mb-4">Professional Details</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-300">
                <Briefcase className="w-5 h-5 text-slate-500" />
                <div className="flex-1">
                  <p className="text-sm text-slate-500">Target Role</p>
                  <p className="font-medium text-white">{user?.target_role || 'Backend Engineer'}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <Award className="w-5 h-5 text-slate-500" />
                <div className="flex-1">
                  <p className="text-sm text-slate-500">Experience Level</p>
                  <p className="font-medium text-white">Mid-Level</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
