import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import InputField from './InputField';
import SocialLogin from './SocialLogin';
import { SignupFormData, BusinessType } from '../../types/auth.types';

interface SignupFormProps {
  onToggleToLogin: () => void;
  onSuccess: () => void;
  className?: string;
}

const SignupForm: React.FC<SignupFormProps> = ({
  onToggleToLogin,
  onSuccess,
  className = '',
}) => {
  const [formData, setFormData] = useState<SignupFormData>({
    firstName: '',
    lastName: '',
    email: '',
    businessName: '',
    password: '',
    confirmPassword: '',
    businessType: '',
    agreeToTerms: false,
    allowMarketing: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.businessType) {
      newErrors.businessType = 'Please select your business type';
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the Terms of Service';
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
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Signup attempt:', formData);

      // Show success modal
      onSuccess();
    } catch (error) {
      console.error('Signup failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSocialSignup = (provider: string) => {
    console.log(`${provider} signup clicked`);
    // Implement social signup logic here
  };

  const businessTypeOptions = [
    {
      value: 'freelancer' as BusinessType,
      label: 'Freelancer',
      description: 'Individual contractor',
    },
    {
      value: 'agency' as BusinessType,
      label: 'Agency',
      description: 'Small team/agency',
    },
    {
      value: 'consultant' as BusinessType,
      label: 'Consultant',
      description: 'Business consultant',
    },
  ];

  return (
    <div className={`p-8 lg:p-12 flex flex-col justify-center ${className}`}>
      {/* Logo */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
            <FontAwesomeIcon icon="briefcase" className="text-white text-xl" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Clentro</h1>
            <p className="text-sm text-navy-300">Client Management Platform</p>
          </div>
        </div>
      </div>

      {/* Signup Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Create Account</h2>
        <p className="text-navy-300">
          Join Clentro and start managing your freelance business like a pro
        </p>
      </div>

      {/* Signup Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField
            label="First Name"
            type="text"
            placeholder="John"
            icon="user"
            value={formData.firstName}
            onChange={(value) => setFormData(prev => ({ ...prev, firstName: value }))}
            required
            error={errors.firstName}
            focusColor="purple"
          />
          <InputField
            label="Last Name"
            type="text"
            placeholder="Doe"
            icon="user"
            value={formData.lastName}
            onChange={(value) => setFormData(prev => ({ ...prev, lastName: value }))}
            required
            error={errors.lastName}
            focusColor="purple"
          />
        </div>

        {/* Email Field */}
        <InputField
          label="Email Address"
          type="email"
          placeholder="john.doe@example.com"
          icon="envelope"
          value={formData.email}
          onChange={(value) => setFormData(prev => ({ ...prev, email: value }))}
          required
          error={errors.email}
          focusColor="purple"
        />

        {/* Business Name Field */}
        <InputField
          label="Business Name (Optional)"
          type="text"
          placeholder="Your Business Name"
          icon="building"
          value={formData.businessName || ''}
          onChange={(value) => setFormData(prev => ({ ...prev, businessName: value }))}
          focusColor="purple"
        />

        {/* Password Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField
            label="Password"
            type="password"
            placeholder="Create password"
            icon="lock"
            value={formData.password}
            onChange={(value) => setFormData(prev => ({ ...prev, password: value }))}
            required
            error={errors.password}
            showPasswordToggle
            focusColor="purple"
          />
          <InputField
            label="Confirm Password"
            type="password"
            placeholder="Confirm password"
            icon="lock"
            value={formData.confirmPassword}
            onChange={(value) => setFormData(prev => ({ ...prev, confirmPassword: value }))}
            required
            error={errors.confirmPassword}
            showPasswordToggle
            focusColor="purple"
          />
        </div>

        {/* Business Type Selection */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-navy-200">
            What best describes you? <span className="text-red-400">*</span>
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {businessTypeOptions.map((option) => (
              <label
                key={option.value}
                className={`flex items-center space-x-3 p-3 bg-navy-700 border rounded-lg cursor-pointer transition-colors ${
                  formData.businessType === option.value
                    ? 'border-purple-500 bg-purple-500 bg-opacity-10'
                    : 'border-navy-600 hover:border-purple-500'
                }`}
              >
                <input
                  type="radio"
                  name="businessType"
                  value={option.value}
                  checked={formData.businessType === option.value}
                  onChange={(e) => setFormData(prev => ({ ...prev, businessType: e.target.value as BusinessType }))}
                  className="text-purple-500 focus:ring-purple-500/20"
                />
                <div>
                  <div className="text-white font-medium">{option.label}</div>
                  <div className="text-navy-300 text-xs">{option.description}</div>
                </div>
              </label>
            ))}
          </div>
          {errors.businessType && (
            <p className="text-red-400 text-sm mt-1">{errors.businessType}</p>
          )}
        </div>

        {/* Terms and Privacy */}
        <div className="space-y-4">
          <label className="flex items-start space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.agreeToTerms}
              onChange={(e) => setFormData(prev => ({ ...prev, agreeToTerms: e.target.checked }))}
              className="w-4 h-4 mt-1 bg-navy-700 border border-navy-600 rounded text-purple-500 focus:ring-purple-500/20"
            />
            <div className="text-sm text-navy-300">
              I agree to the{' '}
              <button type="button" className="text-purple-400 hover:text-purple-300 transition-colors">
                Terms of Service
              </button>{' '}
              and{' '}
              <button type="button" className="text-purple-400 hover:text-purple-300 transition-colors">
                Privacy Policy
              </button>
            </div>
          </label>
          {errors.agreeToTerms && (
            <p className="text-red-400 text-sm">{errors.agreeToTerms}</p>
          )}
          <label className="flex items-start space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.allowMarketing}
              onChange={(e) => setFormData(prev => ({ ...prev, allowMarketing: e.target.checked }))}
              className="w-4 h-4 mt-1 bg-navy-700 border border-navy-600 rounded text-purple-500 focus:ring-purple-500/20"
            />
            <div className="text-sm text-navy-300">
              Send me product updates and marketing communications (optional)
            </div>
          </label>
        </div>

        {/* Sign Up Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-purple-500/20"
        >
          <span className="flex items-center justify-center space-x-2">
            {loading ? (
              <>
                <FontAwesomeIcon icon="spinner" className="animate-spin" />
                <span>Creating Account...</span>
              </>
            ) : (
              <>
                <span>Create Account</span>
                <FontAwesomeIcon icon="arrow-right" />
              </>
            )}
          </span>
        </button>

        {/* Social Signup */}
        <SocialLogin
          onGoogleLogin={() => handleSocialSignup('Google')}
          onGithubLogin={() => handleSocialSignup('GitHub')}
        />

        {/* Login Link */}
        <div className="text-center pt-4">
          <p className="text-navy-300">
            Already have an account?{' '}
            <button
              type="button"
              onClick={onToggleToLogin}
              className="text-purple-400 hover:text-purple-300 font-medium transition-colors"
            >
              Sign in
            </button>
          </p>
        </div>
      </form>
    </div>
  );
};

export default SignupForm;