import React, { useState } from 'react';
import SimpleLogin from '../components/SimpleLogin';
import SimpleSignup from '../components/SimpleSignup';

const SimpleAuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);

  const toggleForm = () => {
    setIsLogin(!isLogin);
  };

  const handleSignupSuccess = () => {
    setIsLogin(true);
  };

  return (
    <>
      {isLogin ? (
        <SimpleLogin onToggleForm={toggleForm} />
      ) : (
        <SimpleSignup onToggleForm={toggleForm} onSignupSuccess={handleSignupSuccess} />
      )}
    </>
  );
};

export default SimpleAuthPage;








