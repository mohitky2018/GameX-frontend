import { api } from './api';
import { apiEndpoints } from '../config/environment';
import { Game, GameNews, GameUpdate } from '../types';

export const gameService = {
  async getGames(filters?: {
    genre?: string;
    platform?: string;
    trending?: boolean;
    active?: boolean;
  }): Promise<Game[]> {
    const params = new URLSearchParams();
    if (filters?.genre) params.append('genre', filters.genre);
    if (filters?.platform) params.append('platform', filters.platform);
    if (filters?.trending !== undefined) params.append('trending', filters.trending.toString());
    if (filters?.active !== undefined) params.append('active', filters.active.toString());

    const response = await api.get(`${apiEndpoints.games.getGames}?${params.toString()}`);
    
    // Transform response data to match our Game interface
    const games = Array.isArray(response.data) ? response.data : response.data.data || [];
    return games.map((game: any) => ({
      id: game.id?.toString() || '',
      name: game.name || game.title || '',
      description: game.description || '',
      thumbnail: game.thumbnail || game.image || '',
      genre: game.genre || '',
      publisher: game.publisher || game.developer || '',
      releaseDate: new Date(game.releaseDate || Date.now()),
      playerCount: game.playerCount || 0,
      isActive: game.isActive !== undefined ? game.isActive : true,
    }));
  },

  async getGame(id: string): Promise<Game> {
    const response = await api.get(apiEndpoints.games.getGame(id));
    const game = response.data;
    
    return {
      id: game.id?.toString() || id,
      name: game.name || game.title || '',
      description: game.description || '',
      thumbnail: game.thumbnail || game.image || '',
      genre: game.genre || '',
      publisher: game.publisher || game.developer || '',
      releaseDate: new Date(game.releaseDate || Date.now()),
      playerCount: game.playerCount || 0,
      isActive: game.isActive !== undefined ? game.isActive : true,
    };
  },

  // Alias for backward compatibility
  async getGameById(gameId: string): Promise<Game> {
    return this.getGame(gameId);
  },

  async getTrendingGames(limit: number = 10, platform?: string): Promise<Game[]> {
    const params = new URLSearchParams();
    params.append('limit', limit.toString());
    if (platform) params.append('platform', platform);

    const response = await api.get(`${apiEndpoints.games.getTrendingGames}?${params.toString()}`);
    
    const games = Array.isArray(response.data) ? response.data : response.data.data || [];
    return games.map((game: any) => ({
      id: game.id?.toString() || '',
      name: game.name || game.title || '',
      description: game.description || '',
      thumbnail: game.thumbnail || game.image || '',
      genre: game.genre || '',
      publisher: game.publisher || game.developer || '',
      releaseDate: new Date(game.releaseDate || Date.now()),
      playerCount: game.playerCount || 0,
      isActive: game.isActive !== undefined ? game.isActive : true,
    }));
  },

  async getGamesByPlatform(platform: string): Promise<Game[]> {
    const response = await api.get(apiEndpoints.games.getGamesByPlatform(platform));
    
    const games = Array.isArray(response.data) ? response.data : response.data.data || [];
    return games.map((game: any) => ({
      id: game.id?.toString() || '',
      name: game.name || game.title || '',
      description: game.description || '',
      thumbnail: game.thumbnail || game.image || '',
      genre: game.genre || '',
      publisher: game.publisher || game.developer || '',
      releaseDate: new Date(game.releaseDate || Date.now()),
      playerCount: game.playerCount || 0,
      isActive: game.isActive !== undefined ? game.isActive : true,
    }));
  },

  async getGameStats(gameId: string): Promise<any> {
    const response = await api.get(apiEndpoints.games.getGameStats(gameId));
    return response.data;
  },

  async getGameNews(gameId: string, category?: string, page: number = 1, limit: number = 10): Promise<GameNews[]> {
    const params = new URLSearchParams();
    if (category) params.append('category', category);
    params.append('page', page.toString());
    params.append('limit', limit.toString());

    const response = await api.get(`${apiEndpoints.games.getGameNews(gameId)}?${params.toString()}`);
    
    const news = Array.isArray(response.data) ? response.data : response.data.data || [];
    return news.map((item: any) => ({
      id: item.id?.toString() || '',
      title: item.title || '',
      content: item.content || '',
      summary: item.summary || item.description || '',
      thumbnail: item.thumbnail || item.image || '',
      author: item.author || 'GameX Team',
      publishedAt: new Date(item.publishedAt || item.createdAt || Date.now()),
      gameId: gameId,
      category: item.category || 'announcement',
      tags: item.tags || [],
      readTime: item.readTime || 5,
    }));
  },

  async getGameUpdates(gameId: string, type?: string, limit: number = 10): Promise<GameUpdate[]> {
    const params = new URLSearchParams();
    if (type) params.append('type', type);
    params.append('limit', limit.toString());

    const response = await api.get(`${apiEndpoints.games.getGameUpdates(gameId)}?${params.toString()}`);
    
    const updates = Array.isArray(response.data) ? response.data : response.data.data || [];
    return updates.map((update: any) => ({
      id: update.id?.toString() || '',
      version: update.version || '1.0.0',
      title: update.title || '',
      description: update.description || '',
      releaseDate: new Date(update.releaseDate || update.createdAt || Date.now()),
      gameId: gameId,
      type: update.type || 'minor',
      changes: update.changes || [],
    }));
  },

  // Backward compatibility methods
  async getGameEvents(gameId: string, status?: string, limit = 20, page = 1) {
    // This would typically call the events service
    // For now, return empty structure to maintain compatibility
    return {
      events: [],
      total: 0,
      upcoming: 0,
      ongoing: 0,
      past: 0,
    };
  },

  async getFeaturedGameContent(gameId: string) {
    // This would combine multiple API calls
    return {
      featuredEvent: null,
      latestNews: null,
      recentUpdate: null,
    };
  },
};