import React from 'react';
import { CivicProvider } from './context/CivicContext';
import CivicApp from './CivicApp';
import './index.css';

function App() {
  return (
    <CivicProvider>
      <CivicApp />
    </CivicProvider>
  );
}

export default App;
