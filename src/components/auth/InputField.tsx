import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IconName } from '@fortawesome/fontawesome-svg-core';
import { InputFieldProps } from '../../types/auth.types';

const InputField: React.FC<InputFieldProps> = ({
  label,
  type,
  placeholder,
  icon,
  value,
  onChange,
  required = false,
  error,
  showPasswordToggle = false,
  focusColor = 'blue',
  className = '',
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const inputType = showPasswordToggle && isPasswordVisible ? 'text' : type;
  const focusClasses = focusColor === 'blue'
    ? 'focus:border-blue-500 focus:ring-blue-500/20'
    : 'focus:border-purple-500 focus:ring-purple-500/20';

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  return (
    <div className={`space-y-2 ${className}`}>
      <label className="text-sm font-medium text-navy-200">
        {label}
        {required && <span className="text-red-400 ml-1">*</span>}
      </label>
      <div className="relative">
        <input
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          className={`w-full bg-navy-700 border border-navy-600 rounded-lg px-4 py-3 pl-12 ${
            showPasswordToggle ? 'pr-12' : 'pr-4'
          } text-white placeholder-navy-400 focus:outline-none focus:ring-2 transition-colors ${focusClasses} ${
            error ? 'border-red-500' : ''
          }`}
        />
        <FontAwesomeIcon
          icon={icon as IconName}
          className="absolute left-4 top-4 text-navy-400"
        />
        {showPasswordToggle && (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute right-4 top-4 text-navy-400 hover:text-white transition-colors"
          >
            <FontAwesomeIcon
              icon={isPasswordVisible ? 'eye-slash' : 'eye'}
            />
          </button>
        )}
      </div>
      {error && (
        <p className="text-red-400 text-sm mt-1">{error}</p>
      )}
    </div>
  );
};

export default InputField;