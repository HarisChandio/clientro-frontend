import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

interface AuthLayoutProps {
  children: React.ReactNode;
  isSignup?: boolean;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children, isSignup = false }) => {
  const LoginVisual = () => (
    <div className="hidden lg:flex bg-gradient-to-br from-blue-600 to-purple-700 p-12 flex-col justify-center items-center text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 border border-white rounded-full"></div>
        <div className="absolute top-32 right-16 w-16 h-16 border border-white rounded-full"></div>
        <div className="absolute bottom-20 left-20 w-12 h-12 border border-white rounded-full"></div>
        <div className="absolute bottom-40 right-10 w-24 h-24 border border-white rounded-full"></div>
      </div>

      <div className="relative z-10 text-center">
        <div className="w-32 h-32 mx-auto mb-8 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center">
          <FontAwesomeIcon icon="chart-line" className="text-6xl" />
        </div>
        <h3 className="text-3xl font-bold mb-4">Manage Your Freelance Business</h3>
        <p className="text-xl text-blue-100 mb-8">
          Track clients, manage projects, and grow your revenue with powerful analytics and insights.
        </p>

        <div className="space-y-4 text-left">
          {[
            'Client relationship management',
            'Project tracking and timelines',
            'Financial analytics and reporting',
            'Invoice generation and tracking',
          ].map((feature, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <FontAwesomeIcon icon="check" className="text-sm" />
              </div>
              <span className="text-blue-100">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const SignupVisual = () => (
    <div className="hidden lg:flex bg-gradient-to-br from-purple-600 to-pink-600 p-12 flex-col justify-center items-center text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 w-20 h-20 border border-white rounded-full"></div>
        <div className="absolute top-32 left-16 w-16 h-16 border border-white rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-12 h-12 border border-white rounded-full"></div>
        <div className="absolute bottom-40 left-10 w-24 h-24 border border-white rounded-full"></div>
      </div>

      <div className="relative z-10 text-center">
        <div className="w-32 h-32 mx-auto mb-8 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center">
          <FontAwesomeIcon icon="rocket" className="text-6xl" />
        </div>
        <h3 className="text-3xl font-bold mb-4">Start Your Journey</h3>
        <p className="text-xl text-purple-100 mb-8">
          Join thousands of freelancers who trust Clentro to manage their business and accelerate growth.
        </p>

        <div className="grid grid-cols-2 gap-6 text-center">
          {[
            { value: '10K+', label: 'Active Users' },
            { value: '50K+', label: 'Projects Managed' },
            { value: '$2M+', label: 'Revenue Tracked' },
            { value: '99.9%', label: 'Uptime' },
          ].map((stat, index) => (
            <div key={index} className="bg-white bg-opacity-10 rounded-lg p-4">
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-purple-200 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-navy-900 text-gray-100">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-0 bg-navy-800 rounded-2xl border border-navy-700 overflow-hidden shadow-2xl">
        {isSignup ? (
          <>
            <SignupVisual />
            {children}
          </>
        ) : (
          <>
            {children}
            <LoginVisual />
          </>
        )}
      </div>
    </div>
  );
};

export default AuthLayout;