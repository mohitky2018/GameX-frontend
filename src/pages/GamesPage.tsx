import React from 'react';
import { useTrendingGames, useGamesByPlatform } from '../hooks/useGames';
import { GameCard } from '../components/games/GameCard';
import { ApiDebug } from '../components/debug/ApiDebug';
import { Loader2 } from 'lucide-react';

export const GamesPage: React.FC = () => {
  const { data: trendingGames, isLoading: isLoadingTrending, error: errorTrending } = useTrendingGames();
  const { data: mobileGames, isLoading: isLoadingMobile } = useGamesByPlatform('Mobile');
  const { data: pcGames, isLoading: isLoadingPC } = useGamesByPlatform('PC');
  const { data: consoleGames, isLoading: isLoadingConsole } = useGamesByPlatform('PlayStation');

  if (isLoadingTrending) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin text-primary-orange mx-auto mb-4" />
            <p className="theme-text-secondary">Loading games...</p>
          </div>
        </div>
      </div>
    );
  }

  if (errorTrending) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold theme-text-primary mb-4">Supported Games</h1>
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            <p>Failed to load games. Please try again later.</p>
            <p className="text-sm mt-2">Error: {(errorTrending as Error)?.message}</p>
          </div>
        </div>
      </div>
    );
  }

  // Use API data for games
  const displayTrendingGames = trendingGames?.slice(0, 4) || [];
  const displayMobileGames = mobileGames || [];
  const displayPCGames = pcGames || [];
  const displayConsoleGames = consoleGames || [];



  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold theme-text-primary mb-4">Supported Games</h1>
        <p className="theme-text-secondary">
          Compete in tournaments across the most popular esports titles
        </p>
      </div>

      {/* Trending Games Section */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-2xl font-bold theme-text-primary">🔥 Trending Games</h2>
          <span className="bg-primary-orange text-white px-3 py-1 rounded-full text-sm font-semibold">
            HOT
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayTrendingGames.map((game, index) => (
            <GameCard key={game.id} game={game} index={index} showTrendingRank={true} />
          ))}
        </div>
      </div>

      {/* Mobile Games Section */}
      {displayMobileGames.length > 0 && (
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <h2 className="text-2xl font-bold theme-text-primary">📱 Mobile Games</h2>
            {isLoadingMobile && <Loader2 className="w-4 h-4 animate-spin text-primary-orange" />}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayMobileGames.map((game, index) => (
              <GameCard key={game.id} game={game} index={index} />
            ))}
          </div>
        </div>
      )}

      {/* PC Games Section */}
      {displayPCGames.length > 0 && (
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <h2 className="text-2xl font-bold theme-text-primary">💻 PC Games</h2>
            {isLoadingPC && <Loader2 className="w-4 h-4 animate-spin text-primary-orange" />}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayPCGames.map((game, index) => (
              <GameCard key={game.id} game={game} index={index} />
            ))}
          </div>
        </div>
      )}

      {/* Console Games Section */}
      {displayConsoleGames.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <h2 className="text-2xl font-bold theme-text-primary">🎮 PlayStation Games</h2>
            {isLoadingConsole && <Loader2 className="w-4 h-4 animate-spin text-primary-orange" />}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayConsoleGames.map((game, index) => (
              <GameCard key={game.id} game={game} index={index} />
            ))}
          </div>
        </div>
      )}

      {/* Show message if no games are available */}
      {!isLoadingTrending && displayTrendingGames.length === 0 && (
        <div className="text-center py-12">
          <p className="theme-text-secondary text-lg">No games available at the moment.</p>
          <p className="theme-text-secondary text-sm mt-2">Please check back later.</p>
        </div>
      )}

      {/* Debug Panel */}
      <ApiDebug />
    </div>
  );
};