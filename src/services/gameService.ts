import { api } from './api';
import { apiEndpoints } from '../config/environment';
import { Game, GameNews, GameUpdate, GamesApiResponse, GameApiResponse } from '../types';

export const gameService = {
  async getGames(filters?: {
    genre?: string;
    platform?: string;
    trending?: boolean;
    active?: boolean;
  }): Promise<Game[]> {
    try {
      const params = new URLSearchParams();
      if (filters?.genre) params.append('genre', filters.genre);
      if (filters?.platform) params.append('platform', filters.platform);
      if (filters?.trending !== undefined) params.append('trending', filters.trending.toString());
      if (filters?.active !== undefined) params.append('active', filters.active.toString());

      const response = await api.get<GamesApiResponse>(`${apiEndpoints.games.getGames}?${params.toString()}`);
      
      if (!response.data.isSuccess) {
        throw new Error(response.data.message || 'Failed to fetch games');
      }

      // Transform response data to match our Game interface
      return response.data.data.map((game: any) => ({
        id: game.id?.toString() || '',
        name: game.name || '',
        description: game.description || '',
        thumbnail: game.thumbnail || '',
        genre: game.genre || '',
        publisher: game.publisher || '',
        releaseDate: new Date(game.releaseDate || Date.now()),
        playerCount: game.playerCount || 0,
        isActive: game.isActive !== undefined ? game.isActive : true,
        platform: game.platform || '',
        isTrending: game.isTrending || false,
        trendingRank: game.trendingRank,
      }));
    } catch (error) {
      console.error('Error fetching games:', error);
      throw error;
    }
  },

  async getGame(id: string): Promise<Game> {
    try {
      const response = await api.get<GameApiResponse>(apiEndpoints.games.getGame(id));
      
      if (!response.data.isSuccess) {
        throw new Error(response.data.message || 'Failed to fetch game');
      }

      const game = response.data.data;
      
      return {
        id: game.id?.toString() || id,
        name: game.name || '',
        description: game.description || '',
        thumbnail: game.thumbnail || '',
        genre: game.genre || '',
        publisher: game.publisher || '',
        releaseDate: new Date(game.releaseDate || Date.now()),
        playerCount: game.playerCount || 0,
        isActive: game.isActive !== undefined ? game.isActive : true,
        platform: game.platform || '',
        isTrending: game.isTrending || false,
        trendingRank: game.trendingRank,
        events: game.events || [],
        stats: game.stats,
        recentNews: game.recentNews || [],
        recentUpdates: game.recentUpdates || [],
      };
    } catch (error) {
      console.error('Error fetching game:', error);
      throw error;
    }
  },

  // Alias for backward compatibility
  async getGameById(gameId: string): Promise<Game> {
    return this.getGame(gameId);
  },

  async getTrendingGames(limit: number = 10, platform?: string): Promise<Game[]> {
    try {
      const params = new URLSearchParams();
      params.append('limit', limit.toString());
      if (platform) params.append('platform', platform);

      const response = await api.get<GamesApiResponse>(`${apiEndpoints.games.getTrendingGames}?${params.toString()}`);
      
      if (!response.data.isSuccess) {
        throw new Error(response.data.message || 'Failed to fetch trending games');
      }

      return response.data.data.map((game: any) => ({
        id: game.id?.toString() || '',
        name: game.name || '',
        description: game.description || '',
        thumbnail: game.thumbnail || '',
        genre: game.genre || '',
        publisher: game.publisher || '',
        releaseDate: new Date(game.releaseDate || Date.now()),
        playerCount: game.playerCount || 0,
        isActive: game.isActive !== undefined ? game.isActive : true,
        platform: game.platform || '',
        isTrending: game.isTrending || false,
        trendingRank: game.trendingRank,
      }));
    } catch (error) {
      console.error('Error fetching trending games:', error);
      throw error;
    }
  },

  async getGamesByPlatform(platform: string): Promise<Game[]> {
    try {
      const response = await api.get<GamesApiResponse>(apiEndpoints.games.getGamesByPlatform(platform));
      
      if (!response.data.isSuccess) {
        console.warn(`Platform-specific API failed for ${platform}, falling back to filtering all games`);
        // Fallback: get all games and filter by platform
        const allGames = await this.getGames();
        return allGames.filter(game => 
          game.platform?.toLowerCase() === platform.toLowerCase()
        );
      }

      return response.data.data.map((game: any) => ({
        id: game.id?.toString() || '',
        name: game.name || '',
        description: game.description || '',
        thumbnail: game.thumbnail || '',
        genre: game.genre || '',
        publisher: game.publisher || '',
        releaseDate: new Date(game.releaseDate || Date.now()),
        playerCount: game.playerCount || 0,
        isActive: game.isActive !== undefined ? game.isActive : true,
        platform: game.platform || '',
        isTrending: game.isTrending || false,
        trendingRank: game.trendingRank,
      }));
    } catch (error) {
      console.error('Error fetching games by platform:', error);
      // Fallback: get all games and filter by platform
      try {
        const allGames = await this.getGames();
        return allGames.filter(game => 
          game.platform?.toLowerCase() === platform.toLowerCase()
        );
      } catch (fallbackError) {
        console.error('Fallback also failed:', fallbackError);
        return [];
      }
    }
  },

  async getGameStats(gameId: string): Promise<any> {
    try {
      const response = await api.get(apiEndpoints.games.getGameStats(gameId));
      
      if (!response.data.isSuccess) {
        console.warn(`Game stats API failed for game ${gameId}`);
        return null;
      }

      return response.data.data;
    } catch (error) {
      console.error('Error fetching game stats:', error);
      return null;
    }
  },

  async getGameNews(gameId: string, category?: string, page: number = 1, limit: number = 10): Promise<GameNews[]> {
    try {
      const params = new URLSearchParams();
      if (category) params.append('category', category);
      params.append('page', page.toString());
      params.append('limit', limit.toString());

      const response = await api.get(`${apiEndpoints.games.getGameNews(gameId)}?${params.toString()}`);
      
      if (!response.data.isSuccess) {
        console.warn(`Game news API failed for game ${gameId}`);
        return [];
      }

      const news = Array.isArray(response.data.data) ? response.data.data : [];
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
    } catch (error) {
      console.error('Error fetching game news:', error);
      return [];
    }
  },

  async getGameUpdates(gameId: string, type?: string, limit: number = 10): Promise<GameUpdate[]> {
    try {
      const params = new URLSearchParams();
      if (type) params.append('type', type);
      params.append('limit', limit.toString());

      const response = await api.get(`${apiEndpoints.games.getGameUpdates(gameId)}?${params.toString()}`);
      
      if (!response.data.isSuccess) {
        console.warn(`Game updates API failed for game ${gameId}`);
        return [];
      }

      const updates = Array.isArray(response.data.data) ? response.data.data : [];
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
    } catch (error) {
      console.error('Error fetching game updates:', error);
      return [];
    }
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