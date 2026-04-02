import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Activity, Shield, Target, Key, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  // Simulated loading state to fetch their Cosmic Blueprint from DB
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fake network delay for a premium feel
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleLogout = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] w-full text-center text-slate-400">
        <Sparkles className="w-8 h-8 text-cosmic-accent animate-pulse mb-4" />
        <p className="font-outfit tracking-widest uppercase text-sm">Decrypting Intelligence...</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 relative z-10">
      
      {/* Dashboard Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6 pb-6 border-b border-white/10">
        <div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white font-outfit tracking-tight text-glow mb-2">
            Intelligence Hub
          </h1>
          <p className="text-slate-400 font-light flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            Live connection established
          </p>
        </div>
        <button 
          onClick={handleLogout}
          className="text-sm font-medium text-slate-400 hover:text-white transition-colors flex items-center gap-2"
        >
          <LogOut className="w-4 h-4" /> Disconnect
        </button>
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Core Architecture */}
        <div className="lg:col-span-1 space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="glass-panel p-6 rounded-3xl h-full shadow-[0_4px_30px_rgba(0,0,0,0.5)] border-t-[1px] border-t-white/10"
          >
            <div className="flex items-center gap-3 mb-6">
              <Key className="w-5 h-5 text-cosmic-accent" />
              <h2 className="text-xl font-bold text-white font-outfit">Core Architecture</h2>
            </div>
            
            <div className="space-y-4">
              <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-1">Identity Vector</div>
                <div className="flex items-center gap-3">
                  <div className="text-xl text-yellow-400 font-serif">☉</div>
                  <div>
                    <h3 className="font-bold text-white">Leo</h3>
                    <p className="text-sm text-slate-400 font-light">The Force Multiplier</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-1">Processing Engine</div>
                <div className="flex items-center gap-3">
                  <div className="text-xl text-slate-300 font-serif">☽</div>
                  <div>
                    <h3 className="font-bold text-white">Virgo</h3>
                    <p className="text-sm text-slate-400 font-light">The System Optimizer</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-1">External Interface</div>
                <div className="flex items-center gap-3">
                  <div className="text-xl text-cosmic-accent font-serif">↑</div>
                  <div>
                    <h3 className="font-bold text-white">Scorpio</h3>
                    <p className="text-sm text-slate-400 font-light">The Strategic Observer</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Dynamic Intelligence */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Daily Briefing Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="glass-panel p-8 rounded-3xl relative overflow-hidden group"
          >
            {/* Background glow fx */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-cosmic-accent/20 rounded-full blur-[80px] pointer-events-none group-hover:bg-cosmic-accent/30 transition-colors duration-700"></div>

            <div className="flex items-center gap-3 mb-4">
              <Activity className="w-5 h-5 text-cosmic-accent animate-pulse" />
              <h2 className="text-xl font-bold text-white font-outfit uppercase tracking-wider text-sm">Operational Briefing</h2>
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-2 font-serif">Friction in negotiations expected around 2:00 PM EST.</h3>
            
            <p className="text-slate-300 leading-relaxed font-light mt-4 pl-4 border-l-2 border-cosmic-accent/50">
              "Today's lunar transit actively opposes your natal Saturn configuration. During this 4-hour window, you will experience heightened resistance from leadership or clients. Your optimal strategy is silence and observation. Delay major signatures or commitments until tomorrow."
            </p>
          </motion.div>

          {/* Micro Data Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="bg-cosmic-900/60 p-6 rounded-3xl border border-white/10"
            >
              <div className="flex items-center gap-3 mb-2">
                <Shield className="w-4 h-4 text-cosmic-pink" />
                <h4 className="font-bold text-white text-sm uppercase tracking-wide">Threat Assessment</h4>
              </div>
              <p className="text-slate-400 text-sm font-light mt-2">
                Mercury's retrograde shadow begins in 48 hours. Ensure all technical architecture documentation is exported today to avoid chaotic rewrites.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
              className="bg-cosmic-900/60 p-6 rounded-3xl border border-white/10"
            >
              <div className="flex items-center gap-3 mb-2">
                <Target className="w-4 h-4 text-green-400" />
                <h4 className="font-bold text-white text-sm uppercase tracking-wide">Optimization</h4>
              </div>
              <p className="text-slate-400 text-sm font-light mt-2">
                Your Leo Sun demands creative credit. Ensure your name is physically stamped on the deliverable closing at EOD to receive due dividends.
              </p>
            </motion.div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
