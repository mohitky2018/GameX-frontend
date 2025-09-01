// COMMENTED OUT FOR DEMO - Using mock services instead
// import { api } from './api';
import { User } from '../types';
import { authService } from './authService';

// Real API service - commented out for demo
// export const profileService = {
//   async getProfile(userId: string): Promise<User> {
//     const response = await api.get<ApiResponse<User>>(`/users/${userId}`);
//     return response.data.data;
//   },

//   async updateProfile(userData: Partial<User>): Promise<User> {
//     const response = await api.put<ApiResponse<User>>('/auth/profile', userData);
//     return response.data.data;
//   },

//   async getMatchHistory(userId: string, params?: {
//     page?: number;
//     limit?: number;
//     game?: string;
//     status?: string;
//     result?: string;
//   }): Promise<{
//     matches: Match[];
//     total: number;
//     currentPage: number;
//     totalPages: number;
//     hasNextPage: boolean;
//     hasPreviousPage: boolean;
//     stats: UserMatchStats;
//   }> {
//     const response = await api.get<ApiResponse<any>>(`/users/${userId}/matches`, { params });
//     return response.data.data;
//   },

//   async getAchievements(userId: string, params?: {
//     rarity?: string;
//     unlocked?: boolean;
//     game?: string;
//   }): Promise<{
//     achievements: Achievement[];
//     totalAchievements: number;
//     unlockedAchievements: number;
//     totalPoints: number;
//     completionPercentage: number;
//   }> {
//     const response = await api.get<ApiResponse<any>>(`/users/${userId}/achievements`, { params });
//     return response.data.data;
//   },

//   async getStatistics(userId: string, params?: {
//     period?: string;
//     game?: string;
//   }): Promise<UserStatistics> {
//     const response = await api.get<ApiResponse<UserStatistics>>(`/users/${userId}/stats`, { params });
//     return response.data.data;
//   },

//   async updatePreferences(preferences: UserPreferences): Promise<UserPreferences> {
//     const response = await api.put<ApiResponse<UserPreferences>>('/users/preferences', preferences);
//     return response.data.data;
//   },

//   async getFriends(userId: string, params?: {
//     status?: string;
//     online?: boolean;
//     search?: string;
//   }): Promise<{
//     friends: Friend[];
//     totalFriends: number;
//     onlineFriends: number;
//     pendingRequests: number;
//   }> {
//     const response = await api.get<ApiResponse<any>>(`/users/${userId}/friends`, { params });
//     return response.data.data;
//   },

//   async sendFriendRequest(targetUserId: string, message?: string): Promise<FriendRequest> {
//     const response = await api.post<ApiResponse<FriendRequest>>(`/users/${targetUserId}/friends/request`, {
//       targetUserId,
//       message,
//     });
//     return response.data.data;
//   },

//   async respondToFriendRequest(requestId: string, action: 'accept' | 'decline'): Promise<any> {
//     const response = await api.put<ApiResponse<any>>(`/users/friends/requests/${requestId}`, { action });
//     return response.data.data;
//   },

//   async removeFriend(friendId: string): Promise<void> {
//     await api.delete(`/users/friends/${friendId}`);
//   },

//   async getActivityFeed(params?: {
//     page?: number;
//     limit?: number;
//     type?: string;
//   }): Promise<{
//     activities: Activity[];
//     total: number;
//     currentPage: number;
//     totalPages: number;
//     hasNextPage: boolean;
//   }> {
//     const response = await api.get<ApiResponse<any>>('/profile/activity', { params });
//     return response.data.data;
//   },

//   async getDashboard(period?: string): Promise<ProfileDashboard> {
//     const response = await api.get<ApiResponse<ProfileDashboard>>('/profile/dashboard', {
//       params: { period },
//     });
//     return response.data.data;
//   },

//   async exportProfileData(format?: string, include?: string): Promise<{
//     exportId: string;
//     downloadUrl: string;
//     expiresAt: string;
//     fileSize: string;
//     format: string;
//     includedData: string[];
//   }> {
//     const response = await api.get<ApiResponse<any>>('/profile/export', {
//       params: { format, include },
//     });
//     return response.data.data;
//   },

//   async getCompletionStatus(): Promise<{
//     completionPercentage: number;
//     completedSections: string[];
//     missingSections: string[];
//     suggestions: ProfileSuggestion[];
//     totalPossiblePoints: number;
//     currentPoints: number;
//   }> {
//     const response = await api.get<ApiResponse<any>>('/profile/completion');
//     return response.data.data;
//   },

//   async uploadAvatar(file: File): Promise<{ avatarUrl: string }> {
//     const formData = new FormData();
//     formData.append('avatar', file);
//     const response = await api.post<ApiResponse<{ avatarUrl: string }>>('/auth/upload-avatar', formData, {
//       headers: { 'Content-Type': 'multipart/form-data' },
//     });
//     return response.data.data;
//   },

//   async changePassword(currentPassword: string, newPassword: string, confirmPassword: string): Promise<void> {
//     await api.put('/auth/change-password', {
//       currentPassword,
//       newPassword,
//       confirmPassword,
//     });
//   },

//   async deleteAccount(password: string, confirmation: string): Promise<void> {
//     await api.delete('/auth/account', {
//       data: { password, confirmation },
//     });
//   },
// };

// Mock service for demo
export const mockProfileService = {
  async getProfile(userId: string): Promise<User> {
    // Return mock user data
    const { currentUser } = await import('../data/dummyData');
    return Promise.resolve(currentUser);
  },

  async updateProfile(userData: Partial<User>): Promise<User> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    const { currentUser } = await import('../data/dummyData');
    return Promise.resolve({ ...currentUser, ...userData, updatedAt: new Date() });
  },

  async getMatchHistory(userId: string, params?: any) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return Promise.resolve({
      matches: [],
      total: 0,
      currentPage: 1,
      totalPages: 0,
      hasNextPage: false,
      hasPreviousPage: false,
      stats: {
        totalMatches: 150,
        wins: 95,
        losses: 55,
        winRate: 63.3,
        averageScore: 1250,
        bestScore: 2100,
        recentForm: ['W', 'W', 'L', 'W', 'W'],
      },
    });
  },

  async getAchievements(userId: string, params?: any) {
    await new Promise(resolve => setTimeout(resolve, 300));
    const { dummyAchievements } = await import('../data/dummyData');
    return Promise.resolve({
      achievements: dummyAchievements,
      totalAchievements: 45,
      unlockedAchievements: dummyAchievements.length,
      totalPoints: 2850,
      completionPercentage: 26.7,
    });
  },

  async getStatistics(userId: string, params?: any) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return Promise.resolve({
      user: { id: userId, username: 'ProGamer123', level: 25, xp: 15750 },
      period: params?.period || 'all',
      overallStats: {
        totalGames: 150,
        wins: 95,
        losses: 55,
        winRate: 63.3,
        averageScore: 1250,
        hoursPlayed: 320,
        rank: 'Diamond',
        rankPoints: 2850,
        bestRank: 'Master',
        bestRankPoints: 3100,
        currentStreak: 3,
        bestStreak: 8,
      },
      gameStats: [
        {
          game: 'Counter-Strike 2',
          matches: 85,
          wins: 55,
          losses: 30,
          winRate: 64.7,
          averageScore: 1320,
          hoursPlayed: 180,
          rank: 'Diamond',
          rankPoints: 2850,
        },
      ],
      recentPerformance: [],
      monthlyProgress: [],
    });
  },

  async uploadAvatar(file: File): Promise<{ avatarUrl: string }> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return Promise.resolve({
      avatarUrl: URL.createObjectURL(file),
    });
  },

  async changePassword(currentPassword: string, newPassword: string, confirmPassword: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 500));
    if (newPassword !== confirmPassword) {
      throw new Error('Passwords do not match');
    }
    return Promise.resolve();
  },
};

// Real profile service using auth service
export const profileService = {
  async getProfile(userId?: string): Promise<User> {
    // Use the auth service to get profile data
    return authService.getProfile();
  },

  async updateProfile(userData: Partial<User>): Promise<User> {
    // This would need to be implemented based on your backend
    // For now, get current profile and merge with updates
    const currentProfile = await authService.getProfile();
    return { ...currentProfile, ...userData, updatedAt: new Date() };
  },

  async getMatchHistory(userId: string, params?: any) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return Promise.resolve({
      matches: [],
      total: 0,
      currentPage: 1,
      totalPages: 0,
      hasNextPage: false,
      hasPreviousPage: false,
      stats: {
        totalMatches: 150,
        wins: 95,
        losses: 55,
        winRate: 63.3,
        averageScore: 1250,
        bestScore: 2100,
        recentForm: ['W', 'W', 'L', 'W', 'W'],
      },
    });
  },

  async getAchievements(userId: string, params?: any) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return Promise.resolve({
      achievements: [],
      totalAchievements: 45,
      unlockedAchievements: 0,
      totalPoints: 2850,
      completionPercentage: 26.7,
    });
  },

  async getStatistics(userId: string, params?: any) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return Promise.resolve({
      user: { id: userId, username: 'ProGamer123', level: 25, xp: 15750 },
      period: params?.period || 'all',
      overallStats: {
        totalGames: 150,
        wins: 95,
        losses: 55,
        winRate: 63.3,
        averageScore: 1250,
        hoursPlayed: 320,
        rank: 'Diamond',
        rankPoints: 2850,
        bestRank: 'Master',
        bestRankPoints: 3100,
        currentStreak: 3,
        bestStreak: 8,
      },
      gameStats: [],
      recentPerformance: [],
      monthlyProgress: [],
    });
  },

  async uploadAvatar(file: File): Promise<{ avatarUrl: string }> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return Promise.resolve({
      avatarUrl: URL.createObjectURL(file),
    });
  },

  async changePassword(currentPassword: string, newPassword: string, confirmPassword: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 500));
    if (newPassword !== confirmPassword) {
      throw new Error('Passwords do not match');
    }
    return Promise.resolve();
  },
};

// Type definitions for profile-related data
export interface UserMatchStats {
  totalMatches: number;
  wins: number;
  losses: number;
  winRate: number;
  averageScore: number;
  bestScore: number;
  recentForm: string[];
}

export interface UserStatistics {
  user: {
    id: string;
    username: string;
    level: number;
    xp: number;
  };
  period: string;
  overallStats: {
    totalGames: number;
    wins: number;
    losses: number;
    winRate: number;
    averageScore: number;
    hoursPlayed: number;
    rank: string;
    rankPoints: number;
    bestRank: string;
    bestRankPoints: number;
    currentStreak: number;
    bestStreak: number;
  };
  gameStats: Array<{
    game: string;
    matches: number;
    wins: number;
    losses: number;
    winRate: number;
    averageScore: number;
    hoursPlayed: number;
    rank: string;
    rankPoints: number;
  }>;
  recentPerformance: Array<{
    date: string;
    matches: number;
    wins: number;
    losses: number;
    averageScore: number;
  }>;
  monthlyProgress: Array<{
    month: string;
    matches: number;
    wins: number;
    losses: number;
    winRate: number;
    rankPointsGained: number;
  }>;
}

export interface UserPreferences {
  theme: string;
  language: string;
  timezone: string;
  notifications: {
    email: boolean;
    push: boolean;
    tournaments: boolean;
    teamInvites: boolean;
    achievements: boolean;
    marketing: boolean;
  };
  privacy: {
    profileVisibility: string;
    showStats: boolean;
    showAchievements: boolean;
    showMatchHistory: boolean;
    showFriends: boolean;
  };
  gameSettings: {
    preferredGames: string[];
    skillLevel: string;
    availableHours: string;
    lookingForTeam: boolean;
    competitiveMode: boolean;
  };
}

export interface Friend {
  id: string;
  username: string;
  avatar: string;
  level: number;
  status: string;
  isOnline: boolean;
  lastSeen: string;
  friendsSince: string;
  mutualFriends: number;
  currentGame?: string;
}

export interface FriendRequest {
  id: string;
  fromUser: string;
  toUser: string;
  message?: string;
  status: string;
  createdAt: string;
}

export interface Activity {
  id: string;
  type: string;
  title: string;
  description: string;
  icon: string;
  timestamp: string;
  data: any;
}

export interface ProfileDashboard {
  period: string;
  summary: {
    matchesPlayed: number;
    wins: number;
    losses: number;
    winRate: number;
    rankPointsGained: number;
    hoursPlayed: number;
    achievementsUnlocked: number;
    tournamentsJoined: number;
  };
  gameBreakdown: Array<{
    game: string;
    matches: number;
    wins: number;
    losses: number;
    winRate: number;
    hoursPlayed: number;
    averageScore: number;
  }>;
  performanceTrend: Array<{
    date: string;
    matches: number;
    wins: number;
    winRate: number;
    averageScore: number;
  }>;
  upcomingEvents: Array<{
    id: string;
    title: string;
    startDate: string;
    game: string;
    status: string;
  }>;
  recentAchievements: Array<{
    id: string;
    title: string;
    icon: string;
    rarity: string;
    unlockedAt: string;
  }>;
}

export interface ProfileSuggestion {
  section: string;
  title: string;
  description: string;
  points: number;
}