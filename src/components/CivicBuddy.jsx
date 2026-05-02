import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send } from 'lucide-react';
import { cn } from '../utils';
import { useCivic } from '../context/CivicContext';

const CivicBuddy = ({ lang }) => {
  const { globalSystem, activePhase } = useCivic();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Namaste! I am your Civic Buddy. I can explain how elections work in India, USA, or the UK!' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  // Auto-scroll to bottom whenever messages or typing status changes
  useEffect(() => {
    if (scrollRef.current) {
      const scrollOptions = { behavior: 'smooth' };
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        ...scrollOptions
      });
    }
  }, [messages, isTyping, isOpen]);

  const handleSend = () => {
    const trimmedInput = input.trim();
    if (!trimmedInput || isTyping) return;
    
    // Capture the current input before clearing
    const currentInput = trimmedInput;
    const userMsg = { role: 'user', text: currentInput };
    
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking and response
    setTimeout(() => {
      let botResponse = "";
      const lowerInput = currentInput.toLowerCase();
      
      // Neutrality Guard
      if (lowerInput.includes('who to vote for') || lowerInput.includes('best candidate') || lowerInput.includes('party') || lowerInput.includes('election result prediction')) {
        botResponse = "As a neutral civic educator, I never express political opinions or make predictions. My goal is to help you understand the democratic process itself. Let's focus on how the voting system works or how to verify candidate details!";
      } 
      // Contextual Phase/System Logic
      else if (activePhase && (lowerInput.includes('this phase') || lowerInput.includes('tell me more') || lowerInput.includes('explain this'))) {
        botResponse = `Regarding the "${activePhase.title}" phase in ${globalSystem.toUpperCase()}: ${activePhase.detailed} It's a critical part of the process to ensure transparency and fairness. Would you like to know more about this or move to another part of the timeline?`;
      }
      else if (lowerInput.includes('id') || lowerInput.includes('voter id') || lowerInput.includes('card')) {
        botResponse = globalSystem === 'india' 
          ? "In India, having your name in the Electoral Roll is even more important than the physical Voter ID (EPIC) card. If your name is listed, you can use other government IDs like Aadhaar or PAN card to vote!"
          : globalSystem === 'usa' 
          ? "Voter ID laws in the USA vary significantly by state. Some states require a photo ID, while others accept non-photo IDs or a signature. It's best to check your specific state's requirements on their official website."
          : "In the UK, for elections in England, Scotland, and Wales, you now need to show a valid photo ID to vote in person. If you don't have one, you can apply for a free Voter Authority Certificate.";
      }
      else if (lowerInput.includes('mcc') || lowerInput.includes('rules') || lowerInput.includes('conduct')) {
        botResponse = "The Model Code of Conduct (or similar rules in other countries) ensures a level playing field. It prevents the ruling government from using official power for campaigning and prohibits candidates from unethical behavior. It's essentially the 'Rules of the Game'.";
      }
      else if (lowerInput.includes('help') || lowerInput.includes('what can you do')) {
        botResponse = "I can explain any phase of the election timeline for India, USA, or the UK. Just click a card on the timeline to select a phase, and then ask me to 'tell me more' about it!";
      }
      else {
        botResponse = `The ${globalSystem.toUpperCase()} system is fascinating! We're currently exploring its 7-stage lifecycle. If you want details on a specific step, click one of the floating cards on the timeline and I'll explain its significance!`;
      }

      setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[200]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.9, y: 50, filter: 'blur(10px)' }}
            className="mb-4 w-96 h-[500px] bg-slate-950 border border-slate-800 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col backdrop-blur-xl"
          >
            {/* Header */}
            <div className="p-6 bg-slate-900/50 border-b border-slate-800 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="relative">
                   <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                   <div className="absolute inset-0 rounded-full bg-emerald-500/30 blur-sm animate-ping" />
                </div>
                <div>
                   <span className="font-bold text-sm block leading-none text-white">Civic Buddy</span>
                   <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Neutral Educator</span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className="w-10 h-10 rounded-full hover:bg-slate-800 flex items-center justify-center transition-all active:scale-90"
              >
                <X size={20} className="text-slate-400" />
              </button>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-6 space-y-4 scroll-smooth"
            >
              {messages.map((m, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  key={i} 
                  className={cn("flex", m.role === 'user' ? "justify-end" : "justify-start")}
                >
                  <div className={cn(
                    "max-w-[85%] p-4 rounded-3xl text-sm leading-relaxed",
                    m.role === 'user' 
                      ? "bg-blue-600 text-white rounded-tr-none shadow-lg shadow-blue-500/20" 
                      : "bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none shadow-sm"
                  )}>
                    {m.text}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-slate-900 border border-slate-800 p-4 rounded-3xl rounded-tl-none flex gap-1.5 items-center">
                    <motion.div animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                    <motion.div animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                    <motion.div animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-5 border-t border-slate-800 bg-slate-900/30">
              <div className="flex gap-3">
                <input 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about the process..."
                  className="flex-1 bg-slate-900/80 border border-slate-800 rounded-2xl px-5 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-600"
                />
                <button 
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                  className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center hover:bg-blue-500 transition-all active:scale-90 shadow-lg shadow-blue-500/30 disabled:opacity-50 disabled:grayscale disabled:cursor-not-allowed"
                >
                  <Send size={20} className="text-white" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-[1.8rem] bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center shadow-2xl shadow-blue-500/40 relative group"
      >
        <MessageCircle size={32} className="text-white group-hover:scale-110 transition-transform" />
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 border-[3px] border-slate-950 rounded-full" />
      </motion.button>
    </div>
  );
};

export default CivicBuddy;
