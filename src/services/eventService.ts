import { api } from './api';
import { apiEndpoints } from '../config/environment';
import { Event } from '../types';
import { mockEventService } from './mockServices';

export const eventService = {
  async getEvents(params?: {
    page?: number;
    limit?: number;
    game?: string;
    status?: string;
    search?: string;
  }): Promise<{ events: Event[]; total: number; currentPage: number; totalPages: number; hasNextPage: boolean; hasPreviousPage: boolean }> {
    try {
      const searchParams = new URLSearchParams();
      if (params?.page) searchParams.append('page', params.page.toString());
      if (params?.limit) searchParams.append('limit', params.limit.toString());
      if (params?.game) searchParams.append('game', params.game);
      if (params?.status) searchParams.append('status', params.status);
      if (params?.search) searchParams.append('search', params.search);

      const queryString = searchParams.toString();
      const url = queryString ? `${apiEndpoints.events.getEvents}?${queryString}` : apiEndpoints.events.getEvents;
      
      console.log('🔍 Fetching events from API:', url);
      
      const response = await api.get(url);
      console.log('📡 Raw API Response:', {
        status: response.status,
        dataType: typeof response.data,
        isArray: Array.isArray(response.data),
        keys: response.data && typeof response.data === 'object' ? Object.keys(response.data) : 'N/A',
        sampleData: response.data
      });
      
      let events: any[] = [];
      let total = 0;
      let currentPage = params?.page || 1;
      let totalPages = 1;
      let hasNextPage = false;
      let hasPreviousPage = false;

      // Handle different response structures
      if (response.data) {
        // Case 1: Response has isSuccess wrapper
        if (response.data.isSuccess && response.data.data) {
          const data = response.data.data;
          events = Array.isArray(data) ? data : data.events || [];
          total = data.total || events.length;
          currentPage = data.currentPage || currentPage;
          totalPages = data.totalPages || Math.ceil(total / (params?.limit || 12));
          hasNextPage = data.hasNextPage || currentPage < totalPages;
          hasPreviousPage = data.hasPreviousPage || currentPage > 1;
        }
        // Case 2: Direct array response
        else if (Array.isArray(response.data)) {
          events = response.data;
          total = events.length;
        }
        // Case 3: Object with events array
        else if (response.data.events && Array.isArray(response.data.events)) {
          events = response.data.events;
          total = response.data.total || events.length;
          currentPage = response.data.currentPage || currentPage;
          totalPages = response.data.totalPages || Math.ceil(total / (params?.limit || 12));
          hasNextPage = response.data.hasNextPage || currentPage < totalPages;
          hasPreviousPage = response.data.hasPreviousPage || currentPage > 1;
        }
        // Case 4: Single object (wrap in array)
        else if (typeof response.data === 'object' && !Array.isArray(response.data)) {
          events = [response.data];
          total = 1;
        }
      }

      console.log('✅ Parsed API response:', {
        eventsCount: events.length,
        total,
        currentPage,
        totalPages,
        hasNextPage,
        hasPreviousPage
      });

      return {
        events: events.map((event: any) => this.transformEventData(event)),
        total,
        currentPage,
        totalPages,
        hasNextPage,
        hasPreviousPage,
      };
    } catch (error) {
      console.error('❌ Error fetching events from API:', error);
      console.log('🔄 Falling back to mock data...');
      
      // Fallback to mock data
      try {
        const mockResult = await mockEventService.getEvents(params);
        console.log('✅ Using mock data:', mockResult.events.length, 'events');
        return {
          ...mockResult,
          currentPage: params?.page || 1,
          totalPages: Math.ceil(mockResult.total / (params?.limit || 12)),
          hasNextPage: (params?.page || 1) < Math.ceil(mockResult.total / (params?.limit || 12)),
          hasPreviousPage: (params?.page || 1) > 1,
        };
      } catch (mockError) {
        console.error('❌ Mock service also failed:', mockError);
        throw error; // Throw original API error
      }
    }
  },

  async getEventById(id: string): Promise<Event> {
    const response = await api.get(apiEndpoints.events.getEvent(id));
    
    // Handle the API response structure
    if (response.data.isSuccess && response.data.data) {
      return this.transformEventData(response.data.data);
    }
    
    // Fallback for different response structures
    return this.transformEventData(response.data);
  },

  async registerForEvent(eventId: string): Promise<void> {
    await api.post(apiEndpoints.events.registerForEvent(eventId));
  },

  async unregisterFromEvent(eventId: string): Promise<void> {
    await api.delete(apiEndpoints.events.unregisterFromEvent(eventId));
  },

  async getFeaturedEvents(): Promise<Event[]> {
    try {
      console.log('🔍 Fetching featured events from API...');
      const response = await api.get(apiEndpoints.events.getFeaturedEvents);
      
      let events: any[] = [];
      
      // Handle different response structures
      if (response.data) {
        if (response.data.isSuccess && response.data.data) {
          events = Array.isArray(response.data.data) ? response.data.data : response.data.data.events || [];
        } else if (Array.isArray(response.data)) {
          events = response.data;
        } else if (response.data.events && Array.isArray(response.data.events)) {
          events = response.data.events;
        }
      }
      
      console.log('✅ Featured events from API:', events.length);
      return events.map((event: any) => this.transformEventData(event));
    } catch (error) {
      console.error('❌ Error fetching featured events from API:', error);
      console.log('🔄 Falling back to mock featured events...');
      return await mockEventService.getFeaturedEvents();
    }
  },

  async getUpcomingEvents(limit: number = 5): Promise<Event[]> {
    try {
      console.log('🔍 Fetching upcoming events from API...');
      const response = await api.get(`${apiEndpoints.events.getUpcomingEvents}?limit=${limit}`);
      
      let events: any[] = [];
      
      // Handle different response structures
      if (response.data) {
        if (response.data.isSuccess && response.data.data) {
          events = Array.isArray(response.data.data) ? response.data.data : response.data.data.events || [];
        } else if (Array.isArray(response.data)) {
          events = response.data;
        } else if (response.data.events && Array.isArray(response.data.events)) {
          events = response.data.events;
        }
      }
      
      console.log('✅ Upcoming events from API:', events.length);
      return events.map((event: any) => this.transformEventData(event));
    } catch (error) {
      console.error('❌ Error fetching upcoming events from API:', error);
      console.log('🔄 Falling back to mock upcoming events...');
      return await mockEventService.getUpcomingEvents(limit);
    }
  },

  async getLiveEvents(): Promise<Event[]> {
    const response = await api.get(apiEndpoints.events.getLiveEvents);
    
    // Handle the API response structure
    if (response.data.isSuccess && response.data.data) {
      const events = Array.isArray(response.data.data) ? response.data.data : response.data.data.events || [];
      return events.map((event: any) => this.transformEventData(event));
    }
    
    // Fallback for different response structures
    const events = Array.isArray(response.data) ? response.data : response.data.data || [];
    return events.map((event: any) => this.transformEventData(event));
  },

  async getUserEvents(userId: string, status?: string, type?: string): Promise<Event[]> {
    const params = new URLSearchParams();
    if (status) params.append('status', status);
    if (type) params.append('type', type);

    const response = await api.get(`${apiEndpoints.events.getUserEvents(userId)}?${params.toString()}`);
    const events = Array.isArray(response.data) ? response.data : response.data.data || [];
    return events.map((event: any) => this.transformEventData(event));
  },

  async createEvent(eventData: Partial<Event>): Promise<Event> {
    const response = await api.post(apiEndpoints.events.createEvent, eventData);
    return this.transformEventData(response.data);
  },

  async updateEvent(eventId: string, eventData: Partial<Event>): Promise<Event> {
    const response = await api.put(apiEndpoints.events.updateEvent(eventId), eventData);
    return this.transformEventData(response.data);
  },

  async deleteEvent(eventId: string): Promise<void> {
    await api.delete(apiEndpoints.events.deleteEvent(eventId));
  },

  async isUserRegistered(eventId: string): Promise<boolean> {
    const response = await api.get(apiEndpoints.events.isUserRegistered(eventId));
    return response.data.isRegistered || false;
  },

  // Helper method to transform API response to Event interface
  transformEventData(eventData: any): Event {
    return {
      id: eventData.id?.toString() || '',
      title: eventData.title || '',
      description: eventData.description || '',
      game: eventData.game || '',
      gameId: eventData.gameId,
      startDate: new Date(eventData.startDate || Date.now()),
      endDate: new Date(eventData.endDate || Date.now()),
      prizePool: eventData.prizePool || 0,
      maxParticipants: eventData.maxParticipants || 0,
      currentParticipants: eventData.currentParticipants || 0,
      rules: eventData.rules || '',
      status: eventData.status || 'upcoming',
      organizer: eventData.organizer || '',
      thumbnail: eventData.thumbnail || '/default-event-banner.jpg',
      registrationDeadline: eventData.registrationDeadline ? new Date(eventData.registrationDeadline) : undefined,
      isFeatured: eventData.isFeatured || false,
      participants: (eventData.participants || []).map((participant: any) => ({
        id: participant.id || '',
        username: participant.username || '',
        email: participant.email || '',
        avatar: participant.avatar || '/default-avatar.png',
        level: participant.level || 1,
        xp: participant.xp || 0,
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
    };
  },
};