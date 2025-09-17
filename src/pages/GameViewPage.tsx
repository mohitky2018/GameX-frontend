import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Trophy, Users, TrendingUp, Clock, Tag, Loader2 } from 'lucide-react';
import { useGame, useGameStats, useGameNews, useGameUpdates } from '../hooks/useGames';

export const GameViewPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<'events' | 'news' | 'updates'>('events');
  const [eventFilter, setEventFilter] = useState<'all' | 'upcoming' | 'ongoing' | 'past'>('all');

  // Fetch game data using React Query hooks
  const { data: gameData, isLoading: isLoadingGame, error: gameError } = useGame(id || '');
  const { data: gameStats } = useGameStats(id || '');
  const { data: gameNews, isLoading: isLoadingNews } = useGameNews(id || '');
  const { data: gameUpdates, isLoading: isLoadingUpdates } = useGameUpdates(id || '');

  if (!id) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold theme-text-primary mb-4">Game Not Found</h1>
          <p className="theme-text-secondary">The requested game could not be found.</p>
        </div>
      </div>
    );
  }

  if (isLoadingGame) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin text-primary-orange mx-auto mb-4" />
            <p className="theme-text-secondary">Loading game details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (gameError || !gameData) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold theme-text-primary mb-4">Error Loading Game</h1>
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            <p>Failed to load game details. Please try again later.</p>
            <p className="text-sm mt-2">Error: {(gameError as Error)?.message}</p>
          </div>
        </div>
      </div>
    );
  }

  // Calculate stats from API data
  const stats = gameData.stats || gameStats || {
    totalEvents: gameData.events?.length || 0,
    activeEvents: gameData.events?.filter(e => e.status === 'live' || e.status === 'upcoming').length || 0,
    totalPrizePool: 0,
    monthlyGrowth: 0,
    activePlayers: Math.floor(gameData.playerCount * 0.18), // Estimate 18% active
  };



  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return 'bg-blue-500';
      case 'live': return 'bg-red-500';
      case 'completed': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'update': return 'bg-blue-500';
      case 'tournament': return 'bg-green-500';
      case 'patch': return 'bg-yellow-500';
      case 'announcement': return 'bg-purple-500';
      case 'community': return 'bg-pink-500';
      default: return 'bg-gray-500';
    }
  };

  const getUpdateTypeColor = (type: string) => {
    switch (type) {
      case 'major': return 'bg-red-500';
      case 'minor': return 'bg-yellow-500';
      case 'hotfix': return 'bg-orange-500';
      case 'balance': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Game Header */}
      <div className="mb-8">
        <div className="relative overflow-hidden rounded-xl mb-6">
          <img
            src={gameData.thumbnail || 'https://via.placeholder.com/800x300?text=Game+Banner'}
            alt={gameData.name}
            className="w-full h-64 object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/800x300?text=Game+Banner';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                {gameData.platform || 'Multi-Platform'}
              </span>
              {gameData.isActive && (
                <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  ACTIVE
                </span>
              )}
              {gameData.isTrending && (
                <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  TRENDING
                </span>
              )}
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">{gameData.name}</h1>
            <p className="text-gray-200 text-lg max-w-3xl">{gameData.description}</p>
          </div>
        </div>

        {/* Game Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="card text-center">
            <Users className="w-8 h-8 text-primary-orange mx-auto mb-2" />
            <div className="text-2xl font-bold theme-text-primary">
              {gameData.playerCount?.toLocaleString() || '0'}
            </div>
            <div className="theme-text-secondary text-sm">Total Players</div>
          </div>
          <div className="card text-center">
            <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <div className="text-2xl font-bold theme-text-primary">
              {stats.activePlayers?.toLocaleString() || '0'}
            </div>
            <div className="theme-text-secondary text-sm">Active Players</div>
          </div>
          <div className="card text-center">
            <Trophy className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
            <div className="text-2xl font-bold theme-text-primary">
              {stats.totalEvents || '0'}
            </div>
            <div className="theme-text-secondary text-sm">Total Events</div>
          </div>
          <div className="card text-center">
            <Calendar className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold theme-text-primary">
              {stats.activeEvents || '0'}
            </div>
            <div className="theme-text-secondary text-sm">Active Events</div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 mb-8 theme-bg-secondary rounded-lg p-1">
        {[
          { key: 'events', label: 'Events', icon: Calendar },
          { key: 'news', label: 'News & Updates', icon: TrendingUp },
          { key: 'updates', label: 'Game Updates', icon: Tag },
        ].map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key as any)}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-md font-medium transition-colors ${activeTab === key
              ? 'bg-primary-orange text-white'
              : 'theme-text-secondary hover:theme-text-primary'
              }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Events Tab */}
      {activeTab === 'events' && (
        <div>
          {/* Event Filters */}
          <div className="flex flex-wrap gap-2 mb-6">
            {[
              { key: 'all', label: 'All Events' },
              { key: 'upcoming', label: 'Upcoming' },
              { key: 'ongoing', label: 'Ongoing' },
              { key: 'past', label: 'Past' },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setEventFilter(key as any)}
                className={`px-4 py-2 rounded-full font-medium transition-colors ${eventFilter === key
                  ? 'bg-primary-orange text-white'
                  : 'theme-bg-secondary theme-text-secondary hover:theme-text-primary'
                  }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Events Grid */}
          {gameData.events && gameData.events.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {gameData.events.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card group cursor-pointer"
                >
                  <div className="relative overflow-hidden rounded-lg mb-4">
                    <img
                      src={event.thumbnail || 'https://via.placeholder.com/400x200?text=Event+Image'}
                      alt={event.title}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x200?text=Event+Image';
                      }}
                    />
                    <div className="absolute top-4 right-4">
                      <span className={`${getStatusColor(event.status)} text-white px-2 py-1 rounded-full text-xs font-semibold uppercase`}>
                        {event.status}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xl font-bold theme-text-primary group-hover:text-primary-orange transition-colors">
                      {event.title}
                    </h3>

                    <p className="theme-text-secondary text-sm line-clamp-2">
                      {event.description}
                    </p>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 theme-text-secondary">
                        <Calendar className="w-4 h-4" />
                        {new Date(event.startDate).toLocaleDateString()}
                      </div>
                      <div className="text-primary-orange font-semibold">
                        ₹{event.prizePool?.toLocaleString() || '0'}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm pt-2 border-t theme-border">
                      <span className="theme-text-secondary">
                        {event.currentParticipants || 0}/{event.maxParticipants || 0} participants
                      </span>
                      <span className="theme-text-secondary">
                        by {event.organizer || 'GameX'}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold theme-text-primary mb-2">No Events Available</h3>
              <p className="theme-text-secondary">There are currently no events for this game.</p>
            </div>
          )}
        </div>
      )}

      {/* News Tab */}
      {activeTab === 'news' && (
        <div className="space-y-6">
          {isLoadingNews && (
            <div className="text-center py-8">
              <Loader2 className="w-6 h-6 animate-spin text-primary-orange mx-auto mb-2" />
              <p className="theme-text-secondary">Loading news...</p>
            </div>
          )}
          {gameNews && gameNews.length > 0 ? (
            gameNews.map((news, index) => (
              <motion.div
                key={news.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card group cursor-pointer"
              >
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <img
                      src={news.thumbnail}
                      alt={news.title}
                      className="w-48 h-32 object-cover rounded-lg"
                    />
                  </div>

                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-3">
                      <span className={`${getCategoryColor(news.category)} text-white px-2 py-1 rounded-full text-xs font-semibold uppercase`}>
                        {news.category}
                      </span>
                      <div className="flex items-center gap-2 theme-text-secondary text-sm">
                        <Clock className="w-4 h-4" />
                        {news.readTime} min read
                      </div>
                    </div>

                    <h3 className="text-xl font-bold theme-text-primary group-hover:text-primary-orange transition-colors">
                      {news.title}
                    </h3>

                    <p className="theme-text-secondary">
                      {news.summary}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm theme-text-secondary">
                        <span>By {news.author}</span>
                        <span>{new Date(news.publishedAt).toLocaleDateString()}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        {news.tags?.slice(0, 3).map((tag) => (
                          <span key={tag} className="theme-bg-secondary px-2 py-1 rounded text-xs theme-text-secondary">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          ) : !isLoadingNews ? (
            <div className="text-center py-12">
              <TrendingUp className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold theme-text-primary mb-2">No News Available</h3>
              <p className="theme-text-secondary">There are currently no news articles for this game.</p>
            </div>
          ) : null}
        </div>
      )}

      {/* Updates Tab */}
      {activeTab === 'updates' && (
        <div className="space-y-6">
          {isLoadingUpdates && (
            <div className="text-center py-8">
              <Loader2 className="w-6 h-6 animate-spin text-primary-orange mx-auto mb-2" />
              <p className="theme-text-secondary">Loading updates...</p>
            </div>
          )}
          {gameUpdates && gameUpdates.length > 0 ? (
            gameUpdates.map((update, index) => (
              <motion.div
                key={update.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className={`${getUpdateTypeColor(update.type)} text-white px-3 py-1 rounded-full text-sm font-semibold uppercase`}>
                      {update.type}
                    </span>
                    <span className="theme-bg-secondary px-3 py-1 rounded-full text-sm font-mono theme-text-primary">
                      v{update.version}
                    </span>
                  </div>
                  <span className="theme-text-secondary text-sm">
                    {new Date(update.releaseDate).toLocaleDateString()}
                  </span>
                </div>

                <h3 className="text-xl font-bold theme-text-primary mb-2">
                  {update.title}
                </h3>

                <p className="theme-text-secondary mb-4">
                  {update.description}
                </p>

                <div className="space-y-3">
                  <h4 className="font-semibold theme-text-primary">Changes:</h4>
                  {update.changes.map((change, changeIndex) => (
                    <div key={changeIndex} className="flex items-start gap-3 p-3 theme-bg-secondary rounded-lg">
                      <span className={`px-2 py-1 rounded text-xs font-semibold text-white ${change.category === 'balance' ? 'bg-blue-500' :
                        change.category === 'gameplay' ? 'bg-green-500' :
                          change.category === 'bugfix' ? 'bg-red-500' :
                            change.category === 'feature' ? 'bg-purple-500' :
                              'bg-gray-500'
                        }`}>
                        {change.category}
                      </span>
                      <div className="flex-1">
                        <p className="theme-text-primary text-sm">{change.description}</p>
                        <span className={`text-xs font-medium ${change.impact === 'high' ? 'text-red-500' :
                          change.impact === 'medium' ? 'text-yellow-500' :
                            'text-green-500'
                          }`}>
                          {change.impact.toUpperCase()} IMPACT
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))
          ) : !isLoadingUpdates ? (
            <div className="text-center py-12">
              <Tag className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold theme-text-primary mb-2">No Updates Available</h3>
              <p className="theme-text-secondary">There are currently no updates for this game.</p>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};