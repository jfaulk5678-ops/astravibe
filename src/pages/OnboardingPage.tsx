import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, MapPin, Sparkles, ArrowRight, Compass } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

type OnboardingStep = 'welcome' | 'data_collection' | 'processing' | 'mirror_moment';

const OnboardingPage: React.FC = () => {
  const [step, setStep] = useState<OnboardingStep>('welcome');
  const [formData, setFormData] = useState({ date: '', time: '', location: '' });
  const navigate = useNavigate();

  const handleStart = () => setStep('data_collection');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.date || !formData.time || !formData.location) return;
    
    setStep('processing');
    
    // Simulate real backend call 
    try {
      // In local dev without 'vercel dev', this will fail safely to fallback
      const response = await fetch('/api/blueprint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        const data = await response.json();
        console.log("Blueprint Synthesis Received: ", data);
        // We will bind this data to state in Phase 5...
      } else {
        console.warn("/api/blueprint unavailable, defaulting to mock payload");
      }
    } catch {
      console.warn("Backend unavailable natively, mocking the mirror moment transition");
    }

    // After computation completes, move to Mirror Moment
    setTimeout(() => {
      setStep('mirror_moment');
    }, 4500);
  };

  const handleFinish = () => {
    // Navigate to dashboard or signup
    navigate('/signup');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] px-4 w-full max-w-lg mx-auto relative">
      <AnimatePresence mode="wait">
        
        {/* STEP 1: WELCOME */}
        {step === 'welcome' && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="text-center w-full"
          >
            <div className="flex justify-center mb-8">
              <div className="w-20 h-20 rounded-full bg-cosmic-800/80 border border-cosmic-accent/40 flex items-center justify-center bg-glow shadow-[0_0_40px_rgba(48,213,200,0.3)]">
                <Sparkles className="text-cosmic-accent w-10 h-10" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight text-glow">
              Decode your cosmic blueprint
            </h1>
            
            <p className="text-xl text-slate-300 mb-10 font-light leading-relaxed">
              The skeptics call it magic. We call it an operating manual for your career, relationships, and potential.
            </p>
            
            <button 
              onClick={handleStart}
              className="group relative inline-flex items-center justify-center gap-3 bg-white text-cosmic-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-slate-100 transition-all duration-300 w-full sm:w-auto shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]"
            >
              Reveal My Blueprint
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        )}

        {/* STEP 2: DATA COLLECTION */}
        {step === 'data_collection' && (
          <motion.div
            key="data_collection"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.4 }}
            className="glass-panel p-8 rounded-3xl w-full"
          >
            <h2 className="text-2xl font-bold mb-2 text-white">Precision matters.</h2>
            <p className="text-slate-400 mb-8 font-light text-sm">
              We use the NASA-backed Swiss Ephemeris. Exact coordinates provide exact intelligence.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-cosmic-accent" /> Date of Birth
                </label>
                <input 
                  type="date"
                  required
                  aria-label="Date of Birth"
                  value={formData.date}
                  onChange={e => setFormData({ ...formData, date: e.target.value })}
                  className="w-full bg-cosmic-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cosmic-accent focus:ring-1 focus:ring-cosmic-accent transition-all duration-300 [color-scheme:dark]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-cosmic-accent" /> Exact Time
                </label>
                <input 
                  type="time"
                  required
                  aria-label="Exact Time of Birth"
                  value={formData.time}
                  onChange={e => setFormData({ ...formData, time: e.target.value })}
                  className="w-full bg-cosmic-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cosmic-accent focus:ring-1 focus:ring-cosmic-accent transition-all duration-300 [color-scheme:dark]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-cosmic-accent" /> City of Birth
                </label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. New York, NY"
                  value={formData.location}
                  onChange={e => setFormData({ ...formData, location: e.target.value })}
                  className="w-full bg-cosmic-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cosmic-accent focus:ring-1 focus:ring-cosmic-accent transition-all duration-300 placeholder:text-slate-600"
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-cosmic-accent hover:bg-cosmic-accent/90 text-cosmic-900 font-bold py-4 rounded-xl transition-all shadow-[0_0_15px_rgba(48,213,200,0.4)] flex items-center justify-center gap-2 mt-4"
              >
                Synthesize Data
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        )}

        {/* STEP 3: PROCESSING */}
        {step === 'processing' && (
          <motion.div
            key="processing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center w-full flex flex-col items-center"
          >
            <div className="relative w-32 h-32 mb-8">
              <motion.div 
                className="absolute inset-0 rounded-full border-t-2 border-cosmic-accent/80 border-r-2 border-transparent"
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />
              <motion.div 
                className="absolute inset-2 rounded-full border-b-2 border-cosmic-pink/60 border-l-2 border-transparent"
                animate={{ rotate: -360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Compass className="w-8 h-8 text-white opacity-80" />
              </div>
            </div>
            
            <motion.h3 
              className="text-2xl font-bold mb-4 font-outfit"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Calculating planetary positions...
            </motion.h3>
            
            <div className="space-y-3 text-sm text-slate-400 font-light font-mono">
              <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>[✓] Geocoding coordinates...</motion.p>
              <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }}>[✓] Querying Swiss Ephemeris...</motion.p>
              <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.5 }}>[✓] Synchronizing deep space anomalies...</motion.p>
              <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0, color: '#30d5c8' }} transition={{ delay: 3.5 }} className="text-cosmic-accent font-bold">↳ Blueprint synthesized object found.</motion.p>
            </div>
          </motion.div>
        )}

        {/* STEP 4: MIRROR MOMENT */}
        {step === 'mirror_moment' && (
          <motion.div
            key="mirror_moment"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-extrabold mb-2 text-glow text-white">Your architecture is ready.</h2>
              <p className="text-slate-300">You are a rare combination of focus and intuition.</p>
            </div>

            <div className="grid gap-4 mb-8">
              {/* Fake Data Cards for the hook */}
              <motion.div 
                className="glass-card p-5 rounded-2xl flex items-center gap-5 border-l-4 border-l-yellow-400"
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
              >
                <div className="w-12 h-12 rounded-full bg-yellow-400/10 flex items-center justify-center text-xl font-bold text-yellow-400">☉</div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-slate-400 font-semibold">Core Identity</h4>
                  <p className="text-lg font-bold">Leo <span className="text-slate-500 font-medium text-sm ml-2">The Natural Leader</span></p>
                </div>
              </motion.div>

              <motion.div 
                className="glass-card p-5 rounded-2xl flex items-center gap-5 border-l-4 border-l-slate-300"
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
              >
                <div className="w-12 h-12 rounded-full bg-slate-300/10 flex items-center justify-center text-xl font-bold text-slate-300">☽</div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-slate-400 font-semibold">Emotional Driver</h4>
                  <p className="text-lg font-bold">Virgo <span className="text-slate-500 font-medium text-sm ml-2">The Analytical Optimizer</span></p>
                </div>
              </motion.div>

              <motion.div 
                className="glass-card p-5 rounded-2xl flex items-center gap-5 border-l-4 border-l-cosmic-accent"
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}
              >
                <div className="w-12 h-12 rounded-full bg-cosmic-accent/10 flex items-center justify-center text-xl font-bold text-cosmic-accent">↑</div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-slate-400 font-semibold">First Impression</h4>
                  <p className="text-lg font-bold">Scorpio <span className="text-slate-500 font-medium text-sm ml-2">The Strategic Observer</span></p>
                </div>
              </motion.div>
            </div>

            <motion.button 
              onClick={handleFinish}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="w-full bg-white text-cosmic-900 font-bold py-4 rounded-xl transition-all hover:bg-slate-200 flex items-center justify-center gap-2 shadow-lg"
            >
              Unlock Full Analysis
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default OnboardingPage;
