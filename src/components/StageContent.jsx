import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils';
import { Fingerprint, FileText, CheckCircle2, ShieldAlert, Box, Lock, Database } from 'lucide-react';
import MccSandbox from './MccSandbox';
import VvpatSimulator from './VvpatSimulator';

function StageContent({ stage, lang, next, prev, isFirst, isLast, onVvpatComplete, inked }) {
  const Icon = {
    Fingerprint,
    FileText,
    CheckCircle2,
    ShieldAlert,
    Box,
    Lock,
    Database,
  }[stage.icon] || (() => null);

  return (
    <div className="relative min-h-[400px]">
      <AnimatePresence mode="wait">
        <motion.div
          key={stage.id}
          initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -40, filter: 'blur(10px)', transition: { duration: 0.2 } }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="absolute inset-0"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center h-full">
            {/* Text Content */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-xs font-medium text-slate-400 capitalize">
                {stage.id.replace('-', ' ')}
              </div>
              <h2 className={cn('text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-white to-slate-400')}>
                {stage.title[lang]}
              </h2>
              <p className="text-lg text-slate-300 leading-relaxed max-w-lg">
                {stage.description[lang]}
              </p>
              {/* Action Buttons */}
              <div className="flex items-center gap-4 pt-4">
                <button
                  onClick={prev}
                  disabled={isFirst}
                  className="px-6 py-2.5 rounded-full border border-slate-700 text-slate-300 hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm font-medium"
                >
                  {lang === 'en' ? 'Previous' : 'पिछला'}
                </button>
                <button
                  onClick={next}
                  disabled={isLast}
                  className="px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 text-sm font-medium"
                >
                  {lang === 'en' ? 'Next Stage' : 'अगला चरण'}
                </button>
              </div>
            </div>
            {/* Visual Content */}
            <div className="relative h-full flex flex-col justify-center">
              <motion.div
                className={cn(
                  'w-full aspect-square max-h-[300px] rounded-3xl flex flex-col items-center justify-center border backdrop-blur-sm relative overflow-hidden',
                  stage.bg,
                  stage.color.replace('text-', 'border-').replace('400', '500/20')
                )}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1, type: 'spring', bounce: 0.4 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
                <Icon className={cn('w-24 h-24 mb-6', stage.color)} />
                {/* Decorative pulse */}
                <motion.div
                  className={cn('absolute w-32 h-32 rounded-full opacity-20 blur-2xl', stage.bg.replace('/10', ''))}
                  animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                />
              </motion.div>
            </div>
          </div>
          {/* Conditional interactive sections */}
          {stage.id === 'mcc' && <MccSandbox lang={lang} />}
          {stage.id === 'polling' && <VvpatSimulator lang={lang} onComplete={onVvpatComplete} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default StageContent;
