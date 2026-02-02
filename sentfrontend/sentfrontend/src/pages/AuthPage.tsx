import React, { useState, useEffect } from 'react';
import { Sun, Mail, Lock, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { useAuth, type UserRole } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

interface AuthPageProps {
  selectedRole?: UserRole;
  onBack?: () => void;
}

export const AuthPage = ({ selectedRole = 'school', onBack }: AuthPageProps) => {
  const { login, error } = useAuth();
  const { t } = useLanguage();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errorKey, setErrorKey] = useState(0); // Used to trigger animation on consecutive errors

  const [loginForm, setLoginForm] = useState({
    email: '',
    password: '',
  });

  const getRoleTitle = (role: UserRole) => {
    switch (role) {
      case 'school':
      case 'sme':
        return 'School / SME';
      case 'government':
        return 'Government Official';
      case 'technician':
        return 'Technician / Admin';
      default:
        return 'User';
    }
  };

  const getRoleGradient = (role: UserRole) => {
    switch (role) {
      case 'school':
      case 'sme':
        return 'from-blue-500 to-cyan-500';
      case 'government':
        return 'from-emerald-500 to-teal-500';
      case 'technician':
        return 'from-purple-500 to-pink-500';
      default:
        return 'from-blue-500 to-cyan-500';
    }
  };

  const handleLogin = async (e: any) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await login(loginForm.email, loginForm.password);
      // Redirect will happen automatically through state change in App.tsx
    } catch (error) {
      console.error('Login failed:', error);
      // Increment error key to trigger animation
      setErrorKey(prev => prev + 1);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50/30 to-cyan-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {onBack && (
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back to home</span>
          </button>
        )}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className={`w-12 h-12 bg-gradient-to-br ${getRoleGradient(selectedRole)} rounded-xl flex items-center justify-center`}>
              <Sun className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-gray-900 dark:text-white">PowerTrack</h1>
          </div>
          <div className="inline-block px-4 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-full mb-4">
            <span className="text-sm text-gray-700 dark:text-gray-300">{getRoleTitle(selectedRole)}</span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Sign in to access your dashboard
          </p>
        </div>

        <Card className="border-2">
          <CardHeader>
            <CardTitle>Welcome Back</CardTitle>
            <CardDescription>Enter your credentials to continue</CardDescription>
          </CardHeader>
          <CardContent>
            {/* Error Message Display with Animation */}
            {error && (
              <div 
                key={errorKey}
                className="mb-4 animate-in slide-in-from-top-4 fade-in duration-300"
              >
                <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900 rounded-lg p-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-red-800 dark:text-red-200">
                        Login Failed
                      </h3>
                      <div className="mt-2 text-sm text-red-700 dark:text-red-300">
                        <p>{error}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="login-email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <Input
                    id="login-email"
                    type="email"
                    placeholder="your@email.com"
                    className="pl-10"
                    value={loginForm.email}
                    onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="login-password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <Input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="pl-10 pr-10"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    required
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 focus:outline-none"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline">
                  Forgot password?
                </a>
              </div>

              <button
                type="submit"
                className={`w-full bg-gradient-to-r ${getRoleGradient(selectedRole as UserRole)} hover:opacity-90 text-white py-2 px-4 rounded-md transition-opacity`}
                disabled={isLoading}
              >
                {isLoading ? 'Signing in...' : t('login')}
              </button>
            </form>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-6">
          {t('createdBy')} <span className="text-blue-600 dark:text-blue-400">PowerTrack Team</span>
        </p>
      </div>
    </div>
  );
};