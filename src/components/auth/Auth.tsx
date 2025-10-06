import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import AuthLayout from './AuthLayout';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';

const Auth: React.FC = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleToggleToSignup = () => {
    setIsSignup(true);
  };

  const handleToggleToLogin = () => {
    setIsSignup(false);
  };

  const handleSignupSuccess = () => {
    setShowSuccessModal(true);
  };

  const handleCloseSuccessModal = () => {
    setShowSuccessModal(false);
    setIsSignup(false); // Go back to login after success
  };

  return (
    <>
      <AuthLayout isSignup={isSignup}>
        {isSignup ? (
          <SignupForm
            onToggleToLogin={handleToggleToLogin}
            onSuccess={handleSignupSuccess}
          />
        ) : (
          <LoginForm onToggleToSignup={handleToggleToSignup} />
        )}
      </AuthLayout>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center p-6 z-50">
          <div className="bg-navy-800 border border-navy-700 rounded-xl p-8 max-w-md w-full text-center animate-fadeIn">
            <div className="w-16 h-16 bg-green-500 bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <FontAwesomeIcon icon="check" className="text-green-400 text-2xl" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Welcome to Clentro!</h3>
            <p className="text-navy-300 mb-6">
              Your account has been created successfully. Check your email to verify your account.
            </p>
            <button
              onClick={handleCloseSuccessModal}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Auth;