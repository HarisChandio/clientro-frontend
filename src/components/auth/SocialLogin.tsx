import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

interface SocialLoginProps {
  onGoogleLogin: () => void;
  onGithubLogin: () => void;
  className?: string;
}

const SocialLogin: React.FC<SocialLoginProps> = ({
  onGoogleLogin,
  onGithubLogin,
  className = '',
}) => {
  return (
    <div className={className}>
      {/* Divider */}
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-navy-600"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-navy-800 text-navy-400">Or continue with</span>
        </div>
      </div>

      {/* Social Login Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <button
          type="button"
          onClick={onGoogleLogin}
          className="flex items-center justify-center space-x-2 bg-navy-700 hover:bg-navy-600 border border-navy-600 text-white py-3 px-4 rounded-lg transition-colors"
        >
          <FontAwesomeIcon icon={['fab', 'google']} className="text-lg" />
          <span>Google</span>
        </button>
        <button
          type="button"
          onClick={onGithubLogin}
          className="flex items-center justify-center space-x-2 bg-navy-700 hover:bg-navy-600 border border-navy-600 text-white py-3 px-4 rounded-lg transition-colors"
        >
          <FontAwesomeIcon icon={['fab', 'github']} className="text-lg" />
          <span>GitHub</span>
        </button>
      </div>
    </div>
  );
};

export default SocialLogin;