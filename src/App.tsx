import React, { useState, useEffect } from 'react';
import LoginPage from './components/LoginPage';
import ReceiptForm from './components/ReceiptForm';
import { trackHomePageView } from './lib/analyticsUsage';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    trackHomePageView();
    const authStatus = localStorage.getItem('isAuthenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('isAuthenticated', 'true');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isAuthenticated');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-100">
      {!isAuthenticated ? (
        <LoginPage onLogin={handleLogin} />
      ) : (
        <ReceiptForm onLogout={handleLogout} />
      )}
      <footer className="w-full py-4 text-center text-xs text-gray-500 border-t bg-white">
        Powered by <a href="https://websparks.ai" target="_blank" rel="noopener noreferrer" className="text-primary-500 hover:underline">WebSparks AI</a>
      </footer>
    </div>
  );
}

export default App;
