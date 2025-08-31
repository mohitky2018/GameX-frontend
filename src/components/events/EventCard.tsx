import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Event } from '../../types';

interface EventCardProps {
  event: Event;
}

export const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatPrizePool = (amount: number) => {
    if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(1)}M`;
    } else if (amount >= 1000) {
      return `$${(amount / 1000).toFixed(0)}K`;
    }
    return `$${amount}`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live':
        return 'bg-red-500';
      case 'upcoming':
        return 'bg-primary-orange';
      case 'completed':
        return 'bg-gray-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="card group cursor-pointer h-full flex flex-col"
    >
      <Link to={`/events/${event.id}`} className="flex flex-col h-full">
        <div className="relative overflow-hidden rounded-lg mb-4 flex-shrink-0">
          <img
            src={event.thumbnail || '/default-event.jpg'}
            alt={event.title}
            className="w-full h-40 sm:h-48 object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
            <span className={`px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs font-semibold text-white ${getStatusColor(event.status)}`}>
              {event.status.toUpperCase()}
            </span>
          </div>
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-black/50 backdrop-blur-sm rounded-lg px-2 py-1 sm:px-3 sm:py-1">
            <span className="text-primary-orange font-bold text-xs sm:text-sm">
              ${formatPrizePool(event.prizePool)}
            </span>
          </div>
        </div>

        <div className="space-y-3 flex-grow flex flex-col">
          <h3 className="text-lg sm:text-xl font-bold theme-text-primary group-hover:text-primary-orange transition-colors line-clamp-2">
            {event.title}
          </h3>
          
          <p className="theme-text-secondary text-sm line-clamp-2 flex-grow">
            {event.description}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm gap-2 sm:gap-0">
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4 text-primary-orange flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="theme-text-secondary text-xs sm:text-sm">{formatDate(event.startDate)}</span>
            </div>
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4 text-primary-orange flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="theme-text-secondary text-xs sm:text-sm">
                {event.currentParticipants}/{event.maxParticipants}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs sm:text-sm theme-text-secondary theme-bg-primary px-2 py-1 sm:px-3 sm:py-1 rounded-full truncate max-w-[120px] sm:max-w-none">
              {event.game}
            </span>
            <div className="flex items-center space-x-1 flex-shrink-0">
              <div className="w-2 h-2 bg-primary-orange rounded-full animate-pulse" />
              <span className="text-xs text-primary-orange font-medium">
                {event.status === 'live' ? 'LIVE' : 'REGISTER'}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};