import React, { createContext, useContext, useState } from 'react';

const CivicContext = createContext();

export const CivicProvider = ({ children }) => {
  const [globalSystem, setGlobalSystem] = useState('india');
  const [activePhase, setActivePhase] = useState(null);
  
  const value = {
    globalSystem,
    setGlobalSystem,
    activePhase,
    setActivePhase
  };

  return (
    <CivicContext.Provider value={value}>
      {children}
    </CivicContext.Provider>
  );
};

export const useCivic = () => {
  const context = useContext(CivicContext);
  if (!context) {
    throw new Error('useCivic must be used within a CivicProvider');
  }
  return context;
};
