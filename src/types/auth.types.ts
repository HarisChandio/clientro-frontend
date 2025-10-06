export type BusinessType = 'freelancer' | 'agency' | 'consultant';

export interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface SignupFormData {
  firstName: string;
  lastName: string;
  email: string;
  businessName?: string;
  password: string;
  confirmPassword: string;
  businessType: BusinessType | '';
  agreeToTerms: boolean;
  allowMarketing: boolean;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  businessName?: string;
  businessType: BusinessType;
  avatar?: string;
  createdAt: string;
  isEmailVerified: boolean;
}

export interface AuthContextType {
  user: User | null;
  login: (credentials: LoginFormData) => Promise<void>;
  signup: (userData: SignupFormData) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

export interface InputFieldProps {
  label: string;
  type: string;
  placeholder: string;
  icon: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  error?: string;
  showPasswordToggle?: boolean;
  focusColor?: 'blue' | 'purple';
  className?: string;
}