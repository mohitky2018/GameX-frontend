import { api } from './api';
import { apiEndpoints } from '../config/environment';
import { SearchResult } from '../types';

export const searchService = {
  async search(query: string, filters?: {
    type?: string;
    game?: string;
    limit?: number;
  }): Promise<SearchResult[]> {
    const params = new URLSearchParams();
    params.append('query', query);
    if (filters?.type) params.append('type', filters.type);
    if (filters?.game) params.append('game', filters.game);
    if (filters?.limit) params.append('limit', filters.limit.toString());

    const response = await api.get(`${apiEndpoints.search.globalSearch}?${params.toString()}`);
    
    const results = Array.isArray(response.data) ? response.data : response.data.data || [];
    return results.map((result: any) => ({
      id: result.id?.toString() || '',
      type: result.type || 'event',
      title: result.title || result.name || '',
      description: result.description || '',
      thumbnail: result.thumbnail || result.image || '',
      relevanceScore: result.relevanceScore || result.score || 1,
    }));
  },

  async getSearchSuggestions(query: string): Promise<string[]> {
    const response = await api.get(`${apiEndpoints.search.getSearchSuggestions}?query=${encodeURIComponent(query)}`);
    
    const suggestions = Array.isArray(response.data) ? response.data : response.data.data || [];
    return suggestions.map((suggestion: any) => 
      typeof suggestion === 'string' ? suggestion : suggestion.text || suggestion.title || ''
    );
  },

  // Placeholder for FAQ functionality - not in your API collection
  async getFAQ(query?: string): Promise<{ question: string; answer: string }[]> {
    // This would need to be implemented based on your backend
    return [];
  },
};