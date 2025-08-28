import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Trophy, Users, TrendingUp, Clock, Tag } from 'lucide-react';

export const GameViewPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  // TODO: Use id to fetch game-specific data from API
  console.log('Game ID:', id); // Temporary to avoid unused variable warning
  const [activeTab, setActiveTab] = useState<'events' | 'news' | 'updates'>('events');
  const [eventFilter, setEventFilter] = useState<'all' | 'upcoming' | 'ongoing' | 'past'>('all');

  // Mock game data - in real app, this would come from API
  const gameData = {
    id: '1',
    name: 'BGMI (Battlegrounds Mobile India)',
    description: 'India\'s most popular battle royale mobile game with intense 100-player matches.',
    thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg',
    genre: 'Battle Royale',
    publisher: 'Krafton',
    playerCount: 2500000,
    activePlayers: 450000,
    platform: 'Mobile',
    stats: {
      totalEvents: 156,
      activeEvents: 8,
      totalPrizePool: 15000000,
      monthlyGrowth: 12.5,
    }
  };

  // Mock events data
  const eventsData = {
    upcoming: [
      {
        id: '1',
        title: 'BGMI Winter Championship 2024',
        description: 'The biggest BGMI tournament of the year with top teams competing.',
        startDate: new Date('2024-02-15T18:00:00'),
        endDate: new Date('2024-02-18T22:00:00'),
        prizePool: 500000,
        maxParticipants: 64,
        currentParticipants: 48,
        status: 'upcoming' as const,
        organizer: 'BGMI Esports',
        thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg',
      },
      {
        id: '2',
        title: 'Mobile Masters Series',
        description: 'Weekly tournament series for mobile gaming enthusiasts.',
        startDate: new Date('2024-02-10T20:00:00'),
        endDate: new Date('2024-02-10T23:00:00'),
        prizePool: 50000,
        maxParticipants: 32,
        currentParticipants: 28,
        status: 'upcoming' as const,
        organizer: 'Mobile Gaming League',
        thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg',
      },
    ],
    ongoing: [
      {
        id: '3',
        title: 'BGMI Pro League Season 3',
        description: 'Professional league with the best BGMI teams in India.',
        startDate: new Date('2024-01-20T18:00:00'),
        endDate: new Date('2024-02-05T22:00:00'),
        prizePool: 1000000,
        maxParticipants: 16,
        currentParticipants: 16,
        status: 'live' as const,
        organizer: 'BGMI Pro League',
        thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg',
      },
    ],
    past: [
      {
        id: '4',
        title: 'BGMI Championship 2023',
        description: 'Last year\'s biggest tournament with record-breaking viewership.',
        startDate: new Date('2023-12-15T18:00:00'),
        endDate: new Date('2023-12-18T22:00:00'),
        prizePool: 750000,
        maxParticipants: 64,
        currentParticipants: 64,
        status: 'completed' as const,
        organizer: 'BGMI Esports',
        thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg',
      },
    ],
  };

  // Mock news data
  const newsData = [
    {
      id: '1',
      title: 'BGMI Season 3.0 Update: New Map and Weapons',
      summary: 'BGMI introduces a new map called Sanhok 2.0 with enhanced graphics and new weapon additions.',
      thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg',
      author: 'BGMI Team',
      publishedAt: new Date('2024-01-20T10:00:00'),
      category: 'update' as const,
      tags: ['season3', 'newmap', 'weapons'],
      readTime: 5,
    },
    {
      id: '2',
      title: 'BGMI Pro League 2024 Registration Opens',
      summary: 'Registration for the biggest BGMI tournament of 2024 is now open with a prize pool of ₹2 crores.',
      thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg',
      author: 'Tournament Team',
      publishedAt: new Date('2024-01-18T14:30:00'),
      category: 'tournament' as const,
      tags: ['proleague', 'tournament', 'registration'],
      readTime: 3,
    },
    {
      id: '3',
      title: 'Community Spotlight: Top BGMI Streamers',
      summary: 'Meet the content creators who are shaping the BGMI community.',
      thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg',
      author: 'Community Team',
      publishedAt: new Date('2024-01-15T12:00:00'),
      category: 'community' as const,
      tags: ['streamers', 'community', 'spotlight'],
      readTime: 4,
    },
  ];

  // Mock updates data
  const updatesData = [
    {
      id: '1',
      version: '3.0.1',
      title: 'Season 3 Balance Update',
      description: 'Major balance changes to weapons and gameplay mechanics for Season 3.',
      releaseDate: new Date('2024-01-15T12:00:00'),
      type: 'major' as const,
      changes: [
        { category: 'balance' as const, description: 'M416 damage reduced by 5% at long range', impact: 'medium' as const },
        { category: 'gameplay' as const, description: 'New vehicle spawn locations added to Sanhok', impact: 'low' as const },
        { category: 'bugfix' as const, description: 'Fixed issue where players could get stuck in buildings', impact: 'high' as const },
      ],
    },
    {
      id: '2',
      version: '3.0.0',
      title: 'Season 3 Launch Update',
      description: 'Welcome to Season 3 with new maps, weapons, and game modes.',
      releaseDate: new Date('2024-01-01T00:00:00'),
      type: 'major' as const,
      changes: [
        { category: 'feature' as const, description: 'New map: Sanhok 2.0 added', impact: 'high' as const },
        { category: 'feature' as const, description: 'Added new weapon: Vector SMG', impact: 'medium' as const },
        { category: 'ui' as const, description: 'Redesigned main menu interface', impact: 'low' as const },
      ],
    },
  ];

  const getAllEvents = () => {
    const allEvents = [...eventsData.upcoming, ...eventsData.ongoing, ...eventsData.past];
    if (eventFilter === 'all') return allEvents;
    if (eventFilter === 'upcoming') return eventsData.upcoming;
    if (eventFilter === 'ongoing') return eventsData.ongoing;
    if (eventFilter === 'past') return eventsData.past;
    return allEvents;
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
            src={gameData.thumbnail}
            alt={gameData.name}
            className="w-full h-64 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                {gameData.platform}
              </span>
              <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                ACTIVE
              </span>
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
              {gameData.playerCount.toLocaleString()}
            </div>
            <div className="theme-text-secondary text-sm">Total Players</div>
          </div>
          <div className="card text-center">
            <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <div className="text-2xl font-bold theme-text-primary">
              {gameData.activePlayers.toLocaleString()}
            </div>
            <div className="theme-text-secondary text-sm">Active Players</div>
          </div>
          <div className="card text-center">
            <Trophy className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
            <div className="text-2xl font-bold theme-text-primary">
              {gameData.stats.totalEvents}
            </div>
            <div className="theme-text-secondary text-sm">Total Events</div>
          </div>
          <div className="card text-center">
            <Calendar className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold theme-text-primary">
              {gameData.stats.activeEvents}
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
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-md font-medium transition-colors ${
              activeTab === key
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
                className={`px-4 py-2 rounded-full font-medium transition-colors ${
                  eventFilter === key
                    ? 'bg-primary-orange text-white'
                    : 'theme-bg-secondary theme-text-secondary hover:theme-text-primary'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Events Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {getAllEvents().map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-lg mb-4">
                  <img
                    src={event.thumbnail}
                    alt={event.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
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
                      {event.startDate.toLocaleDateString()}
                    </div>
                    <div className="text-primary-orange font-semibold">
                      ₹{event.prizePool.toLocaleString()}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm pt-2 border-t theme-border">
                    <span className="theme-text-secondary">
                      {event.currentParticipants}/{event.maxParticipants} participants
                    </span>
                    <span className="theme-text-secondary">
                      by {event.organizer}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* News Tab */}
      {activeTab === 'news' && (
        <div className="space-y-6">
          {newsData.map((news, index) => (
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
                      <span>{news.publishedAt.toLocaleDateString()}</span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {news.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="theme-bg-secondary px-2 py-1 rounded text-xs theme-text-secondary">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Updates Tab */}
      {activeTab === 'updates' && (
        <div className="space-y-6">
          {updatesData.map((update, index) => (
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
                  {update.releaseDate.toLocaleDateString()}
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
                    <span className={`px-2 py-1 rounded text-xs font-semibold text-white ${
                      change.category === 'balance' ? 'bg-blue-500' :
                      change.category === 'gameplay' ? 'bg-green-500' :
                      change.category === 'bugfix' ? 'bg-red-500' :
                      change.category === 'feature' ? 'bg-purple-500' :
                      'bg-gray-500'
                    }`}>
                      {change.category}
                    </span>
                    <div className="flex-1">
                      <p className="theme-text-primary text-sm">{change.description}</p>
                      <span className={`text-xs font-medium ${
                        change.impact === 'high' ? 'text-red-500' :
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
          ))}
        </div>
      )}
    </div>
  );
};