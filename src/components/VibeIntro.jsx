import React from 'react';
import { motion } from 'framer-motion';

function VibeIntro() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 80 }}
      className="flex items-center gap-2 text-xl font-medium text-slate-200"
    >
      <span role="img" aria-label="flag" className="text-2xl">
        🇮🇳
      </span>
      <span>Desh Ka Navigator — आपका डिजिटल गाइड</span>
    </motion.div>
  );
}

export default VibeIntro;
