import { Team, User } from '../types';
import { mockTeamService } from './mockServices';

// Team Service - handles all team-related API calls
export const teamService = {
  // Get all teams with optional filtering
  getTeams: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
  }): Promise<{ teams: Team[]; total: number }> => {
    return mockTeamService.getTeams(params);
  },

  // Get team by ID
  getTeamById: async (id: string): Promise<Team> => {
    return mockTeamService.getTeamById(id);
  },

  // Create a new team
  createTeam: async (teamData: {
    name: string;
    description: string;
    logo: string;
  }): Promise<Team> => {
    return mockTeamService.createTeam(teamData);
  },

  // Join a team
  joinTeam: async (teamId: string): Promise<void> => {
    return mockTeamService.joinTeam(teamId);
  },

  // Leave a team
  leaveTeam: async (teamId: string): Promise<void> => {
    return mockTeamService.leaveTeam(teamId);
  },

  // Invite a player to team
  invitePlayer: async (teamId: string, playerId: string): Promise<void> => {
    return mockTeamService.invitePlayer(teamId, playerId);
  },

  // Get available players (not in current user's team)
  getAvailablePlayers: async (): Promise<User[]> => {
    return mockTeamService.getAvailablePlayers();
  },

  // Get user's current team
  getUserTeam: async (userId: string): Promise<Team | null> => {
    return mockTeamService.getUserTeam(userId);
  },
};

// Real API implementation (commented out for demo)
/*
import { api } from './api';

export const teamService = {
  getTeams: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
  }): Promise<{ teams: Team[]; total: number }> => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.search) queryParams.append('search', params.search);

    const response = await api.get(`/teams?${queryParams.toString()}`);
    return response.data;
  },

  getTeamById: async (id: string): Promise<Team> => {
    const response = await api.get(`/teams/${id}`);
    return response.data;
  },

  createTeam: async (teamData: {
    name: string;
    description: string;
    logo: string;
  }): Promise<Team> => {
    const response = await api.post('/teams', teamData);
    return response.data;
  },

  joinTeam: async (teamId: string): Promise<void> => {
    await api.post(`/teams/${teamId}/join`);
  },

  leaveTeam: async (teamId: string): Promise<void> => {
    await api.delete(`/teams/${teamId}/leave`);
  },

  invitePlayer: async (teamId: string, playerId: string): Promise<void> => {
    await api.post(`/teams/${teamId}/invite`, { playerId });
  },

  getAvailablePlayers: async (): Promise<User[]> => {
    const response = await api.get('/teams/available-players');
    return response.data;
  },

  getUserTeam: async (userId: string): Promise<Team | null> => {
    try {
      const response = await api.get(`/users/${userId}/team`);
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 404) {
        return null;
      }
      throw error;
    }
  },
};
*/