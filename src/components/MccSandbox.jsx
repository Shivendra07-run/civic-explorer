import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils';
import { CheckCircle2, ShieldAlert } from 'lucide-react';

function MccSandbox({ lang }) {
  const initialItems = [
    { id: 1, text: { en: 'Minister inaugurating a bridge', hi: 'मंत्री द्वारा पुल का उद्घाटन' }, type: 'violation' },
    { id: 2, text: { en: 'Door-to-door peaceful canvassing', hi: 'घर-घर जाकर शांतिपूर्ण प्रचार' }, type: 'legal' },
    { id: 3, text: { en: 'Using official machinery for campaign', hi: 'प्रचार के लिए सरकारी मशीनरी का उपयोग' }, type: 'violation' },
    { id: 4, text: { en: 'Publishing unverified allegations', hi: 'असत्यापित आरोप प्रकाशित करना' }, type: 'violation' },
  ];

  const [items, setItems] = useState(initialItems);
  const [draggedId, setDraggedId] = useState(null);

  const handleDragStart = (e, id) => {
    e.dataTransfer.setData('text/plain', id);
    setDraggedId(id);
  };
  const handleDragEnd = () => setDraggedId(null);

  const handleDrop = (e, zoneType) => {
    e.preventDefault();
    const id = parseInt(e.dataTransfer.getData('text/plain'));
    const item = items.find(i => i.id === id);
    if (item && item.type === zoneType) {
      setItems(prev => prev.filter(i => i.id !== id));
    } else {
      // shake animation feedback
    }
  };

  return (
    <div className="mt-8 p-6 bg-slate-800/50 rounded-2xl border border-slate-700/50 backdrop-blur-sm">
      <h3 className="text-xl font-semibold mb-4 text-slate-200">
        {lang === 'en' ? 'Interactive MCC Sandbox' : 'इंटरएक्टिव एमसीसी सैंडबॉक्स'}
      </h3>
      <p className="text-slate-400 mb-6 text-sm">
        {lang === 'en'
          ? 'Drag scenarios to the correct zone to test your knowledge of the Model Code of Conduct.'
          : 'आदर्श आचार संहिता के अपने ज्ञान का परीक्षण करने के लिए परिदृश्यों को सही क्षेत्र में खींचें।'}
      </p>
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1 space-y-3">
          <AnimatePresence>
            {items.map(item => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                draggable
                onDragStart={e => handleDragStart(e, item.id)}
                onDragEnd={handleDragEnd}
                className={cn(
                  'p-4 bg-slate-700 rounded-xl cursor-grab active:cursor-grabbing border border-slate-600 shadow-sm transition-all',
                  draggedId === item.id ? 'opacity-50 scale-95' : 'hover:border-slate-500 hover:-translate-y-1'
                )}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.text[lang]}
              </motion.div>
            ))}
          </AnimatePresence>
          {items.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 text-center text-emerald-400 bg-emerald-400/10 rounded-xl border border-emerald-400/20">
              {lang === 'en' ? 'All scenarios sorted correctly! 🎉' : 'सभी परिदृश्य सही ढंग से क्रमबद्ध हैं! 🎉'}
            </motion.div>
          )}
        </div>
        <div className="flex-1 flex flex-col gap-4">
          <div
            className="flex-1 min-h-[120px] rounded-xl border-2 border-dashed border-emerald-500/50 bg-emerald-500/5 flex items-center justify-center transition-colors hover:bg-emerald-500/10"
            onDragOver={e => e.preventDefault()}
            onDrop={e => handleDrop(e, 'legal')}
          >
            <span className="text-emerald-400/70 font-medium tracking-wider uppercase">
              {lang === 'en' ? 'Legal Zone' : 'कानूनी क्षेत्र'}
            </span>
          </div>
          <div
            className="flex-1 min-h-[120px] rounded-xl border-2 border-dashed border-red-500/50 bg-red-500/5 flex items-center justify-center transition-colors hover:bg-red-500/10"
            onDragOver={e => e.preventDefault()}
            onDrop={e => handleDrop(e, 'violation')}
          >
            <span className="text-red-400/70 font-medium tracking-wider uppercase">
              {lang === 'en' ? 'Violation Zone' : 'उल्लंघन क्षेत्र'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MccSandbox;
