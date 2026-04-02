import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Mail, Lock, LogIn, ArrowRight } from 'lucide-react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';
import { useNavigate } from 'react-router-dom';

const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
      
      console.log('User Authed: ', email);
      navigate('/dashboard');
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message || 'Authentication failed. Cosmic interference detected.');
      } else {
        setError('Authentication failed. Cosmic interference detected.');
      }
    }
  };

  const handleGoogleAuth = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      console.log('Google Auth Triggered');
      navigate('/dashboard');
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message || 'Google authentication failed.');
      } else {
        setError('Google authentication failed.');
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] px-4 w-full max-w-lg mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-panel p-8 md:p-10 rounded-3xl w-full"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 bg-white/5 rounded-2xl mb-4 border border-white/10">
            <Sparkles className="w-8 h-8 text-cosmic-accent" />
          </div>
          <h2 className="text-3xl font-extrabold text-white font-outfit tracking-tight mb-2 text-glow">
            {isLogin ? 'Welcome Back' : 'Secure Your Blueprint'}
          </h2>
          <p className="text-slate-400 font-light text-sm">
            {isLogin 
              ? 'Access your daily intelligence briefing' 
              : 'Save your configuration and receive daily cosmic intelligence briefings.'}
          </p>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm text-center"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleAuth} className="space-y-5">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider ml-1">Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-slate-500" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-cosmic-900/50 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white focus:outline-none focus:border-cosmic-accent focus:ring-1 focus:ring-cosmic-accent transition-all duration-300 placeholder:text-slate-600"
                placeholder="seeker@astravibe.com"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider ml-1">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-slate-500" />
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-cosmic-900/50 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white focus:outline-none focus:border-cosmic-accent focus:ring-1 focus:ring-cosmic-accent transition-all duration-300 placeholder:text-slate-600"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-2 bg-cosmic-accent hover:bg-cosmic-accent/90 text-cosmic-900 font-bold py-3.5 rounded-xl transition-all shadow-[0_0_15px_rgba(48,213,200,0.3)] hover:shadow-[0_0_20px_rgba(48,213,200,0.5)] flex items-center justify-center gap-2"
          >
            {isLogin ? 'Access Intelligence' : 'Create Account'}
            {isLogin ? <LogIn className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between">
          <span className="w-1/5 border-b border-white/10 lg:w-1/4"></span>
          <span className="text-xs text-center text-slate-500 uppercase tracking-wider font-semibold">Or continue with</span>
          <span className="w-1/5 border-b border-white/10 lg:w-1/4"></span>
        </div>

        <button
          type="button"
          onClick={handleGoogleAuth}
          className="w-full mt-6 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold py-3.5 rounded-xl transition-all flex items-center justify-center gap-3 backdrop-blur-sm"
        >
          {/* Simple CSS Google Logo representation */}
          <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center text-cosmic-900 font-bold text-xs p-1">G</div>
          Google
        </button>

        <div className="mt-8 text-center">
          <p className="text-sm text-slate-400">
            {isLogin ? "Don't have an account? " : 'Already a member? '}
            <button 
              onClick={() => setIsLogin(!isLogin)} 
              className="text-cosmic-accent hover:text-white transition-colors font-semibold"
            >
              {isLogin ? 'Sign up' : 'Log in'}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthPage;
