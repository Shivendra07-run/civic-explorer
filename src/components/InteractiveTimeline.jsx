import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { cn } from '../utils';
import { useCivic } from '../context/CivicContext';

const TimelineStage = ({ stage, index, countryTheme }) => {
  const { setActivePhase } = useCivic();

  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50, scale: 0.8 }}
      whileInView={{ opacity: 1, x: 0, scale: 1 }}
      viewport={{ once: false, margin: "-100px" }}
      transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.1 }}
      className={cn(
        "relative flex items-center mb-32 w-full",
        index % 2 === 0 ? "flex-row" : "flex-row-reverse"
      )}
    >
      {/* Content Card */}
      <motion.div 
        whileHover={{ y: -15, scale: 1.05, rotate: index % 2 === 0 ? 1 : -1 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setActivePhase(stage)}
        className={cn(
          "w-1/2 p-8 rounded-[2rem] bg-slate-900/60 border border-slate-800 backdrop-blur-2xl group cursor-pointer",
          "shadow-2xl transition-all duration-300 relative overflow-hidden",
          countryTheme.glow
        )}
      >
        {/* Glow Overlay */}
        <div className={cn("absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700", countryTheme.primary.replace('text', 'bg'))} />

        <div className="flex flex-col gap-3 relative z-10">
          <div className="flex items-center gap-3">
             <div className={cn("w-2 h-2 rounded-full animate-pulse", countryTheme.primary.replace('text', 'bg'))} />
             <span className={cn("text-[10px] font-mono uppercase tracking-[0.2em] opacity-40")}>Phase {index + 1}</span>
          </div>
          <h3 className="text-3xl font-black tracking-tighter text-white">
            {stage.title}
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            {stage.description}
          </p>
          
          {/* Vibe Translation Tag */}
          <div className="mt-4 inline-flex items-center gap-2">
            <div className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700">
               <span className={cn("text-[10px] font-bold uppercase", countryTheme.primary)}>
                 {stage.vibe}
               </span>
            </div>
            <span className="text-[10px] text-slate-600 font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Click to Expand</span>
          </div>
        </div>
      </motion.div>

      {/* Central Connector Dot */}
      <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
        <motion.div 
          className={cn("w-5 h-5 rounded-full bg-slate-800 border-4 border-slate-950 z-10 shadow-lg")}
          whileInView={{ 
            scale: [1, 1.3, 1], 
            backgroundColor: ["#1e293b", "#ffffff", "#1e293b"] 
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>
    </motion.div>
  );
};

const InteractiveTimeline = ({ stages, countryTheme }) => {
  const { scrollYProgress } = useScroll();
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div className="relative max-w-5xl mx-auto py-20 px-6">
      {/* Central Living Thread */}
      <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-slate-900 -translate-x-1/2">
        <motion.div 
          style={{ height }}
          className={cn("absolute top-0 left-0 w-full bg-gradient-to-b from-blue-500 via-purple-500 to-orange-500 origin-top shadow-[0_0_15px_rgba(59,130,246,0.5)]")}
        />
      </div>

      <div className="flex flex-col items-center">
        {stages.map((stage, idx) => (
          <TimelineStage 
            key={stage.id} 
            stage={stage} 
            index={idx} 
            countryTheme={countryTheme}
          />
        ))}
      </div>
    </div>
  );
};

export default InteractiveTimeline;
