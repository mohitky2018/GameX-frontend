import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { searchService } from '../services/searchService';

export const SearchPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [filters, setFilters] = useState({
    type: '',
    game: '',
  });

  const { data: results = [], isLoading } = useQuery({
    queryKey: ['search', query, filters],
    queryFn: () => searchService.search(query, filters),
    enabled: query.length > 0,
  });

  const { data: faq = [] } = useQuery({
    queryKey: ['faq', query],
    queryFn: () => searchService.getFAQ(query),
    enabled: query.length > 2,
  });

  if (!query) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
        <div className="text-6xl mb-4">🔍</div>
        <h1 className="text-2xl font-bold text-white mb-2">Search EsportsHub</h1>
        <p className="text-text-secondary">Enter a search term to find events, players, and more.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-4">
          Search Results for "{query}"
        </h1>
        {!isLoading && (
          <p className="text-text-secondary">
            Found {results.length} results
          </p>
        )}
      </div>

      {/* Filters */}
      <div className="mb-8 p-6 bg-background-secondary rounded-xl border border-gray-700">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Type
            </label>
            <select
              value={filters.type}
              onChange={(e) => setFilters({ ...filters, type: e.target.value })}
              className="input-field"
            >
              <option value="">All Types</option>
              <option value="event">Events</option>
              <option value="user">Users</option>
              <option value="team">Teams</option>
              <option value="game">Games</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Game
            </label>
            <select
              value={filters.game}
              onChange={(e) => setFilters({ ...filters, game: e.target.value })}
              className="input-field"
            >
              <option value="">All Games</option>
              <option value="CS2">CS2</option>
              <option value="Valorant">Valorant</option>
              <option value="League of Legends">League of Legends</option>
              <option value="Dota 2">Dota 2</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={() => setFilters({ type: '', game: '' })}
              className="btn-secondary w-full"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="card animate-pulse">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gray-700 rounded-lg" />
                <div className="flex-1">
                  <div className="h-4 bg-gray-700 rounded mb-2" />
                  <div className="h-4 bg-gray-700 rounded w-2/3" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : results.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">😔</div>
          <h3 className="text-xl font-semibold text-white mb-2">No Results Found</h3>
          <p className="text-text-secondary mb-6">
            Try adjusting your search terms or filters.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Search Results */}
          <div className="space-y-4">
            {results.map((result, index) => (
              <motion.div
                key={result.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card hover:border-primary-orange transition-colors cursor-pointer"
              >
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <img
                      src={result.thumbnail || '/default-thumbnail.jpg'}
                      alt={result.title}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="text-lg font-semibold text-white truncate">
                        {result.title}
                      </h3>
                      <span className="text-xs bg-primary-orange text-white px-2 py-1 rounded-full">
                        {result.type.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-text-secondary text-sm line-clamp-2">
                      {result.description}
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <div className="text-primary-orange font-semibold text-sm">
                      {Math.round(result.relevanceScore * 100)}% match
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* FAQ Section */}
          {faq.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-white mb-6">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {faq.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="card"
                  >
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {item.question}
                    </h3>
                    <p className="text-text-secondary">
                      {item.answer}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};