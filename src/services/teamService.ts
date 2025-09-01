import { api } from './api';
import { apiEndpoints } from '../config/environment';
import { Team, User } from '../types';

export const teamService = {
  async getTeams(params?: {
    page?: number;
    limit?: number;
    search?: string;
    sortBy?: string;
    sortOrder?: string;
  }): Promise<{ teams: Team[]; total: number }> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.search) queryParams.append('search', params.search);
    if (params?.sortBy) queryParams.append('sortBy', params.sortBy);
    if (params?.sortOrder) queryParams.append('sortOrder', params.sortOrder);

    const response = await api.get(`${apiEndpoints.teams.getTeams}?${queryParams.toString()}`);
    
    const teams = Array.isArray(response.data) ? response.data : response.data.data || [];
    return {
      teams: teams.map((team: any) => this.transformTeamData(team)),
      total: response.data.total || teams.length,
    };
  },

  async getTeamById(id: string): Promise<Team> {
    const response = await api.get(apiEndpoints.teams.getTeam(id));
    return this.transformTeamData(response.data);
  },

  // Alias for backward compatibility
  async getTeam(id: string): Promise<Team> {
    return this.getTeamById(id);
  },

  async createTeam(teamData: {
    name: string;
    description: string;
    logo: string;
    maxMembers?: number;
  }): Promise<Team> {
    const response = await api.post(apiEndpoints.teams.createTeam, teamData);
    return this.transformTeamData(response.data);
  },

  async updateTeam(teamId: string, teamData: Partial<Team>): Promise<Team> {
    const response = await api.put(apiEndpoints.teams.updateTeam(teamId), teamData);
    return this.transformTeamData(response.data);
  },

  async deleteTeam(teamId: string): Promise<void> {
    await api.delete(apiEndpoints.teams.deleteTeam(teamId));
  },

  async joinTeam(teamId: string): Promise<void> {
    await api.post(apiEndpoints.teams.joinTeam(teamId));
  },

  async leaveTeam(teamId: string): Promise<void> {
    await api.delete(apiEndpoints.teams.leaveTeam(teamId));
  },

  async getUserTeams(userId: string): Promise<Team[]> {
    const response = await api.get(apiEndpoints.teams.getUserTeams(userId));
    const teams = Array.isArray(response.data) ? response.data : response.data.data || [];
    return teams.map((team: any) => this.transformTeamData(team));
  },

  // Backward compatibility method
  async getUserTeam(userId: string): Promise<Team | null> {
    try {
      const teams = await this.getUserTeams(userId);
      return teams.length > 0 ? teams[0] : null;
    } catch (error: any) {
      if (error.response?.status === 404) {
        return null;
      }
      throw error;
    }
  },

  // Placeholder methods for functionality not in your API collection
  async invitePlayer(teamId: string, playerId: string): Promise<void> {
    // This would need to be implemented based on your backend
    console.log('Invite player functionality not implemented in API');
  },

  async getAvailablePlayers(): Promise<User[]> {
    // This would need to be implemented based on your backend
    return [];
  },

  // Helper method to transform API response to Team interface
  transformTeamData(teamData: any): Team {
    return {
      id: teamData.id?.toString() || '',
      name: teamData.name || '',
      description: teamData.description || '',
      logo: teamData.logo || '',
      members: (teamData.members || []).map((member: any) => ({
        id: member.id || '',
        username: member.username || '',
        email: member.email || '',
        avatar: member.avatar || '/default-avatar.png',
        level: member.level || 1,
        xp: member.xp || 0,
        gamesPlayed: [],
        achievements: [],
        stats: {
          totalGames: 0,
          wins: 0,
          losses: 0,
          winRate: 0,
          averageScore: 0,
          hoursPlayed: 0,
          rank: 'Unranked',
          rankPoints: 0,
        },
        createdAt: new Date(),
        updatedAt: new Date(),
      })),
      captain: teamData.captain || teamData.captainId || '',
      createdAt: new Date(teamData.createdAt || Date.now()),
      stats: {
        totalMatches: teamData.totalMatches || 0,
        wins: teamData.wins || 0,
        losses: teamData.losses || 0,
        winRate: teamData.winRate || 0,
        tournamentWins: teamData.tournamentWins || 0,
        totalPrizeWon: teamData.totalPrizeWon || 0,
      },
    };
  },
};