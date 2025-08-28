import React, { useState, useEffect } from 'react';
import { LeaderboardEntry, LeaderboardFilters, Game, EventLeaderboard } from '../types';
import { getLeaderboards, getGames, getOngoingEventsWithLeaderboards } from '../services/mockServices';

export const LeaderboardsPage: React.FC = () => {
  const [leaderboards, setLeaderboards] = useState<LeaderboardEntry[]>([]);
  const [games, setGames] = useState<Game[]>([]);
  const [ongoingEvents, setOngoingEvents] = useState<EventLeaderboard[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'global' | 'events'>('global');
  const [filters, setFilters] = useState<LeaderboardFilters>({
    type: 'users',
    period: 'all-time',
    limit: 50
  });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [leaderboardData, gamesData, ongoingEventsData] = await Promise.all([
          getLeaderboards(filters),
          getGames(),
          getOngoingEventsWithLeaderboards()
        ]);
        setLeaderboards(leaderboardData);
        setGames(gamesData);
        setOngoingEvents(ongoingEventsData);
      } catch (error) {
        console.error('Error fetching leaderboards:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [filters]);

  const handleFilterChange = (key: keyof LeaderboardFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const getRankChangeIcon = (change: string) => {
    if (change === 'NEW') return '🆕';
    if (change === '0') return '➖';
    if (change.startsWith('+')) return '📈';
    return '📉';
  };

  const getRankChangeColor = (change: string) => {
    if (change === 'NEW') return 'text-blue-400';
    if (change === '0') return 'text-gray-400';
    if (change.startsWith('+')) return 'text-green-400';
    return 'text-red-400';
  };

  const formatTimeRemaining = (endDate: Date) => {
    const now = new Date();
    const diff = endDate.getTime() - now.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 24) {
      const days = Math.floor(hours / 24);
      return `${days}d ${hours % 24}h`;
    }
    return `${hours}h ${minutes}m`;
  };

  const EventLeaderboardCard: React.FC<{ eventLeaderboard: EventLeaderboard }> = ({ eventLeaderboard }) => {
    const { event, leaderboard } = eventLeaderboard;
    const topPlayers = leaderboard.slice(0, 5);

    return (
      <div className="bg-background-secondary border border-gray-700 rounded-lg overflow-hidden">
        {/* Event Header */}
        <div className="relative">
          <img
            src={event.thumbnail}
            alt={event.title}
            className="w-full h-32 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-white">{event.title}</h3>
                <p className="text-sm text-gray-300">{event.game}</p>
              </div>
              <div className="text-right">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                  <span className="text-sm text-red-400 font-medium">LIVE</span>
                </div>
                <p className="text-xs text-gray-400">
                  Ends in {formatTimeRemaining(event.endDate)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Event Stats */}
        <div className="px-4 py-3 border-b border-gray-700">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-lg font-bold text-primary-orange">${event.prizePool.toLocaleString()}</p>
              <p className="text-xs text-text-secondary">Prize Pool</p>
            </div>
            <div>
              <p className="text-lg font-bold text-white">{event.currentParticipants}</p>
              <p className="text-xs text-text-secondary">Players</p>
            </div>
            <div>
              <p className="text-lg font-bold text-white">{topPlayers.length}</p>
              <p className="text-xs text-text-secondary">Top Ranked</p>
            </div>
          </div>
        </div>

        {/* Top Players */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-medium text-white">Live Rankings</h4>
            <span className="text-xs text-text-secondary">
              Updated {eventLeaderboard.lastUpdated.toLocaleTimeString()}
            </span>
          </div>
          
          <div className="space-y-2">
            {topPlayers.map((entry) => (
              <div key={entry.rank} className="flex items-center justify-between py-2 px-3 bg-background-primary rounded-lg">
                <div className="flex items-center space-x-3">
                  <span className={`text-sm font-bold ${
                    entry.rank === 1 ? 'text-yellow-400' :
                    entry.rank === 2 ? 'text-gray-300' :
                    entry.rank === 3 ? 'text-orange-400' :
                    'text-white'
                  }`}>
                    #{entry.rank}
                  </span>
                  <img
                    src={entry.user?.avatar}
                    alt={entry.user?.username}
                    className="w-6 h-6 rounded-full"
                  />
                  <span className="text-sm text-white font-medium">
                    {entry.user?.username}
                  </span>
                  <span className={`text-xs ${getRankChangeColor(entry.change)}`}>
                    {getRankChangeIcon(entry.change)}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-white">
                    {entry.stats.rankPoints.toLocaleString()}
                  </p>
                  <p className="text-xs text-text-secondary">points</p>
                </div>
              </div>
            ))}
          </div>

          {/* View Full Leaderboard Button */}
          <button className="w-full mt-3 py-2 px-4 bg-primary-orange hover:bg-primary-orange-dark text-white text-sm font-medium rounded-lg transition-colors">
            View Full Leaderboard
          </button>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-700 rounded w-64 mb-8"></div>
          <div className="space-y-4">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="h-16 bg-gray-700 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-4">Leaderboards</h1>
        <p className="text-text-secondary">
          Compete with the best players and teams across all games
        </p>
      </div>

      {/* Tabs */}
      <div className="mb-8">
        <div className="border-b border-gray-700">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('global')}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'global'
                  ? 'border-primary-orange text-primary-orange'
                  : 'border-transparent text-text-secondary hover:text-white hover:border-gray-600'
              }`}
            >
              Global Rankings
            </button>
            <button
              onClick={() => setActiveTab('events')}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'events'
                  ? 'border-primary-orange text-primary-orange'
                  : 'border-transparent text-text-secondary hover:text-white hover:border-gray-600'
              }`}
            >
              Live Events ({ongoingEvents.length})
            </button>
          </nav>
        </div>
      </div>

      {/* Global Rankings Tab */}
      {activeTab === 'global' && (
        <>
          {/* Filters */}
          <div className="bg-background-secondary border border-gray-700 rounded-lg p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Type Filter */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Leaderboard Type
                </label>
                <select
                  value={filters.type}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                  className="input-field"
                >
                  <option value="users">Players</option>
                  <option value="teams">Teams</option>
                </select>
              </div>

              {/* Game Filter */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Game
                </label>
                <select
                  value={filters.game || ''}
                  onChange={(e) => handleFilterChange('game', e.target.value || undefined)}
                  className="input-field"
                >
                  <option value="">All Games</option>
                  {games.map(game => (
                    <option key={game.id} value={game.name}>{game.name}</option>
                  ))}
                </select>
              </div>

              {/* Period Filter */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Time Period
                </label>
                <select
                  value={filters.period}
                  onChange={(e) => handleFilterChange('period', e.target.value)}
                  className="input-field"
                >
                  <option value="weekly">This Week</option>
                  <option value="monthly">This Month</option>
                  <option value="all-time">All Time</option>
                </select>
              </div>

              {/* Limit Filter */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Show Top
                </label>
                <select
                  value={filters.limit}
                  onChange={(e) => handleFilterChange('limit', parseInt(e.target.value))}
                  className="input-field"
                >
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                  <option value={100}>100</option>
                </select>
              </div>
            </div>
          </div>

          {/* Global Leaderboard */}
          <div className="bg-background-secondary border border-gray-700 rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-700">
              <h2 className="text-xl font-semibold text-white">
                {filters.type === 'users' ? 'Player' : 'Team'} Rankings
                {filters.game && ` - ${filters.game}`}
              </h2>
              <p className="text-text-secondary text-sm mt-1">
                {filters.period === 'weekly' ? 'This Week' : 
                 filters.period === 'monthly' ? 'This Month' : 'All Time'}
              </p>
            </div>

            <div className="divide-y divide-gray-700">
              {leaderboards.map((entry, index) => (
                <div key={entry.rank} className="px-6 py-4 hover:bg-background-primary transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      {/* Rank */}
                      <div className="flex items-center space-x-2">
                        <span className={`text-2xl font-bold ${
                          entry.rank === 1 ? 'text-yellow-400' :
                          entry.rank === 2 ? 'text-gray-300' :
                          entry.rank === 3 ? 'text-orange-400' :
                          'text-white'
                        }`}>
                          #{entry.rank}
                        </span>
                        <span className={`text-sm ${getRankChangeColor(entry.change)}`}>
                          {getRankChangeIcon(entry.change)} {entry.change}
                        </span>
                      </div>

                      {/* Avatar/Logo and Name */}
                      <div className="flex items-center space-x-3">
                        <img
                          src={filters.type === 'users' ? entry.user?.avatar : entry.team?.logo}
                          alt={filters.type === 'users' ? entry.user?.username : entry.team?.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div>
                          <h3 className="text-white font-semibold">
                            {filters.type === 'users' ? entry.user?.username : entry.team?.name}
                          </h3>
                          {filters.type === 'users' && entry.user && (
                            <p className="text-text-secondary text-sm">
                              Level {entry.user.level} • {entry.user.stats.rank}
                            </p>
                          )}
                          {filters.type === 'teams' && entry.team && (
                            <p className="text-text-secondary text-sm">
                              {entry.team.members.length} members
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center space-x-8 text-right">
                      <div>
                        <p className="text-white font-semibold">{entry.stats.rankPoints.toLocaleString()}</p>
                        <p className="text-text-secondary text-sm">Rank Points</p>
                      </div>
                      <div>
                        <p className="text-white font-semibold">{entry.stats.wins}</p>
                        <p className="text-text-secondary text-sm">Wins</p>
                      </div>
                      <div>
                        <p className="text-white font-semibold">{entry.stats.winRate.toFixed(1)}%</p>
                        <p className="text-text-secondary text-sm">Win Rate</p>
                      </div>
                      {filters.type === 'teams' && entry.stats.totalPrizeWon && (
                        <div>
                          <p className="text-white font-semibold">
                            ${entry.stats.totalPrizeWon.toLocaleString()}
                          </p>
                          <p className="text-text-secondary text-sm">Prize Won</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {leaderboards.length === 0 && (
              <div className="px-6 py-12 text-center">
                <p className="text-text-secondary">No leaderboard data available for the selected filters.</p>
              </div>
            )}
          </div>
        </>
      )}

      {/* Live Events Tab */}
      {activeTab === 'events' && (
        <div>
          {ongoingEvents.length > 0 ? (
            <>
              <div className="mb-6">
                <h2 className="text-2xl font-semibold text-white mb-2">Live Tournament Leaderboards</h2>
                <p className="text-text-secondary">
                  Real-time rankings from ongoing tournaments and competitions
                </p>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {ongoingEvents.map((eventLeaderboard) => (
                  <EventLeaderboardCard 
                    key={eventLeaderboard.event.id} 
                    eventLeaderboard={eventLeaderboard} 
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="bg-background-secondary border border-gray-700 rounded-lg p-12 text-center">
              <div className="mb-4">
                <svg className="mx-auto h-12 w-12 text-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-white mb-2">No Live Events</h3>
              <p className="text-text-secondary">
                There are currently no ongoing tournaments with live leaderboards.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Stats Summary */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-background-secondary border border-gray-700 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-2">Total Players</h3>
          <p className="text-3xl font-bold text-primary-orange">2.5M+</p>
          <p className="text-text-secondary text-sm mt-1">Active competitive players</p>
        </div>
        <div className="bg-background-secondary border border-gray-700 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-2">Total Teams</h3>
          <p className="text-3xl font-bold text-primary-orange">15K+</p>
          <p className="text-text-secondary text-sm mt-1">Registered esports teams</p>
        </div>
        <div className="bg-background-secondary border border-gray-700 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-2">Prize Pool</h3>
          <p className="text-3xl font-bold text-primary-orange">$50M+</p>
          <p className="text-text-secondary text-sm mt-1">Total distributed this year</p>
        </div>
      </div>
    </div>
  );
};