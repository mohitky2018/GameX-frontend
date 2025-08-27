import React from 'react';
import { motion } from 'framer-motion';

export const GamesPage: React.FC = () => {
  const games = [
    {
      id: '1',
      name: 'Counter-Strike 2',
      description: 'The legendary tactical FPS returns with enhanced graphics and gameplay.',
      thumbnail: '/games/cs2.jpg',
      genre: 'FPS',
      publisher: 'Valve',
      playerCount: 850000,
      isActive: true,
    },
    {
      id: '2',
      name: 'Valorant',
      description: 'Tactical 5v5 character-based shooter from Riot Games.',
      thumbnail: '/games/valorant.jpg',
      genre: 'FPS',
      publisher: 'Riot Games',
      playerCount: 750000,
      isActive: true,
    },
    {
      id: '3',
      name: 'League of Legends',
      description: 'The world\'s most popular MOBA game.',
      thumbnail: '/games/lol.jpg',
      genre: 'MOBA',
      publisher: 'Riot Games',
      playerCount: 1200000,
      isActive: true,
    },
    {
      id: '4',
      name: 'Dota 2',
      description: 'Complex MOBA with the biggest prize pools in esports.',
      thumbnail: '/games/dota2.jpg',
      genre: 'MOBA',
      publisher: 'Valve',
      playerCount: 400000,
      isActive: true,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-4">Supported Games</h1>
        <p className="text-text-secondary">
          Compete in tournaments across the most popular esports titles
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((game, index) => (
          <motion.div
            key={game.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="card group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-lg mb-4">
              <img
                src={game.thumbnail}
                alt={game.name}
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute top-4 right-4">
                <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                  ACTIVE
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xl font-bold text-white group-hover:text-primary-orange transition-colors">
                {game.name}
              </h3>
              
              <p className="text-text-secondary text-sm">
                {game.description}
              </p>

              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary bg-background-primary px-3 py-1 rounded-full">
                  {game.genre}
                </span>
                <span className="text-primary-orange font-semibold">
                  {game.playerCount.toLocaleString()} players
                </span>
              </div>

              <div className="pt-2 border-t border-gray-700">
                <p className="text-text-secondary text-sm">
                  Publisher: {game.publisher}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};