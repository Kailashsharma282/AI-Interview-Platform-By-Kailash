import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RootLayout } from './layouts/RootLayout';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { InterviewRoom } from './pages/InterviewRoom';
import { CreateInterview } from './pages/CreateInterview';
import { Results } from './pages/Results';
import { Demo } from './pages/Demo';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';
import { OAuthCallback } from './pages/OAuthCallback';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<RootLayout />}>
            <Route index element={<Landing />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="interview/room" element={<InterviewRoom />} />
            <Route path="interview/create" element={<CreateInterview />} />
            <Route path="results/:id" element={<Results />} />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
            <Route path="demo" element={<Demo />} />
            <Route path="oauth/callback" element={<OAuthCallback />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
