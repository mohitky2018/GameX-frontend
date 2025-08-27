import React from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
// import { eventService } from '../../services/eventService'; // Commented out for demo
import { mockEventService } from '../../services/mockServices';

export const LiveMatches: React.FC = () => {
  const { data: liveEvents = [], isLoading } = useQuery({
    queryKey: ['liveEvents'],
    queryFn: mockEventService.getLiveEvents,
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  if (isLoading) {
    return (
      <section className="mb-12">
        <h2 className="text-3xl font-bold theme-text-primary mb-8">Live Matches</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="card animate-pulse">
              <div className="h-24 bg-gray-700 rounded-lg" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (liveEvents.length === 0) {
    return (
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-white mb-8">Live Matches</h2>
        <div className="card text-center py-12">
          <div className="text-6xl mb-4">🎮</div>
          <h3 className="text-xl font-semibold theme-text-primary mb-2">No Live Matches</h3>
          <p className="text-text-secondary mb-6">
            Check back later for live tournament action!
          </p>
          <Link to="/events" className="btn-primary">
            Browse Upcoming Events
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-3">
          <h2 className="text-3xl font-bold theme-text-primary">Live Matches</h2>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
            <span className="text-red-500 font-semibold text-sm">LIVE</span>
          </div>
        </div>
        <Link
          to="/events?status=live"
          className="text-primary-orange hover:text-primary-orange-light transition-colors font-medium"
        >
          View All Live →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {liveEvents.slice(0, 4).map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="card group cursor-pointer relative overflow-hidden"
          >
            <Link to={`/events/${event.id}`}>
              {/* Live indicator */}
              <div className="absolute top-4 right-4 z-10">
                <div className="flex items-center space-x-2 bg-red-500 px-3 py-1 rounded-full">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  <span className="text-white text-xs font-bold">LIVE</span>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  <img
                    src={event.thumbnail || '/default-event.jpg'}
                    alt={event.title}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold theme-text-primary group-hover:text-primary-orange transition-colors truncate">
                    {event.title}
                  </h3>
                  <p className="text-text-secondary text-sm mb-2">{event.game}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center space-x-1">
                        <svg className="w-4 h-4 text-primary-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <span className="text-text-secondary">{event.currentParticipants} players</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <svg className="w-4 h-4 text-primary-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                        </svg>
                        <span className="text-primary-orange font-semibold">
                          ${event.prizePool.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Animated border */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary-orange rounded-xl transition-colors" />
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};