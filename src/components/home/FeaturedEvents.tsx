import React from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { eventService } from '../../services/eventService';
// import { mockEventService } from '../../services/mockServices'; // Fallback for demo
import { EventCard } from '../events/EventCard';

export const FeaturedEvents: React.FC = () => {
  const { data: events = [], isLoading, error } = useQuery({
    queryKey: ['featuredEvents'],
    queryFn: eventService.getFeaturedEvents,
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
  });

  if (error) {
    return (
      <section className="mb-8 sm:mb-12">
        <h2 className="text-2xl sm:text-3xl font-bold theme-text-primary mb-6 sm:mb-8">Featured Events</h2>
        <div className="text-center py-8">
          <p className="text-text-secondary">Unable to load featured events</p>
        </div>
      </section>
    );
  }

  if (isLoading) {
    return (
      <section className="mb-8 sm:mb-12">
        <h2 className="text-2xl sm:text-3xl font-bold theme-text-primary mb-6 sm:mb-8">Featured Events</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="card animate-pulse">
              <div className="h-40 sm:h-48 bg-gray-700 rounded-lg mb-4" />
              <div className="h-4 bg-gray-700 rounded mb-2" />
              <div className="h-4 bg-gray-700 rounded w-2/3" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="mb-8 sm:mb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 sm:mb-8 gap-4">
        <h2 className="text-2xl sm:text-3xl font-bold theme-text-primary">Featured Events</h2>
        <Link
          to="/events"
          className="text-primary-orange hover:text-primary-orange-light transition-colors font-medium text-sm sm:text-base self-start sm:self-auto"
        >
          View All Events →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
        {events.slice(0, 6).map((event, index) => (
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
    </section>
  );
};