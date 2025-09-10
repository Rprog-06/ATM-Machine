import React, { useState } from 'react';
import LoginScreen from './components/LoginScreen';
import RegisterScreen from './components/RegisterScreen';
import MainMenu from './components/MainMenu';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentView, setCurrentView] = useState('login'); // 'login', 'register'

  const handleLogin = (userInfo) => {
    setCurrentUser(userInfo);
    setCurrentView('main');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('login');
  };

  const handleRegister = () => {
    setCurrentView('register');
  };

  const handleBackToLogin = () => {
    setCurrentView('login');
  };

  const renderCurrentView = () => {
    if (currentUser) {
      return (
        <MainMenu 
          userInfo={currentUser} 
          onLogout={handleLogout} 
        />
      );
    }

    switch (currentView) {
      case 'register':
        return (
          <RegisterScreen 
            onRegister={handleRegister}
            onBackToLogin={handleBackToLogin}
          />
        );
      case 'login':
      default:
        return (
          <LoginScreen 
            onLogin={handleLogin}
            onRegister={handleRegister}
          />
        );
    }
  };

  return (
    <div className="container">
      <div className="atm-machine">
        {renderCurrentView()}
      </div>
    </div>
  );
}

export default App;
