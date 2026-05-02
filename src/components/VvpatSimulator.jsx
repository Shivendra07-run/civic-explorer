import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils';
import { Lock } from 'lucide-react';

function VvpatSimulator({ lang, onComplete }) {
  const [state, setState] = useState('idle'); // idle, printing, showing, dropped

  const handleVote = () => {
    if (state !== 'idle') return;
    setState('printing');
    // simulate printer start
    setTimeout(() => {
      setState('showing');
      // after 7 seconds show slip
      setTimeout(() => {
        setState('dropped');
        // after slight delay signal completion
        setTimeout(() => {
          onComplete && onComplete();
          setState('idle'); // reset for next use
        }, 800);
      }, 7000);
    }, 800);
  };

  return (
    <div className="mt-8 p-6 bg-slate-800/50 rounded-2xl border border-slate-700/50 backdrop-blur-sm flex flex-col items-center">
      <h3 className="text-xl font-semibold mb-2 text-slate-200">
        {lang === 'en' ? 'VVPAT 7-Second Verification' : 'वीवीपैट 7-सेकंड सत्यापन'}
      </h3>
      <p className="text-slate-400 mb-8 text-sm text-center max-w-md">
        {lang === 'en'
          ? 'Experience the 7‑second window where your printed slip is visible behind the glass before dropping into the sealed box.'
          : 'उस 7‑सेकंड की विंडो का अनुभव करें जहां आपकी मुद्रित पर्ची सीलबंद बॉक्स में गिरने से पहले कांच के पीछे दिखाई देती है।'}
      </p>
      <div className="flex gap-12 items-center">
        {/* Balloting Unit */}
        <div className="w-32 p-4 bg-slate-700 rounded-xl border-2 border-slate-600 flex flex-col items-center gap-4">
          <div className="text-xs text-slate-400 font-mono tracking-widest">BALLOT</div>
          <button
            onClick={handleVote}
            disabled={state !== 'idle'}
            className={cn(
              'w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center shadow-lg shadow-blue-500/30 transition-all',
              state === 'idle' ? 'hover:bg-blue-400 hover:scale-105 active:scale-95 cursor-pointer' : 'opacity-50 cursor-not-allowed grayscale'
            )}
          >
            <div className="w-8 h-8 rounded-full border-2 border-blue-300/30" />
          </button>
        </div>
        {/* VVPAT */}
        <div className="w-48 bg-slate-800 rounded-t-2xl rounded-b-lg border-x-4 border-t-4 border-b-8 border-slate-600 relative overflow-hidden flex flex-col items-center pt-4">
          <div className="text-xs text-slate-400 font-mono tracking-widest mb-2 z-10">VVPAT</div>
          {/* Glass window */}
          <div className="w-36 h-40 bg-slate-900/80 rounded border-2 border-slate-700/80 relative overflow-hidden flex justify-center backdrop-blur-sm shadow-inner z-10">
            {/* Slip */}
            <AnimatePresence>
              {(state === 'printing' || state === 'showing') && (
                <motion.div
                  initial={{ y: -120, opacity: 0 }}
                  animate={{
                    y: state === 'showing' ? 20 : -20,
                    opacity: 1,
                    boxShadow: state === 'showing' ? '0 0 15px rgba(255,255,255,0.2)' : 'none',
                  }}
                  exit={{ y: 200, opacity: 0, transition: { duration: 0.5, ease: 'easeIn' } }}
                  transition={{ duration: 1, type: 'spring', bounce: 0.2 }}
                  className="absolute w-24 h-32 bg-white rounded-sm shadow-md flex flex-col items-center py-2"
                >
                  <div className="w-8 h-8 border-2 border-slate-300 rounded-full mb-1" />
                  <div className="w-16 h-2 bg-slate-200 rounded mb-1" />
                  <div className="w-12 h-2 bg-slate-200 rounded" />
                </motion.div>
              )}
            </AnimatePresence>
            {/* Glow pulse during showing */}
            <AnimatePresence>
              {state === 'showing' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.5, 0], transition: { repeat: Infinity, duration: 1 } }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-blue-400/10 pointer-events-none mix-blend-screen"
                />
              )}
            </AnimatePresence>
          </div>
          {/* Ballot box base */}
          <div className="w-full h-12 bg-slate-700 border-t-2 border-slate-600 mt-2 z-10 flex items-center justify-center">
            <Lock className="w-4 h-4 text-slate-500" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default VvpatSimulator;
