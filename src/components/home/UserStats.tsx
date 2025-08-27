import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';

export const UserStats: React.FC = () => {
  const { user } = useAuth();

  if (!user) return null;

  const stats = [
    {
      label: 'Level',
      value: user.level,
      icon: '🏆',
      color: 'text-primary-orange',
    },
    {
      label: 'XP',
      value: user.xp.toLocaleString(),
      icon: '⭐',
      color: 'text-yellow-400',
    },
    {
      label: 'Win Rate',
      value: `${user.stats.winRate}%`,
      icon: '🎯',
      color: 'text-green-400',
    },
    {
      label: 'Rank',
      value: user.stats.rank,
      icon: '🥇',
      color: 'text-purple-400',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold theme-text-primary">Your Stats</h3>
        <div className="flex items-center space-x-2">
          <img
            src={user.avatar || '/default-avatar.png'}
            alt={user.username}
            className="w-8 h-8 rounded-full border-2 border-primary-orange"
          />
          <span className="theme-text-secondary">{user.username}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="theme-bg-primary rounded-lg p-4 text-center"
          >
            <div className="text-2xl mb-2">{stat.icon}</div>
            <div className={`text-2xl font-bold ${stat.color} mb-1`}>
              {stat.value}
            </div>
            <div className="theme-text-secondary text-sm">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between mb-2">
          <span className="theme-text-secondary text-sm">Progress to Level {user.level + 1}</span>
          <span className="theme-text-secondary text-sm">
            {user.xp % 1000}/1000 XP
          </span>
        </div>
        <div className="w-full theme-bg-primary rounded-full h-2">
          <motion.div
            className="bg-orange-gradient h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(user.xp % 1000) / 10}%` }}
            transition={{ duration: 1, delay: 0.5 }}
          />
        </div>
      </div>
    </motion.div>
  );
};