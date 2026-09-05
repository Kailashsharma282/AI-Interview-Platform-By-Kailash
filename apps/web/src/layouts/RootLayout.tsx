import { Outlet, Link, useNavigate } from 'react-router-dom';
import { Sun, Moon, LogOut, User as UserIcon } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuthStore } from '../store/useAuthStore';

export function RootLayout() {
  const [isDark, setIsDark] = useState(true);
  const { isAuthenticated, user, logout } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-background transition-colors duration-300">
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800/50 bg-white/80 dark:bg-[#0B0C10]/80 backdrop-blur-xl transition-colors duration-300">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between max-w-7xl">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 text-2xl font-display font-bold text-slate-900 dark:text-white group transition-colors duration-300">
            <div className="text-blue-500 group-hover:scale-110 group-hover:-rotate-6 group-hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.5)] transition-all duration-300">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>
            <span className="relative overflow-hidden">
              <span className="block transition-transform duration-300 group-hover:-translate-y-full">AI Interview</span>
              <span className="absolute top-0 left-0 block translate-y-full text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500 transition-transform duration-300 group-hover:translate-y-0">AI Interview</span>
            </span>
          </Link>

          {/* Centered Links */}
          <nav className="hidden lg:flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
            {[
              { label: 'Features', href: '#features', isRoute: false },
              { label: 'How It Works', href: '#how-it-works', isRoute: false },
              { label: 'Practice', href: '/interview/create', isRoute: true },
              { label: 'Pricing', href: '#pricing', isRoute: false },
              { label: 'Testimonials', href: '#testimonials', isRoute: false },
            ].map((item) => {
              const LinkElement = item.isRoute ? Link : 'a';
              return (
                <LinkElement 
                  key={item.label}
                  to={item.isRoute ? item.href : ''}
                  href={!item.isRoute ? item.href : undefined}
                  className="relative px-4 py-2 rounded-full hover:text-blue-600 dark:hover:text-white transition-colors group overflow-hidden"
                >
                  <span className="relative z-10">{item.label}</span>
                  <div className="absolute inset-0 bg-blue-50 dark:bg-white/5 scale-0 group-hover:scale-100 rounded-full transition-transform duration-300 ease-out origin-center" />
                </LinkElement>
              )
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsDark(!isDark)}
              className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full"
              aria-label="Toggle Theme"
            >
              <div className="transform transition-transform duration-300 hover:rotate-180">
                 {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </div>
            </button>
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <Link 
                  to="/dashboard" 
                  className="px-5 py-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#15161E] hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-white text-sm font-medium transition-all hover:scale-105 active:scale-95 shadow-sm flex items-center gap-2"
                >
                  <UserIcon className="w-4 h-4 text-blue-500" />
                  <span>{user?.name || 'Dashboard'}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 rounded-full transition-colors"
                  title="Log Out"
                  aria-label="Log Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <Link to="/login" className="px-6 py-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#15161E] hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-white text-sm font-medium transition-all hover:scale-105 active:scale-95 shadow-sm hover:shadow-md">Log In</Link>
                <Link to="/register" className="px-6 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 text-white text-sm font-medium shadow-[0_0_15px_rgba(99,102,241,0.3)] hover:shadow-[0_0_25px_rgba(99,102,241,0.6)] transition-all hover:scale-105 active:scale-95">Get Started</Link>
              </>
            )}
          </div>
        </div>
      </header>
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
    </div>
  );
}
