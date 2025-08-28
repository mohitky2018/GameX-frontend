import { 
  dummyEvents, 
  dummyUsers, 
  dummyGames, 
  dummyTeams,
  currentUser 
} from '../data/dummyData';
import { Event, User, SearchResult, LeaderboardEntry, LeaderboardFilters, Game, EventLeaderboard, Team } from '../types';

// Mock delay to simulate API calls
const mockDelay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

// Mock Auth Service
export const mockAuthService = {
  async login(credentials: { email: string; password: string }): Promise<{ user: User; token: string }> {
    await mockDelay();
    // Simple mock validation
    if (credentials.email === 'demo@example.com' && credentials.password === 'password') {
      return {
        user: currentUser,
        token: 'mock-jwt-token-123',
      };
    }
    throw new Error('Invalid credentials');
  },

  async register(data: any): Promise<{ user: User; token: string }> {
    await mockDelay();
    return {
      user: currentUser,
      token: 'mock-jwt-token-123',
    };
  },

  async verifyToken(token: string): Promise<User> {
    await mockDelay();
    if (token === 'mock-jwt-token-123') {
      return currentUser;
    }
    throw new Error('Invalid token');
  },

  async forgotPassword(email: string): Promise<void> {
    await mockDelay();
    console.log('Password reset email sent to:', email);
  },

  async resetPassword(token: string, password: string): Promise<void> {
    await mockDelay();
    console.log('Password reset successful');
  },

  async updateProfile(userData: Partial<User>): Promise<User> {
    await mockDelay();
    return { ...currentUser, ...userData };
  },
};

// Mock Event Service
export const mockEventService = {
  async getEvents(params?: {
    page?: number;
    limit?: number;
    game?: string;
    status?: string;
    search?: string;
  }): Promise<{ events: Event[]; total: number }> {
    await mockDelay();
    
    let filteredEvents = [...dummyEvents];
    
    // Apply filters
    if (params?.game) {
      filteredEvents = filteredEvents.filter(event => 
        event.game.toLowerCase().includes(params.game!.toLowerCase())
      );
    }
    
    if (params?.status) {
      filteredEvents = filteredEvents.filter(event => event.status === params.status);
    }
    
    if (params?.search) {
      filteredEvents = filteredEvents.filter(event =>
        event.title.toLowerCase().includes(params.search!.toLowerCase()) ||
        event.description.toLowerCase().includes(params.search!.toLowerCase())
      );
    }
    
    return {
      events: filteredEvents,
      total: filteredEvents.length,
    };
  },

  async getEventById(id: string): Promise<Event> {
    await mockDelay();
    const event = dummyEvents.find(e => e.id === id);
    if (!event) {
      throw new Error('Event not found');
    }
    return event;
  },

  async registerForEvent(eventId: string): Promise<void> {
    await mockDelay();
    console.log('Registered for event:', eventId);
  },

  async unregisterFromEvent(eventId: string): Promise<void> {
    await mockDelay();
    console.log('Unregistered from event:', eventId);
  },

  async getFeaturedEvents(): Promise<Event[]> {
    await mockDelay();
    return dummyEvents.filter(event => event.prizePool > 50000).slice(0, 6);
  },

  async getUpcomingEvents(limit: number = 5): Promise<Event[]> {
    await mockDelay();
    return dummyEvents
      .filter(event => event.status === 'upcoming')
      .slice(0, limit);
  },

  async getLiveEvents(): Promise<Event[]> {
    await mockDelay();
    return dummyEvents.filter(event => event.status === 'live');
  },
};

// Mock Search Service
export const mockSearchService = {
  async search(query: string, filters?: {
    type?: string;
    game?: string;
    limit?: number;
  }): Promise<SearchResult[]> {
    await mockDelay();
    
    const results: SearchResult[] = [];
    
    // Search events
    if (!filters?.type || filters.type === 'event') {
      dummyEvents.forEach(event => {
        if (event.title.toLowerCase().includes(query.toLowerCase()) ||
            event.description.toLowerCase().includes(query.toLowerCase())) {
          results.push({
            id: event.id,
            type: 'event',
            title: event.title,
            description: event.description,
            thumbnail: event.thumbnail,
            relevanceScore: Math.random() * 0.5 + 0.5, // Mock relevance
          });
        }
      });
    }
    
    // Search users
    if (!filters?.type || filters.type === 'user') {
      dummyUsers.forEach(user => {
        if (user.username.toLowerCase().includes(query.toLowerCase())) {
          results.push({
            id: user.id,
            type: 'user',
            title: user.username,
            description: `Level ${user.level} - ${user.stats.rank}`,
            thumbnail: user.avatar,
            relevanceScore: Math.random() * 0.5 + 0.5,
          });
        }
      });
    }
    
    // Search teams
    if (!filters?.type || filters.type === 'team') {
      dummyTeams.forEach(team => {
        if (team.name.toLowerCase().includes(query.toLowerCase()) ||
            team.description.toLowerCase().includes(query.toLowerCase())) {
          results.push({
            id: team.id,
            type: 'team',
            title: team.name,
            description: `${team.members.length}/5 members - ${team.stats.winRate.toFixed(1)}% WR`,
            thumbnail: team.logo,
            relevanceScore: Math.random() * 0.5 + 0.5,
          });
        }
      });
    }
    
    // Search games
    if (!filters?.type || filters.type === 'game') {
      dummyGames.forEach(game => {
        if (game.name.toLowerCase().includes(query.toLowerCase()) ||
            game.description.toLowerCase().includes(query.toLowerCase())) {
          results.push({
            id: game.id,
            type: 'game',
            title: game.name,
            description: game.description,
            thumbnail: game.thumbnail,
            relevanceScore: Math.random() * 0.5 + 0.5,
          });
        }
      });
    }
    
    return results.sort((a, b) => b.relevanceScore - a.relevanceScore);
  },

  async getSearchSuggestions(query: string): Promise<string[]> {
    await mockDelay(200);
    
    const suggestions: string[] = [];
    
    // Add event titles as suggestions
    dummyEvents.forEach(event => {
      if (event.title.toLowerCase().includes(query.toLowerCase())) {
        suggestions.push(event.title);
      }
    });
    
    // Add game names as suggestions
    dummyGames.forEach(game => {
      if (game.name.toLowerCase().includes(query.toLowerCase())) {
        suggestions.push(game.name);
      }
    });
    
    // Add team names as suggestions
    dummyTeams.forEach(team => {
      if (team.name.toLowerCase().includes(query.toLowerCase())) {
        suggestions.push(team.name);
      }
    });
    
    return suggestions.slice(0, 5);
  },

  async getFAQ(query?: string): Promise<{ question: string; answer: string }[]> {
    await mockDelay();
    
    const faq = [
      {
        question: 'How do I register for a tournament?',
        answer: 'Click on any tournament card and then click the "Register Now" button. You need to be logged in to register.',
      },
      {
        question: 'What games are supported?',
        answer: 'We currently support Counter-Strike 2, Valorant, League of Legends, and Dota 2.',
      },
      {
        question: 'How are prizes distributed?',
        answer: 'Prizes are distributed based on tournament placement. Winners receive their prizes within 7 days of tournament completion.',
      },
      {
        question: 'Can I create my own tournament?',
        answer: 'Tournament creation is currently available for verified organizers. Contact support for more information.',
      },
    ];
    
    if (query) {
      return faq.filter(item => 
        item.question.toLowerCase().includes(query.toLowerCase()) ||
        item.answer.toLowerCase().includes(query.toLowerCase())
      );
    }
    
    return faq;
  },
};

// Mock Leaderboard Service
export const getLeaderboards = async (filters: LeaderboardFilters): Promise<LeaderboardEntry[]> => {
  await mockDelay();
  
  const mockLeaderboards: LeaderboardEntry[] = [];
  
  if (filters.type === 'users') {
    // Generate user leaderboard entries
    const sortedUsers = [...dummyUsers].sort((a, b) => b.stats.rankPoints - a.stats.rankPoints);
    
    sortedUsers.slice(0, filters.limit || 50).forEach((user, index) => {
      const changes = ['+2', '-1', '0', '+5', '-3', 'NEW'];
      mockLeaderboards.push({
        rank: index + 1,
        user,
        stats: {
          rankPoints: user.stats.rankPoints,
          wins: user.stats.wins,
          winRate: user.stats.winRate,
        },
        change: changes[Math.floor(Math.random() * changes.length)],
      });
    });
  } else {
    // Generate team leaderboard entries (mock teams)
    const mockTeams = [
      {
        id: 'team1',
        name: 'Elite Gamers',
        description: 'Professional esports team',
        logo: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=100&h=100&fit=crop&crop=face',
        members: dummyUsers.slice(0, 5),
        captain: dummyUsers[0].id,
        createdAt: new Date('2023-01-15'),
        stats: {
          totalMatches: 45,
          wins: 32,
          losses: 13,
          winRate: 71.1,
          tournamentWins: 5,
          totalPrizeWon: 75000,
        },
      },
      {
        id: 'team2',
        name: 'Thunder Wolves',
        description: 'Rising esports team',
        logo: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop&crop=face',
        members: dummyUsers.slice(5, 10),
        captain: dummyUsers[5].id,
        createdAt: new Date('2023-03-20'),
        stats: {
          totalMatches: 38,
          wins: 25,
          losses: 13,
          winRate: 65.8,
          tournamentWins: 3,
          totalPrizeWon: 45000,
        },
      },
      {
        id: 'team3',
        name: 'Cyber Knights',
        description: 'Veteran esports team',
        logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop&crop=face',
        members: dummyUsers.slice(10, 15),
        captain: dummyUsers[10].id,
        createdAt: new Date('2022-11-10'),
        stats: {
          totalMatches: 52,
          wins: 31,
          losses: 21,
          winRate: 59.6,
          tournamentWins: 4,
          totalPrizeWon: 62000,
        },
      },
    ];
    
    mockTeams.forEach((team, index) => {
      const changes = ['+1', '-2', '0', '+3', '-1', 'NEW'];
      mockLeaderboards.push({
        rank: index + 1,
        team,
        stats: {
          rankPoints: team.stats.totalPrizeWon,
          wins: team.stats.wins,
          winRate: team.stats.winRate,
          totalPrizeWon: team.stats.totalPrizeWon,
          tournamentWins: team.stats.tournamentWins,
        },
        change: changes[Math.floor(Math.random() * changes.length)],
      });
    });
  }
  
  return mockLeaderboards;
};

// Export games function
export const getGames = async (): Promise<Game[]> => {
  await mockDelay();
  return dummyGames;
};

// Mock Team Service
export const mockTeamService = {
  async getTeams(params?: {
    page?: number;
    limit?: number;
    search?: string;
  }): Promise<{ teams: Team[]; total: number }> {
    await mockDelay();
    
    let filteredTeams = [...dummyTeams];
    
    if (params?.search) {
      filteredTeams = filteredTeams.filter(team =>
        team.name.toLowerCase().includes(params.search!.toLowerCase()) ||
        team.description.toLowerCase().includes(params.search!.toLowerCase())
      );
    }
    
    return {
      teams: filteredTeams,
      total: filteredTeams.length,
    };
  },

  async getTeamById(id: string): Promise<Team> {
    await mockDelay();
    const team = dummyTeams.find(t => t.id === id);
    if (!team) {
      throw new Error('Team not found');
    }
    return team;
  },

  async createTeam(teamData: {
    name: string;
    description: string;
    logo: string;
  }): Promise<Team> {
    await mockDelay();
    
    const newTeam: Team = {
      id: `team_${Date.now()}`,
      name: teamData.name,
      description: teamData.description,
      logo: teamData.logo,
      members: [currentUser],
      captain: currentUser.id,
      createdAt: new Date(),
      stats: {
        totalMatches: 0,
        wins: 0,
        losses: 0,
        winRate: 0,
        tournamentWins: 0,
        totalPrizeWon: 0,
      },
    };
    
    dummyTeams.push(newTeam);
    return newTeam;
  },

  async joinTeam(teamId: string): Promise<void> {
    await mockDelay();
    const team = dummyTeams.find(t => t.id === teamId);
    if (!team) {
      throw new Error('Team not found');
    }
    if (team.members.length >= 5) {
      throw new Error('Team is full');
    }
    if (team.members.some(member => member.id === currentUser.id)) {
      throw new Error('Already a member of this team');
    }
    
    team.members.push(currentUser);
    console.log('Joined team:', teamId);
  },

  async leaveTeam(teamId: string): Promise<void> {
    await mockDelay();
    const team = dummyTeams.find(t => t.id === teamId);
    if (!team) {
      throw new Error('Team not found');
    }
    
    team.members = team.members.filter(member => member.id !== currentUser.id);
    
    // If captain leaves and there are other members, assign new captain
    if (team.captain === currentUser.id && team.members.length > 0) {
      team.captain = team.members[0].id;
    }
    
    console.log('Left team:', teamId);
  },

  async invitePlayer(teamId: string, playerId: string): Promise<void> {
    await mockDelay();
    console.log('Invited player', playerId, 'to team', teamId);
    // In a real app, this would send a notification/invitation to the player
  },

  async getAvailablePlayers(): Promise<User[]> {
    await mockDelay();
    // Return users who are not in the current user's team
    const currentUserTeam = dummyTeams.find(team => 
      team.members.some(member => member.id === currentUser.id)
    );
    
    if (!currentUserTeam) {
      return dummyUsers.filter(user => user.id !== currentUser.id);
    }
    
    const teamMemberIds = currentUserTeam.members.map(member => member.id);
    return dummyUsers.filter(user => !teamMemberIds.includes(user.id));
  },

  async getUserTeam(userId: string): Promise<Team | null> {
    await mockDelay();
    const userTeam = dummyTeams.find(team => 
      team.members.some(member => member.id === userId)
    );
    return userTeam || null;
  },
};

// Get ongoing events with leaderboards
export const getOngoingEventsWithLeaderboards = async (): Promise<EventLeaderboard[]> => {
  await mockDelay();
  
  const ongoingEvents = dummyEvents.filter(event => event.status === 'live');
  
  return ongoingEvents.map(event => {
    // Generate mock leaderboard for each event
    const eventParticipants = event.participants.slice(0, 10);
    const leaderboard: LeaderboardEntry[] = eventParticipants.map((user, index) => ({
      rank: index + 1,
      user,
      stats: {
        rankPoints: 3000 - (index * 150) + Math.floor(Math.random() * 100),
        wins: Math.floor(Math.random() * 10) + 5,
        winRate: Math.floor(Math.random() * 30) + 60,
      },
      change: ['+1', '-1', '0', '+2', '-2', 'NEW'][Math.floor(Math.random() * 6)],
    }));

    return {
      event,
      leaderboard,
      lastUpdated: new Date(),
    };
  });
};