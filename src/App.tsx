import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import CosmicBackground from './components/CosmicBackground';
import OnboardingPage from './pages/OnboardingPage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import { Sparkles } from 'lucide-react';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      {/* Absolute cosmic background globally injected */}
      <CosmicBackground />
      
      {/* App Shell */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Simple Header */}
        <header className="px-6 py-6 flex justify-between items-center max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-2">
            <Sparkles className="text-cosmic-accent w-6 h-6" />
            <span className="font-outfit font-bold text-2xl tracking-wide text-white">AstraVibe</span>
          </div>
          <a href="/signup" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
            Sign In
          </a>
        </header>
        
        <main className="flex-1 flex flex-col justify-center">
          <Routes>
            <Route path="/" element={<OnboardingPage />} />
            <Route path="/signup" element={<AuthPage />} />
            
            {/* Dashboard Protected Route */}
            <Route path="/dashboard" element={<DashboardPage />} />
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
};

export default App;
