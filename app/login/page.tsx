'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { TextField, Alert } from '@mui/material';
import { useAuthStore } from '@/app/store/authStore';
import { Lock as LockIcon, Person as PersonIcon } from '@mui/icons-material';

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading, error } = useAuthStore();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setIsSubmitting(true);

    try {
      const result = await signIn('credentials', {
        username,
        password,
        redirect: false,
      });

      if (result?.error) {
        setLoginError('Invalid username or password');
        setIsSubmitting(false);
        return;
      }

      if (result?.ok) {
        try {
          await login(username, password);
        } catch (loginError) {
          console.warn('Failed to sync to Zustand:', loginError);
        }

        router.push('/dashboard');
      }
    } catch (error) {
      console.error('Login failed:', error);
      setLoginError('An error occurred during login');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 p-4 sm:p-6">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-20"></div>
      
      <div className="w-full max-w-md relative z-10">
        <div className="bg-white/95 backdrop-blur-xl rounded-xl sm:rounded-2xl shadow-2xl p-6 sm:p-8 border border-white/20 animate-scale-in">
          {/* Logo/Header */}
          <div className="text-center mb-6 sm:mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl sm:rounded-2xl mb-3 sm:mb-4 shadow-lg">
              <LockIcon className="text-white text-2xl sm:text-3xl" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">Admin Login</h1>
            <p className="text-gray-500 text-xs sm:text-sm">
              Welcome back! Please sign in to continue
            </p>
          </div>

          {/* Error Alert */}
          {(error || loginError) && (
            <div className="mb-6 animate-slide-down">
              <Alert severity="error" className="rounded-lg">
                {loginError || error}
              </Alert>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 sm:pl-4 flex items-center pointer-events-none z-10">
                <PersonIcon sx={{ color: '#3b82f6', fontSize: { xs: '1.25rem', sm: '1.5rem' } }} />
              </div>
              <TextField
                fullWidth
                label="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                disabled={isSubmitting || isLoading}
                className="w-full"
                size="small"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    paddingLeft: { xs: '2.5rem', sm: '3rem' },
                    borderRadius: '0.75rem',
                    fontSize: { xs: '0.875rem', sm: '1rem' },
                    '&:hover fieldset': {
                      borderColor: '#3b82f6',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#3b82f6',
                      borderWidth: '2px',
                    },
                  },
                  '& .MuiInputLabel-root': {
                    left: { xs: '2rem', sm: '2.5rem' },
                    fontSize: { xs: '0.875rem', sm: '1rem' },
                    '&.MuiInputLabel-shrink': {
                      left: '0',
                    },
                  },
                }}
              />
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 sm:pl-4 flex items-center pointer-events-none z-10">
                <LockIcon sx={{ color: '#3b82f6', fontSize: { xs: '1.25rem', sm: '1.5rem' } }} />
              </div>
              <TextField
                fullWidth
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isSubmitting || isLoading}
                size="small"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    paddingLeft: { xs: '2.5rem', sm: '3rem' },
                    borderRadius: '0.75rem',
                    fontSize: { xs: '0.875rem', sm: '1rem' },
                    '&:hover fieldset': {
                      borderColor: '#3b82f6',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#3b82f6',
                      borderWidth: '2px',
                    },
                  },
                  '& .MuiInputLabel-root': {
                    left: { xs: '2rem', sm: '2.5rem' },
                    fontSize: { xs: '0.875rem', sm: '1rem' },
                    '&.MuiInputLabel-shrink': {
                      left: '0',
                    },
                  },
                }}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting || isLoading}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isSubmitting || isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Logging in...
                </span>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-xs text-blue-800 font-medium mb-1">Demo Credentials:</p>
            <p className="text-xs text-blue-600 break-all">Username: <span className="font-mono font-semibold">emilys</span></p>
            <p className="text-xs text-blue-600 break-all">Password: <span className="font-mono font-semibold">emilyspass</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}