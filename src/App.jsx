import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import AppRoutes from './routes/AppRoutes';
import './styles/auth-strength.css';

function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;

// Diagnostic: confirm module loaded
if (typeof window !== 'undefined') {
  window.__appModuleLoaded = true;
}
