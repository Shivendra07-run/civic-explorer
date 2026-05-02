import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils';
import { COUNTRIES } from '../data/countries';
import { useCivic } from '../context/CivicContext';

const GlobalToggle = () => {
  const { globalSystem, setGlobalSystem } = useCivic();

  return (
    <div className="flex bg-slate-800/50 p-1 rounded-full border border-slate-700 backdrop-blur-md">
      {Object.keys(COUNTRIES).map((key) => {
        const country = COUNTRIES[key];
        const isActive = globalSystem === key;
        
        return (
          <button
            key={key}
            onClick={() => setGlobalSystem(key)}
            className={cn(
              "relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-500",
              isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
            )}
          >
            {isActive && (
              <motion.div
                layoutId="gravity-pill"
                className={cn("absolute inset-0 rounded-full", country.theme.accent, "border", country.theme.border)}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              <span>{country.flag}</span>
              <span className="hidden sm:inline">{country.name}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default GlobalToggle;
