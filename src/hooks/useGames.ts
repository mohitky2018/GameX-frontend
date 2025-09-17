import { useQuery } from '@tanstack/react-query';
import { gameService } from '../services/gameService';

export const useGames = (filters?: {
  genre?: string;
  platform?: string;
  trending?: boolean;
  active?: boolean;
}) => {
  return useQuery({
    queryKey: ['games', filters],
    queryFn: () => gameService.getGames(filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useGame = (id: string) => {
  return useQuery({
    queryKey: ['game', id],
    queryFn: () => gameService.getGame(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    cacheTime: 10 * 60 * 1000,
  });
};

export const useTrendingGames = (limit: number = 10, platform?: string) => {
  return useQuery({
    queryKey: ['trending-games', limit, platform],
    queryFn: () => gameService.getTrendingGames(limit, platform),
    staleTime: 2 * 60 * 1000, // 2 minutes for trending data
    cacheTime: 5 * 60 * 1000,
  });
};

export const useGamesByPlatform = (platform: string) => {
  return useQuery({
    queryKey: ['games-by-platform', platform],
    queryFn: () => gameService.getGamesByPlatform(platform),
    enabled: !!platform,
    staleTime: 5 * 60 * 1000,
    cacheTime: 10 * 60 * 1000,
    retry: 2,
    retryDelay: 1000,
  });
};

export const useGameStats = (gameId: string) => {
  return useQuery({
    queryKey: ['game-stats', gameId],
    queryFn: () => gameService.getGameStats(gameId),
    enabled: !!gameId,
    staleTime: 5 * 60 * 1000,
    cacheTime: 10 * 60 * 1000,
  });
};

export const useGameNews = (gameId: string, category?: string, page: number = 1, limit: number = 10) => {
  return useQuery({
    queryKey: ['game-news', gameId, category, page, limit],
    queryFn: () => gameService.getGameNews(gameId, category, page, limit),
    enabled: !!gameId,
    staleTime: 5 * 60 * 1000,
    cacheTime: 10 * 60 * 1000,
    retry: 1,
    retryDelay: 1000,
  });
};

export const useGameUpdates = (gameId: string, type?: string, limit: number = 10) => {
  return useQuery({
    queryKey: ['game-updates', gameId, type, limit],
    queryFn: () => gameService.getGameUpdates(gameId, type, limit),
    enabled: !!gameId,
    staleTime: 5 * 60 * 1000,
    cacheTime: 10 * 60 * 1000,
    retry: 1,
    retryDelay: 1000,
  });
};