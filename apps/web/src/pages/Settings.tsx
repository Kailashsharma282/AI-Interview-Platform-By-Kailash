import { Bell, Lock } from 'lucide-react';

export function Settings() {
  return (
    <div className="flex-1 w-full max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Settings</h1>
      
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-2xl">
          <h3 className="text-lg font-semibold border-b border-slate-700 pb-3 mb-6 flex items-center gap-2">
            <Bell className="w-5 h-5 text-primary" /> Notifications
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-white">Email Notifications</p>
                <p className="text-sm text-slate-400">Receive updates about your interviews and performance.</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl">
          <h3 className="text-lg font-semibold border-b border-slate-700 pb-3 mb-6 flex items-center gap-2">
            <Lock className="w-5 h-5 text-accent" /> Security
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-white">Change Password</p>
                <p className="text-sm text-slate-400">Update your account password regularly to keep it secure.</p>
              </div>
              <button className="px-4 py-2 border border-slate-600 rounded-lg text-sm hover:bg-slate-800 transition-colors">
                Update
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-white">Two-Factor Authentication</p>
                <p className="text-sm text-slate-400">Add an extra layer of security to your account.</p>
              </div>
              <button className="px-4 py-2 border border-slate-600 rounded-lg text-sm hover:bg-slate-800 transition-colors">
                Enable
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
