import { 
  dummyEvents, 
  dummyUsers, 
  dummyGames, 
  currentUser 
} from '../data/dummyData';
import { Event, User, SearchResult } from '../types';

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