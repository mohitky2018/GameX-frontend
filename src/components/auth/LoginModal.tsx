import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { LoginCredentials, LoginModalProps } from '../../types';



export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onSwitchToRegister,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LoginCredentials>();

  const onSubmit = async (data: LoginCredentials) => {
    setIsLoading(true);
    setError('');
    setIsSuccess(false);

    try {
      const payload = {
        loginIdentifier: data.email,
        password: data.password,
      };

      const response = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/Account/Login`,
        payload,
        { headers: { 'Content-Type': 'application/json' } }
      );

      const token = response.data?.token;
      if (token) {
        localStorage.setItem('authToken', token);

        // ✅ show success animation
        setIsSuccess(true);

        // wait 1.5 sec then close
        setTimeout(() => {
          reset();
          onClose();
          setIsSuccess(false);
        }, 1500);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    reset();
    setError('');
    setIsSuccess(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={handleClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-background-secondary border border-gray-700 rounded-xl p-6 w-full max-w-md shadow-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Welcome Back</h2>
              <button
                onClick={handleClose}
                className="text-text-secondary hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* ✅ Success Animation */}
            <AnimatePresence>
              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center text-green-400 space-y-2 mb-4"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, rotate: 360 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 10 }}
                    className="bg-green-500/20 p-4 rounded-full"
                  >
                    ✅
                  </motion.div>
                  <p className="text-lg font-semibold">Login Successful!</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form (hide when success) */}
            {!isSuccess && (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {error && (
                  <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-red-400 text-sm">
                    {error}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Email / Phone / Username
                  </label>
                  <input
                    type="text"
                    {...register('email', { required: 'Login identifier is required' })}
                    className="input-field"
                    placeholder="Enter your email or phone"
                  />
                  {errors.email && (
                    <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">Password</label>
                  <input
                    type="password"
                    {...register('password', {
                      required: 'Password is required',
                      minLength: { value: 6, message: 'Password must be at least 6 characters' },
                    })}
                    className="input-field"
                    placeholder="Enter your password"
                  />
                  {errors.password && (
                    <p className="text-red-400 text-sm mt-1">{errors.password.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Signing in...' : 'Sign In'}
                </button>
              </form>
            )}

            {!isSuccess && (
              <p className="mt-6 text-center text-sm text-text-secondary">
                Don’t have an account?{' '}
                <button
                  onClick={onSwitchToRegister}
                  className="text-primary-orange hover:text-primary-orange-light transition-colors font-medium"
                >
                  Sign up
                </button>
              </p>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
