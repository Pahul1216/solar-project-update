import React, { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/authService';
import type { UserResponse } from '../services/authService';

export type UserRole = 'school' | 'sme' | 'technician' | 'government' | 'community';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  organization?: string;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string, role: UserRole, organization?: string) => Promise<void>;
  logout: () => void;
  showWalkthrough: boolean;
  completeWalkthrough: () => void;
  loading: boolean;
  error: string | null;
}

const AuthContext = createContext(undefined as unknown as AuthContextType);

interface AuthProviderProps {
  children: any;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState(null as User | null);
  const [showWalkthrough, setShowWalkthrough] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null as string | null);

  // Load user from localStorage on mount
  useEffect(() => {
    const initializeAuth = async () => {
      const storedUser = localStorage.getItem('powertrack_user');
      const walkthroughCompleted = localStorage.getItem('powertrack_walkthrough');
      
      // Check if storedUser is actually "undefined" string or null/empty
      if (storedUser && storedUser !== "undefined") {
        try {
          const userData = JSON.parse(storedUser);
          setUser({
            id: userData.id || userData._id,
            name: userData.name,
            email: userData.email,
            role: userData.role as UserRole,
            organization: typeof userData.organization === 'object' && userData.organization !== null 
              ? (userData.organization as any).name 
              : userData.organization || '',
          });
          
          if (!walkthroughCompleted) {
            setShowWalkthrough(true);
          }
        } catch (err) {
          console.error('Error parsing stored user data:', err);
          // Clear invalid data
          localStorage.removeItem('powertrack_user');
        }
      } else {
        // Check if user is authenticated via token
        const currentUser = authService.getCurrentUser();
        if (currentUser) {
          setUser({
            id: currentUser.id,
            name: currentUser.name,
            email: currentUser.email,
            role: currentUser.role as UserRole,
            organization: typeof currentUser.organization === 'object' && currentUser.organization !== null 
              ? (currentUser.organization as any).name 
              : currentUser.organization || '',
          });
        }
      }
    };

    initializeAuth();
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await authService.login({ email, password });
      
      // Map backend user data to frontend User interface
      const userData: User = {
        id: response.user.id,
        name: response.user.name,
        email: response.user.email,
        role: response.user.role as UserRole,
        organization: typeof response.user.organization === 'object' && response.user.organization !== null 
          ? (response.user.organization as any).name 
          : response.user.organization || '',
      };
      
      setUser(userData);
      
      // Show walkthrough for new users
      const walkthroughCompleted = localStorage.getItem('powertrack_walkthrough');
      if (!walkthroughCompleted) {
        setShowWalkthrough(true);
      }
      
      // Redirect to appropriate dashboard based on role
      // This will be handled by the App component based on user state
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Login failed';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (name: string, email: string, password: string, role: UserRole, organization?: string) => {
    setLoading(true);
    setError(null);
    try {
      const requestData: any = { name, email, password, role };
      if ((role === 'school' || role === 'sme') && organization) {
        requestData.organization = organization;
      }
      
      const response = await authService.register(requestData);
      
      // Map backend user data to frontend User interface
      const userData: User = {
        id: response.user.id,
        name: response.user.name,
        email: response.user.email,
        role: response.user.role as UserRole,
        organization: typeof response.user.organization === 'object' && response.user.organization !== null 
          ? (response.user.organization as any).name 
          : response.user.organization || '',
      };
      
      setUser(userData);
      setShowWalkthrough(true);
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Signup failed';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const completeWalkthrough = () => {
    setShowWalkthrough(false);
    localStorage.setItem('powertrack_walkthrough', 'completed');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
        showWalkthrough,
        completeWalkthrough,
        loading,
        error,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};