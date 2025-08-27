// COMMENTED OUT FOR DEMO - Using mock services instead
// import { api } from './api';
// import { SearchResult, ApiResponse } from '../types';

// Real API service - commented out for demo
// export const searchService = {
//   async search(query: string, filters?: {
//     type?: string;
//     game?: string;
//     limit?: number;
//   }): Promise<SearchResult[]> {
//     const response = await api.get<ApiResponse<SearchResult[]>>('/search', {
//       params: { query, ...filters },
//     });
//     return response.data.data;
//   },

//   async getSearchSuggestions(query: string): Promise<string[]> {
//     const response = await api.get<ApiResponse<string[]>>('/search/suggestions', {
//       params: { query },
//     });
//     return response.data.data;
//   },

//   async getFAQ(query?: string): Promise<{ question: string; answer: string }[]> {
//     const response = await api.get<ApiResponse<{ question: string; answer: string }[]>>(
//       '/search/faq',
//       { params: { query } }
//     );
//     return response.data.data;
//   },
// };

// Using mock service for demo - import from mockServices.ts
export { mockSearchService as searchService } from './mockServices';