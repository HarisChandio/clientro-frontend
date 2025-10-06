import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useNavigate } from 'react-router-dom';
import InputField from './InputField';
import SocialLogin from './SocialLogin';
import { LoginFormData } from '../../types/auth.types';

interface LoginFormProps {
  onToggleToSignup: () => void;
  className?: string;
}

const LoginForm: React.FC<LoginFormProps> = ({
  onToggleToSignup,
  className = '',
}) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Login attempt:', formData);

      // Navigate to dashboard on successful login
      navigate('/dashboard');
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider: string) => {
    console.log(`${provider} login clicked`);
    // Implement social login logic here
  };

  return (
    <div className={`p-8 lg:p-12 flex flex-col justify-center ${className}`}>
      {/* Logo */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <FontAwesomeIcon icon="briefcase" className="text-white text-xl" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Clentro</h1>
            <p className="text-sm text-navy-300">Client Management Platform</p>
          </div>
        </div>
      </div>

      {/* Login Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
        <p className="text-navy-300">
          Sign in to your account to continue managing your clients and projects
        </p>
      </div>

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Email Field */}
        <InputField
          label="Email Address"
          type="email"
          placeholder="Enter your email"
          icon="envelope"
          value={formData.email}
          onChange={(value) => setFormData(prev => ({ ...prev, email: value }))}
          required
          error={errors.email}
          focusColor="blue"
        />

        {/* Password Field */}
        <InputField
          label="Password"
          type="password"
          placeholder="Enter your password"
          icon="lock"
          value={formData.password}
          onChange={(value) => setFormData(prev => ({ ...prev, password: value }))}
          required
          error={errors.password}
          showPasswordToggle
          focusColor="blue"
        />

        {/* Remember & Forgot */}
        <div className="flex items-center justify-between">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.rememberMe}
              onChange={(e) => setFormData(prev => ({ ...prev, rememberMe: e.target.checked }))}
              className="w-4 h-4 bg-navy-700 border border-navy-600 rounded text-blue-500 focus:ring-blue-500/20"
            />
            <span className="text-sm text-navy-300">Remember me</span>
          </label>
          <button
            type="button"
            className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
          >
            Forgot password?
          </button>
        </div>

        {/* Login Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        >
          <span className="flex items-center justify-center space-x-2">
            {loading ? (
              <>
                <FontAwesomeIcon icon="spinner" className="animate-spin" />
                <span>Signing In...</span>
              </>
            ) : (
              <>
                <span>Sign In</span>
                <FontAwesomeIcon icon="arrow-right" />
              </>
            )}
          </span>
        </button>

        {/* Social Login */}
        <SocialLogin
          onGoogleLogin={() => handleSocialLogin('Google')}
          onGithubLogin={() => handleSocialLogin('GitHub')}
        />

        {/* Sign Up Link */}
        <div className="text-center pt-4">
          <p className="text-navy-300">
            Don't have an account?{' '}
            <button
              type="button"
              onClick={onToggleToSignup}
              className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
            >
              Sign up for free
            </button>
          </p>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;