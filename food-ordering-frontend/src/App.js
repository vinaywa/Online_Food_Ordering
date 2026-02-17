import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import SimpleAuthPage from './pages/SimpleAuthPage';
import SimpleHome from './components/SimpleHome';
import './App.css';

const AppContent = () => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <SimpleAuthPage />;
  }

  return <SimpleHome />;
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;








