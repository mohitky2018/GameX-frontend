import React, { useState } from 'react';
import { useGames, useTrendingGames, useGame } from '../../hooks/useGames';
import { Loader2, ChevronDown, ChevronUp } from 'lucide-react';

export const ApiDebug: React.FC = () => {
  const [showDebug, setShowDebug] = useState(false);
  const [selectedGameId, setSelectedGameId] = useState('1');
  
  const { data: allGames, isLoading: loadingAll, error: errorAll } = useGames();
  const { data: trendingGames, isLoading: loadingTrending, error: errorTrending } = useTrendingGames();
  const { data: gameDetails, isLoading: loadingGame, error: errorGame } = useGame(selectedGameId);

  if (!showDebug) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={() => setShowDebug(true)}
          className="bg-primary-orange text-white px-4 py-2 rounded-lg shadow-lg hover:bg-orange-600 transition-colors"
        >
          Show API Debug
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-xl max-w-md max-h-96 overflow-y-auto">
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">API Debug Panel</h3>
          <button
            onClick={() => setShowDebug(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            <ChevronUp className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-sm">
          {/* All Games */}
          <div>
            <h4 className="font-medium text-blue-600">All Games API</h4>
            {loadingAll ? (
              <div className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Loading...</span>
              </div>
            ) : errorAll ? (
              <div className="text-red-600">Error: {(errorAll as Error).message}</div>
            ) : (
              <div className="text-green-600">
                ✓ Loaded {allGames?.length || 0} games
              </div>
            )}
          </div>

          {/* Trending Games */}
          <div>
            <h4 className="font-medium text-blue-600">Trending Games API</h4>
            {loadingTrending ? (
              <div className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Loading...</span>
              </div>
            ) : errorTrending ? (
              <div className="text-red-600">Error: {(errorTrending as Error).message}</div>
            ) : (
              <div className="text-green-600">
                ✓ Loaded {trendingGames?.length || 0} trending games
              </div>
            )}
          </div>

          {/* Game Details */}
          <div>
            <h4 className="font-medium text-blue-600">Game Details API</h4>
            <select
              value={selectedGameId}
              onChange={(e) => setSelectedGameId(e.target.value)}
              className="w-full p-1 border rounded mb-2"
            >
              {allGames?.slice(0, 5).map(game => (
                <option key={game.id} value={game.id}>
                  {game.name}
                </option>
              ))}
            </select>
            {loadingGame ? (
              <div className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Loading...</span>
              </div>
            ) : errorGame ? (
              <div className="text-red-600">Error: {(errorGame as Error).message}</div>
            ) : gameDetails ? (
              <div className="text-green-600">
                ✓ Loaded game: {gameDetails.name}
              </div>
            ) : null}
          </div>

          {/* Sample Data */}
          {trendingGames && trendingGames.length > 0 && (
            <div>
              <h4 className="font-medium text-blue-600">Sample Game Data</h4>
              <pre className="bg-gray-100 dark:bg-gray-700 p-2 rounded text-xs overflow-x-auto">
                {JSON.stringify(trendingGames[0], null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};