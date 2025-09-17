import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Game } from '../../types';

interface GameCardProps {
  game: Game;
  index: number;
  showTrendingRank?: boolean;
}

export const GameCard: React.FC<GameCardProps> = ({ game, index, showTrendingRank = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card group relative overflow-hidden"
    >
      <Link to={`/games/${game.id}`} className="block cursor-pointer">
        <div className="relative overflow-hidden rounded-lg mb-4">
          <img
            src={game.thumbnail || 'https://via.placeholder.com/400x200?text=Game+Image'}
            alt={game.name}
            className="w-full h-40 object-cover transition-transform duration-300 group-hover:scale-110"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x200?text=Game+Image';
            }}
          />
          <div className="absolute top-3 right-3 flex gap-2">
            {game.isTrending && (
              <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                TRENDING
              </span>
            )}
            {game.isActive && (
              <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                ACTIVE
              </span>
            )}
          </div>
          <div className="absolute top-3 left-3">
            <span className="bg-black/70 text-white px-2 py-1 rounded-full text-xs font-semibold">
              {game.platform || 'Multi-Platform'}
            </span>
          </div>
          {showTrendingRank && game.trendingRank && (
            <div className="absolute bottom-3 left-3">
              <span className="bg-primary-orange text-white px-2 py-1 rounded-full text-xs font-bold">
                #{game.trendingRank}
              </span>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-bold theme-text-primary group-hover:text-primary-orange transition-colors line-clamp-1">
            {game.name}
          </h3>
          
          <p className="theme-text-secondary text-sm line-clamp-2">
            {game.description}
          </p>

          <div className="flex items-center justify-between text-sm">
            <span className="theme-text-secondary theme-bg-primary px-2 py-1 rounded-full">
              {game.genre}
            </span>
            <span className="text-primary-orange font-semibold">
              {game.playerCount?.toLocaleString() || '0'}
            </span>
          </div>

          <div className="pt-2 border-t theme-border">
            <p className="theme-text-secondary text-sm">
              Publisher: {game.publisher}
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};