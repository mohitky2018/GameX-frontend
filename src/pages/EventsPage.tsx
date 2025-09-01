import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { eventService } from '../services/eventService';
import { EventCard } from '../components/events/EventCard';
import { ApiTest } from '../components/debug/ApiTest';

export const EventsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    game: searchParams.get('game') || '',
    status: searchParams.get('status') || '',
    search: searchParams.get('search') || '',
    page: parseInt(searchParams.get('page') || '1'),
    limit: 12,
  });

  const { data, isLoading, error } = useQuery({
    queryKey: ['events', filters],
    queryFn: () => eventService.getEvents(filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
  });

  const handleFilterChange = (key: string, value: string | number) => {
    const pageValue = key !== 'page' ? 1 : typeof value === 'string' ? parseInt(value) || 1 : value;
    const newFilters = { ...filters, [key]: value, page: pageValue };
    setFilters(newFilters);
    
    // Update URL params
    const newParams = new URLSearchParams();
    Object.entries(newFilters).forEach(([k, v]) => {
      if (v && k !== 'limit') newParams.set(k, v.toString());
    });
    setSearchParams(newParams);
  };

  const handlePageChange = (page: number) => {
    handleFilterChange('page', page);
  };

  const games = ['CS2', 'Valorant', 'League of Legends', 'Dota 2', 'Overwatch 2'];
  const statuses = ['upcoming', 'live', 'completed'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-4">Events & Tournaments</h1>
        <p className="text-text-secondary">
          Discover and join competitive gaming events from around the world
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8 p-6 bg-background-secondary rounded-xl border border-gray-700">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Search Events
            </label>
            <input
              type="text"
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              placeholder="Search by name..."
              className="input-field"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Game
            </label>
            <select
              value={filters.game}
              onChange={(e) => handleFilterChange('game', e.target.value)}
              className="input-field"
            >
              <option value="">All Games</option>
              {games.map((game) => (
                <option key={game} value={game}>
                  {game}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Status
            </label>
            <select
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              className="input-field"
            >
              <option value="">All Status</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={() => {
                setFilters({ game: '', status: '', search: '', page: 1, limit: 12 });
                setSearchParams({});
              }}
              className="btn-secondary w-full"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {error ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">⚠️</div>
          <h3 className="text-xl font-semibold text-white mb-2">Error Loading Events</h3>
          <p className="text-text-secondary mb-6">
            There was an issue loading events. Please try again later.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="btn-primary"
          >
            Retry
          </button>
        </div>
      ) : isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="card animate-pulse">
              <div className="h-48 bg-gray-700 rounded-lg mb-4" />
              <div className="h-4 bg-gray-700 rounded mb-2" />
              <div className="h-4 bg-gray-700 rounded w-2/3" />
            </div>
          ))}
        </div>
      ) : data?.events.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-white mb-2">No Events Found</h3>
          <p className="text-text-secondary mb-6">
            Try adjusting your filters or check back later for new events.
          </p>
          <button
            onClick={() => {
              setFilters({ game: '', status: '', search: '', page: 1, limit: 12 });
              setSearchParams({});
            }}
            className="btn-primary"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between mb-6">
            <p className="text-text-secondary">
              Showing {((data?.currentPage || 1) - 1) * filters.limit + 1} - {Math.min((data?.currentPage || 1) * filters.limit, data?.total || 0)} of {data?.total} events
            </p>
            {data && data.totalPages > 1 && (
              <div className="text-text-secondary text-sm">
                Page {data.currentPage} of {data.totalPages}
              </div>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data?.events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <EventCard event={event} />
              </motion.div>
            ))}
          </div>

          {/* Pagination */}
          {data && data.totalPages > 1 && (
            <div className="flex justify-center items-center space-x-2 mt-8">
              <button
                onClick={() => handlePageChange(data.currentPage - 1)}
                disabled={!data.hasPreviousPage}
                className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              
              <div className="flex space-x-1">
                {Array.from({ length: Math.min(5, data.totalPages) }, (_, i) => {
                  const pageNum = Math.max(1, Math.min(data.totalPages - 4, data.currentPage - 2)) + i;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => handlePageChange(pageNum)}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        pageNum === data.currentPage
                          ? 'bg-primary-orange text-white'
                          : 'bg-background-secondary text-text-secondary hover:bg-gray-700'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>
              
              <button
                onClick={() => handlePageChange(data.currentPage + 1)}
                disabled={!data.hasNextPage}
                className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
      
      {/* Debug panel - remove in production */}
      {process.env.NODE_ENV === 'development' && <ApiTest />}
    </div>
  );
};