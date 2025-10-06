import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IconName } from '@fortawesome/fontawesome-svg-core';

interface BadgeProps {
  text: string;
  color: 'blue' | 'green' | 'red' | 'orange' | 'yellow' | 'purple' | 'gray';
  size?: 'sm' | 'md';
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ text, color, size = 'sm', className = '' }) => {
  const colorClasses = {
    blue: 'bg-blue-500 bg-opacity-20 text-blue-400',
    green: 'bg-green-500 bg-opacity-20 text-green-400',
    red: 'bg-red-500 bg-opacity-20 text-red-400',
    orange: 'bg-orange-500 bg-opacity-20 text-orange-400',
    yellow: 'bg-yellow-500 bg-opacity-20 text-yellow-400',
    purple: 'bg-purple-500 bg-opacity-20 text-purple-400',
    gray: 'bg-gray-500 bg-opacity-20 text-gray-400'
  };

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1 text-sm'
  };

  return (
    <span className={`${colorClasses[color]} ${sizeClasses[size]} rounded-full font-medium ${className}`}>
      {text}
    </span>
  );
};

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg';
  icon?: IconName;
  iconPosition?: 'left' | 'right';
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  disabled = false,
  onClick,
  className = ''
}) => {
  const variantClasses = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white',
    secondary: 'bg-navy-700 hover:bg-navy-600 text-navy-300 hover:text-white',
    danger: 'bg-red-600 hover:bg-red-700 text-white',
    success: 'bg-green-600 hover:bg-green-700 text-white'
  };

  const sizeClasses = {
    sm: 'px-3 py-1 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        rounded-lg transition-colors flex items-center space-x-2
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
    >
      {icon && iconPosition === 'left' && <FontAwesomeIcon icon={icon} />}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <FontAwesomeIcon icon={icon} />}
    </button>
  );
};

export { Badge, Button };