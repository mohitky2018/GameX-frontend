import { api } from './api';
import { apiEndpoints } from '../config/environment';
import { User, LoginCredentials, RegisterData } from '../types';

export interface LoginRequest {
  loginIdentifier: string;
  password: string;
}

export interface SignupRequest {
  username: string;
  email: string;
  password: string;
  phoneNumber: string;
  role: number;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  email: string;
  token: string;
  password: string;
  confirmPassword: string;
}

export interface VerifyCodeRequest {
  email: string;
  code: string;
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<{ user: User; token: string }> {
    const loginRequest: LoginRequest = {
      loginIdentifier: credentials.email,
      password: credentials.password,
    };
    
    try {
      const response = await api.post(apiEndpoints.account.login, loginRequest);
      
      // Transform the response to match our User interface
      const userData = response.data;
      const user: User = {
        id: userData.id || userData.userId || '',
        username: userData.username || userData.name || '',
        email: userData.email || credentials.email,
        avatar: userData.avatar || '/default-avatar.png',
        level: userData.level || 1,
        xp: userData.xp || 0,
        gamesPlayed: [],
        achievements: [],
        stats: {
          totalGames: 0,
          wins: 0,
          losses: 0,
          winRate: 0,
          averageScore: 0,
          hoursPlayed: 0,
          rank: userData.rank || 'Unranked',
          rankPoints: userData.rankPoints || 0,
        },
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      return {
        user,
        token: userData.token || userData.accessToken || '',
      };
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  async register(data: RegisterData): Promise<void> {
    const signupRequest: SignupRequest = {
      username: data.username,
      email: data.email,
      password: data.password,
      phoneNumber: data.phoneNumber,
      role: 1, // Try role 1 instead of 0
    };
    
    const response = await api.post(apiEndpoints.account.signup, signupRequest);
    
    // Check if registration was successful
    if (!response.data.isSuccess) {
      throw new Error(response.data.message || 'Registration failed');
    }
    
    // Registration successful, no need to return anything
  },

  async getProfile(): Promise<User> {
    const response = await api.get(apiEndpoints.account.getProfile);
    const userData = response.data;
    
    return {
      id: userData.id || userData.userId || '',
      username: userData.username || userData.name || '',
      email: userData.email || '',
      avatar: userData.avatar || '/default-avatar.png',
      level: userData.level || 1,
      xp: userData.xp || 0,
      gamesPlayed: [],
      achievements: [],
      stats: {
        totalGames: userData.totalGames || 0,
        wins: userData.wins || 0,
        losses: userData.losses || 0,
        winRate: userData.winRate || 0,
        averageScore: userData.averageScore || 0,
        hoursPlayed: userData.hoursPlayed || 0,
        rank: userData.rank || 'Unranked',
        rankPoints: userData.rankPoints || 0,
      },
      createdAt: new Date(userData.createdAt || Date.now()),
      updatedAt: new Date(userData.updatedAt || Date.now()),
    };
  },

  async verifyToken(token: string): Promise<User> {
    // Set the token temporarily for this request
    const response = await api.get(apiEndpoints.account.getProfile, {
      headers: { Authorization: `Bearer ${token}` },
    });
    
    const userData = response.data;
    return {
      id: userData.id || userData.userId || '',
      username: userData.username || userData.name || '',
      email: userData.email || '',
      avatar: userData.avatar || '/default-avatar.png',
      level: userData.level || 1,
      xp: userData.xp || 0,
      gamesPlayed: [],
      achievements: [],
      stats: {
        totalGames: userData.totalGames || 0,
        wins: userData.wins || 0,
        losses: userData.losses || 0,
        winRate: userData.winRate || 0,
        averageScore: userData.averageScore || 0,
        hoursPlayed: userData.hoursPlayed || 0,
        rank: userData.rank || 'Unranked',
        rankPoints: userData.rankPoints || 0,
      },
      createdAt: new Date(userData.createdAt || Date.now()),
      updatedAt: new Date(userData.updatedAt || Date.now()),
    };
  },

  async forgotPassword(email: string): Promise<void> {
    const request: ForgotPasswordRequest = { email };
    await api.post(apiEndpoints.account.forgotPassword, request);
  },

  async resetPassword(email: string, token: string, password: string, confirmPassword: string): Promise<void> {
    const request: ResetPasswordRequest = {
      email,
      token,
      password,
      confirmPassword,
    };
    await api.post(apiEndpoints.account.resetPassword, request);
  },

  async verifyCode(email: string, code: string): Promise<void> {
    const request: VerifyCodeRequest = { email, code };
    await api.post(apiEndpoints.account.verifyCode, request);
  },

  async refreshToken(): Promise<string> {
    const response = await api.get(apiEndpoints.account.refreshToken);
    return response.data.token || response.data.accessToken || '';
  },
};
