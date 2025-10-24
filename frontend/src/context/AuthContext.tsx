import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { apiService, ApiResponse } from '../services/apiService';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  language: 'amharic' | 'oromo' | 'somali' | 'english';
  isVerified: boolean;
  isActive: boolean;
  roles: string[];
  createdAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthContextType {
  user: User | null;
  tokens: AuthTokens | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  logout: () => void;
  refreshToken: () => Promise<void>;
  hasRole: (role: string) => boolean;
  hasAnyRole: (roles: string[]) => boolean;
}

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other';
  language?: 'amharic' | 'oromo' | 'somali' | 'english';
  address?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [tokens, setTokens] = useState<AuthTokens | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isAuthenticated = !!user && !!tokens;

  // BYPASS MODE: Initialize with mock authentication
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        // Check if user wants to bypass authentication
        const bypassAuth = localStorage.getItem('fms_bypass_auth') === 'true';
        
        if (bypassAuth) {
          // Check if user is already logged in via bypass
          const storedBypassUser = localStorage.getItem('fms_bypass_user');
          const storedBypassTokens = localStorage.getItem('fms_bypass_tokens');
          
          if (storedBypassUser && storedBypassTokens) {
            setUser(JSON.parse(storedBypassUser));
            setTokens(JSON.parse(storedBypassTokens));
          }
          
          setIsLoading(false);
          return;
        }

        // Original authentication logic (commented out for bypass)
        const storedTokens = localStorage.getItem('fms_tokens');
        const storedUser = localStorage.getItem('fms_user');

        if (storedTokens && storedUser) {
          const parsedTokens = JSON.parse(storedTokens);
          const parsedUser = JSON.parse(storedUser);

          // Verify token is still valid
          apiService.setAuthToken(parsedTokens.accessToken);
          const response = await apiService.get<ApiResponse>('/auth/me');
          
          if (response.success) {
            setTokens(parsedTokens);
            setUser(parsedUser);
          } else {
            // Token invalid, try to refresh
            try {
              await refreshToken();
            } catch {
              // Refresh failed, clear storage
              localStorage.removeItem('fms_tokens');
              localStorage.removeItem('fms_user');
            }
          }
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        localStorage.removeItem('fms_tokens');
        localStorage.removeItem('fms_user');
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      setIsLoading(true);
      
      // BYPASS MODE: Check if we should bypass authentication
      const bypassAuth = localStorage.getItem('fms_bypass_auth') === 'true';
      
      if (bypassAuth) {
        // Create mock user based on email
        const roleMap: { [key: string]: string } = {
          'admin@fms.com': 'admin',
          'supervisor@fms.com': 'supervisor',
          'farmer@fms.com': 'farmer',
          'investor@fms.com': 'investor',
          'buyer@fms.com': 'buyer',
          'cooperative@fms.com': 'cooperative',
          'government@fms.com': 'government',
          'ngo@fms.com': 'ngo',
          'researcher@fms.com': 'researcher',
          'alemayehu.supervisor@fms.et': 'supervisor',
          'meron.supervisor@fms.et': 'supervisor',
          'tewodros.supervisor@fms.et': 'supervisor',
        };

        const role = roleMap[email] || 'supervisor';
        
        const mockUser: User = {
          id: `demo-${role}-001`,
          firstName: role.charAt(0).toUpperCase() + role.slice(1),
          lastName: 'User',
          email: email,
          phone: '+251911000000',
          language: 'english',
          isVerified: true,
          isActive: true,
          roles: [role],
          createdAt: new Date().toISOString(),
        };

        const mockTokens: AuthTokens = {
          accessToken: 'mock-access-token',
          refreshToken: 'mock-refresh-token',
        };

        setUser(mockUser);
        setTokens(mockTokens);
        
        // Store in localStorage for bypass mode
        localStorage.setItem('fms_bypass_tokens', JSON.stringify(mockTokens));
        localStorage.setItem('fms_bypass_user', JSON.stringify(mockUser));
        
        setIsLoading(false);
        return;
      }

      // Original login logic
      const response = await apiService.post<ApiResponse<{ user: User; tokens: AuthTokens }>>('/auth/login', { email, password });
      
      if (response.success && response.data) {
        const { user: userData, tokens: authTokens } = response.data;
        
        setUser(userData);
        setTokens(authTokens);
        
        // Store in localStorage
        localStorage.setItem('fms_tokens', JSON.stringify(authTokens));
        localStorage.setItem('fms_user', JSON.stringify(userData));
        
        // Set auth token for API calls
        apiService.setAuthToken(authTokens.accessToken);
      } else {
        throw new Error(response.message || 'Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: RegisterData) => {
    try {
      setIsLoading(true);
      const response = await apiService.post<ApiResponse<{ user: User; tokens: AuthTokens }>>('/auth/register', userData);
      
      if (response.success && response.data) {
        const { user: newUser, tokens: authTokens } = response.data;
        
        setUser(newUser);
        setTokens(authTokens);
        
        // Store in localStorage
        localStorage.setItem('fms_tokens', JSON.stringify(authTokens));
        localStorage.setItem('fms_user', JSON.stringify(newUser));
        
        // Set auth token for API calls
        apiService.setAuthToken(authTokens.accessToken);
      } else {
        throw new Error(response.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setTokens(null);
    localStorage.removeItem('fms_tokens');
    localStorage.removeItem('fms_user');
    localStorage.removeItem('fms_bypass_tokens');
    localStorage.removeItem('fms_bypass_user');
    apiService.clearAuthToken();
  };

  const refreshToken = async () => {
    try {
      if (!tokens?.refreshToken) {
        throw new Error('No refresh token available');
      }

      const response = await apiService.post<ApiResponse<AuthTokens>>('/auth/refresh', {
        refreshToken: tokens.refreshToken
      });

      if (response.success && response.data) {
        const newTokens = response.data;
        setTokens(newTokens);
        localStorage.setItem('fms_tokens', JSON.stringify(newTokens));
        apiService.setAuthToken(newTokens.accessToken);
      } else {
        throw new Error('Token refresh failed');
      }
    } catch (error) {
      console.error('Token refresh error:', error);
      logout();
      throw error;
    }
  };

  const hasRole = (role: string): boolean => {
    return user?.roles?.includes(role) || false;
  };

  const hasAnyRole = (roles: string[]): boolean => {
    return roles.some(role => hasRole(role));
  };

  const value: AuthContextType = {
    user,
    tokens,
    isLoading,
    isAuthenticated,
    login,
    register,
    logout,
    refreshToken,
    hasRole,
    hasAnyRole,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
