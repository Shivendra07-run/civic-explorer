import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils';
import { Fingerprint, FileText, CheckCircle2, ShieldAlert, Box, Lock, Database } from 'lucide-react';

const iconMap = {
  Fingerprint,
  FileText,
  CheckCircle2,
  ShieldAlert,
  Box,
  Lock,
  Database,
};

function NavigationRail({ stages, active, setActive, lang }) {
  return (
    <div className="flex items-center justify-center gap-4 py-4 overflow-x-auto">
      {stages.map((stage, idx) => {
        const isActive = idx === active;
        const isPast = idx < active;
        const Icon = iconMap[stage.icon] || (() => null);
        return (
          <motion.button
            key={stage.id}
            onClick={() => setActive(idx)}
            className={cn(
              'w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all',
              isActive
                ? `bg-slate-800 ${stage.color} border-${stage.color.replace('text-', '')}`
                : isPast
                ? 'bg-slate-700 border-slate-600 text-slate-300'
                : 'bg-slate-900 border-slate-800 text-slate-600 hover:border-slate-700'
            )}
            whileHover={{ scale: 1.1, y: -4 }}
            whileTap={{ scale: 0.95 }}
            layoutId={isActive ? 'activeStage' : undefined}
          >
            <Icon className={cn('w-5 h-5', stage.color)} />
          </motion.button>
        );
      })}
    </div>
  );
}

export default NavigationRail;
