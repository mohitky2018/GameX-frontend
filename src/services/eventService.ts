// COMMENTED OUT FOR DEMO - Using mock services instead
// import { api } from './api';
// import { Event, ApiResponse } from '../types';

// Real API service - commented out for demo
// export const eventService = {
//   async getEvents(params?: {
//     page?: number;
//     limit?: number;
//     game?: string;
//     status?: string;
//     search?: string;
//   }): Promise<{ events: Event[]; total: number }> {
//     const response = await api.get<ApiResponse<{ events: Event[]; total: number }>>(
//       '/events',
//       { params }
//     );
//     return response.data.data;
//   },

//   async getEventById(id: string): Promise<Event> {
//     const response = await api.get<ApiResponse<Event>>(`/events/${id}`);
//     return response.data.data;
//   },

//   async registerForEvent(eventId: string): Promise<void> {
//     await api.post(`/events/${eventId}/register`);
//   },

//   async unregisterFromEvent(eventId: string): Promise<void> {
//     await api.delete(`/events/${eventId}/register`);
//   },

//   async getFeaturedEvents(): Promise<Event[]> {
//     const response = await api.get<ApiResponse<Event[]>>('/events/featured');
//     return response.data.data;
//   },

//   async getUpcomingEvents(limit: number = 5): Promise<Event[]> {
//     const response = await api.get<ApiResponse<Event[]>>('/events/upcoming', {
//       params: { limit },
//     });
//     return response.data.data;
//   },

//   async getLiveEvents(): Promise<Event[]> {
//     const response = await api.get<ApiResponse<Event[]>>('/events/live');
//     return response.data.data;
//   },
// };

// Using mock service for demo - import from mockServices.ts
export { mockEventService as eventService } from './mockServices';