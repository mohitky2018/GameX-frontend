import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export const RecentActivity: React.FC = () => {
  // Mock data - replace with actual API call
  const activities = [
    {
      id: '1',
      type: 'tournament_win',
      title: 'Won CS2 Championship',
      description: 'Placed 1st in the weekly tournament',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      icon: '🏆',
      color: 'text-yellow-400',
    },
    {
      id: '2',
      type: 'level_up',
      title: 'Level Up!',
      description: 'Reached level 15',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      icon: '⬆️',
      color: 'text-primary-orange',
    },
    {
      id: '3',
      type: 'achievement',
      title: 'New Achievement',
      description: 'Unlocked "Headshot Master"',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      icon: '🎯',
      color: 'text-green-400',
    },
    {
      id: '4',
      type: 'match',
      title: 'Match Completed',
      description: 'Victory in Valorant ranked',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      icon: '⚔️',
      color: 'text-blue-400',
    },
  ];

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="card"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold theme-text-primary">Recent Activity</h3>
        <Link
          to="/profile"
          className="text-primary-orange hover:text-primary-orange-light transition-colors text-sm font-medium"
        >
          View All
        </Link>
      </div>

      <div className="space-y-4">
        {activities.map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-start space-x-3 p-3 rounded-lg theme-bg-primary hover:opacity-80 transition-colors"
          >
            <div className="flex-shrink-0 text-xl">
              {activity.icon}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className={`font-semibold ${activity.color} text-sm`}>
                {activity.title}
              </h4>
              <p className="text-text-secondary text-xs mb-1">
                {activity.description}
              </p>
              <span className="text-text-secondary text-xs">
                {formatTimeAgo(activity.timestamp)}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-700">
        <Link
          to="/profile"
          className="block text-center text-primary-orange hover:text-primary-orange-light transition-colors text-sm font-medium"
        >
          View Full Activity History →
        </Link>
      </div>
    </motion.div>
  );
};