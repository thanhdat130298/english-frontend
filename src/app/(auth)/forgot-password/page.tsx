"use client"
import { useState } from 'react';
import axios from 'axios';
import Link from 'next/link';

interface FormData {
  email: string;
}

interface FormErrors {
  email?: string;
  general?: string;
}

interface ApiError {
  response?: {
    data?: {
      message?: string;
    };
  };
}

export default function ForgotPasswordPage() {
  const [formData, setFormData] = useState<FormData>({
    email: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isEmailSent, setIsEmailSent] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Email validation
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      // TODO: Replace with actual API endpoint
      await axios.post('/api/auth/forgot-password', {
        email: formData.email
      });
      
      // Show success message
      setIsEmailSent(true);
    } catch (error: unknown) {
      console.error('Forgot password error:', error);
      setErrors({
        general: (error as ApiError)?.response?.data?.message || 'Failed to send reset email. Please try again.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendEmail = () => {
    setIsEmailSent(false);
    setFormData({ email: '' });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F04770] to-[#073A4B] p-4">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-2xl">🔐 VocabVault</h1>
          <h2 className="text-2xl font-bold text-white drop-shadow-xl">
            {isEmailSent ? 'Check Your Email' : 'Forgot Password'}
          </h2>
          <p className="text-white font-medium mt-2 drop-shadow-lg">
            {isEmailSent 
              ? 'We&apos;ve sent you a password reset link'
              : 'Enter your email to receive a password reset link'
            }
          </p>
        </div>

        {/* Form or Success Message */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-gray-200">
          {!isEmailSent ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* General Error */}
              {errors.general && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  {errors.general}
                </div>
              )}

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-bold text-gray-900 mb-2">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleInputChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#F04770] focus:border-transparent transition-all duration-200 ${
                  errors.email 
                    ? 'border-red-300 bg-red-50' 
                    : 'border-gray-300 hover:border-accent'
                }`}
                  placeholder="Enter your email address"
                  disabled={isLoading}
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-[#F04770] to-[#F78C6A] hover:from-[#E63E5F] hover:to-[#F57A5A] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#F04770] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </div>
                ) : (
                  'Send Reset Link'
                )}
              </button>
            </form>
          ) : (
            /* Success Message */
            <div className="text-center space-y-6">
              {/* Success Icon */}
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100">
                <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>

              {/* Success Message */}
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-gray-900">Email Sent!</h3>
                <p className="text-sm font-medium text-gray-700">
                  We&apos;ve sent a password reset link to{' '}
                  <span className="font-semibold text-gray-900">{formData.email}</span>
                </p>
                <p className="text-sm font-medium text-gray-700">
                  Please check your email and click the link to reset your password.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  onClick={handleResendEmail}
                  className="w-full flex justify-center py-2 px-4 border border-primary rounded-lg text-sm font-medium text-primary hover:bg-primary hover:text-white transition-all duration-200"
                >
                  Send Another Email
                </button>
                <Link
                  href="/login"
                  className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all duration-200"
                >
                  Back to Login
                </Link>
              </div>
            </div>
          )}

          {/* Back to Login Link */}
          {!isEmailSent && (
            <div className="mt-6 text-center">
              <p className="text-sm font-medium text-gray-800">
                Remember your password?{' '}
                <Link href="/login" className="font-bold text-info hover:text-primary transition-colors">
                  Sign in here
                </Link>
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center text-white font-medium text-sm drop-shadow-lg">
          <p>© 2024 VocabVault. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
