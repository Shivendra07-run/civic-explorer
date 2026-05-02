import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Languages, Globe, Map as MapIcon } from 'lucide-react';
import { cn } from './utils';
import { useCivic } from './context/CivicContext';
import GlobalToggle from './components/GlobalToggle';
import InteractiveTimeline from './components/InteractiveTimeline';
import CivicBuddy from './components/CivicBuddy';
import CivicMap from './components/CivicMap';
import StageModal from './components/StageModal';
import { COUNTRIES } from './data/countries';

const CivicApp = () => {
  const { globalSystem, activePhase, setActivePhase } = useCivic();
  const [lang, setLang] = useState('en');
  const [scrolled, setScrolled] = useState(false);
  const [view, setView] = useState('timeline'); // timeline or map

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentCountry = COUNTRIES[globalSystem];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-blue-500/30 overflow-x-hidden">
      {/* Dynamic Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div 
          key={`bg-${globalSystem}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          exit={{ opacity: 0 }}
          className={cn(
            "absolute inset-0 rounded-full blur-[120px] transition-colors duration-1000",
            currentCountry.theme.accent.replace('/10', '/30')
          )} 
        />
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      {/* Header */}
      <header className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b",
        scrolled ? "bg-slate-950/80 backdrop-blur-xl py-3 border-slate-800" : "bg-transparent py-6 border-transparent"
      )}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className={cn(
              "w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-500",
              currentCountry.theme.accent, "border", currentCountry.theme.border
            )}>
              <Globe className={cn("w-5 h-5", currentCountry.theme.primary)} />
            </div>
            <div>
              <h1 className="font-bold text-xl tracking-tight leading-none">Civic Explorer</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold mt-1">Lead Civic Experience</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex bg-slate-900/50 p-1 rounded-full border border-slate-800">
                <button 
                  onClick={() => setView('timeline')}
                  className={cn("px-4 py-1 rounded-full text-xs transition-all", view === 'timeline' ? "bg-slate-700 text-white" : "text-slate-500 hover:text-slate-300")}
                >
                  Timeline
                </button>
                <button 
                  onClick={() => setView('map')}
                  className={cn("px-4 py-1 rounded-full text-xs transition-all", view === 'map' ? "bg-slate-700 text-white" : "text-slate-500 hover:text-slate-300")}
                >
                  Map
                </button>
            </div>
            <GlobalToggle />
            <button 
              onClick={() => setLang(l => l === 'en' ? 'hi' : 'en')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-xs font-medium hover:bg-slate-700 transition-colors"
            >
              <Languages size={14} />
              {lang.toUpperCase()}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area with Transitions */}
      <main className="relative z-10 pt-32 min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${globalSystem}-${view}`}
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -100, scale: 1.05, filter: "blur(10px)" }} // Negative Gravity Exit
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="w-full"
          >
            {view === 'timeline' ? (
              <>
                <section className="text-center px-6 mb-12">
                   <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                      <span className={cn(
                        "inline-block px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] mb-6 border animate-pulse",
                        currentCountry.theme.accent, currentCountry.theme.primary, currentCountry.theme.border
                      )}>
                        {currentCountry.system}
                      </span>
                      <h2 className="text-5xl md:text-6xl font-black mb-4 tracking-tighter">
                        {currentCountry.name} Journey
                      </h2>
                   </motion.div>
                </section>
                <InteractiveTimeline stages={currentCountry.stages} countryTheme={currentCountry.theme} />
              </>
            ) : (
              <CivicMap country={currentCountry} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Overlays */}
      <AnimatePresence>
        {activePhase && (
          <StageModal phase={activePhase} onClose={() => setActivePhase(null)} countryTheme={currentCountry.theme} />
        )}
      </AnimatePresence>

      <CivicBuddy lang={lang} />
    </div>
  );
};

export default CivicApp;
