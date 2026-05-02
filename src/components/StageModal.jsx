import React from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '../utils';

const StageModal = ({ phase, onClose, countryTheme }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
      />
      
      {/* Modal Content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 50, rotate: -2 }}
        animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 50, rotate: 2 }}
        className={cn(
          "relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-[2.5rem] overflow-hidden shadow-2xl",
          countryTheme.glow
        )}
      >
        {/* Header Image/Pattern */}
        <div className={cn("h-32 w-full opacity-20", countryTheme.primary.replace('text', 'bg'))} />
        
        <div className="p-10 -mt-16 relative z-10">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center hover:bg-slate-700 transition-colors"
          >
            <X size={20} />
          </button>
          
          <div className="flex flex-col gap-6">
             <div className="space-y-2">
                <span className={cn("text-xs font-bold uppercase tracking-[0.3em]", countryTheme.primary)}>
                  {phase.vibe}
                </span>
                <h2 className="text-5xl font-black tracking-tighter text-white">
                  {phase.title}
                </h2>
             </div>
             
             <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500">Details</h4>
                <p className="text-xl text-slate-300 font-light leading-relaxed">
                  {phase.detailed}
                </p>
             </div>
             
             <div className="pt-8 border-t border-slate-800 flex gap-4">
                <div className="p-4 rounded-2xl bg-slate-800/50 flex-1">
                   <h5 className="text-[10px] font-bold uppercase text-slate-500 mb-2">Legal Context</h5>
                   <p className="text-sm text-slate-400">{phase.description}</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-800/50 flex-1">
                   <h5 className="text-[10px] font-bold uppercase text-slate-500 mb-2">Vibe Check</h5>
                   <p className="text-sm text-slate-400">Simplified for maximum democratic clarity.</p>
                </div>
             </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default StageModal;
