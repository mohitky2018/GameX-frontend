import React, { useState, useEffect } from 'react';
import { Users, Plus, Search, Filter, Trophy, TrendingUp } from 'lucide-react';
import { TeamCard } from '../components/teams/TeamCard';
import { CreateTeamModal } from '../components/teams/CreateTeamModal';
import { TeamDetailsModal } from '../components/teams/TeamDetailsModal';
import { InvitePlayerModal } from '../components/teams/InvitePlayerModal';
import { TeamManagementModal } from '../components/teams/TeamManagementModal';
import { teamService } from '../services/teamService';
import { Team, User } from '../types';
import { useAuth } from '../contexts/AuthContext';

export const TeamsPage: React.FC = () => {
  const { user } = useAuth();
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'members' | 'winRate' | 'created'>('winRate');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showManagementModal, setShowManagementModal] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [availablePlayers, setAvailablePlayers] = useState<User[]>([]);
  const [userTeam, setUserTeam] = useState<Team | null>(null);

  useEffect(() => {
    loadTeams();
    loadUserTeam();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      loadTeams();
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]); // eslint-disable-line react-hooks/exhaustive-deps

  const loadTeams = async () => {
    try {
      setLoading(true);
      const response = await teamService.getTeams({ search: searchQuery });
      setTeams(response.teams);
    } catch (error) {
      console.error('Failed to load teams:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadUserTeam = async () => {
    if (user) {
      try {
        const team = await teamService.getUserTeam(user.id);
        setUserTeam(team);
      } catch (error) {
        console.error('Failed to load user team:', error);
      }
    }
  };

  const loadAvailablePlayers = async () => {
    try {
      const players = await teamService.getAvailablePlayers();
      setAvailablePlayers(players);
    } catch (error) {
      console.error('Failed to load available players:', error);
    }
  };

  const handleCreateTeam = async (teamData: { name: string; description: string; logo: string }) => {
    try {
      const newTeam = await teamService.createTeam(teamData);
      setTeams(prev => [newTeam, ...prev]);
      setUserTeam(newTeam);
    } catch (error) {
      console.error('Failed to create team:', error);
    }
  };

  const handleJoinTeam = async (teamId: string) => {
    try {
      await teamService.joinTeam(teamId);
      await loadTeams();
      await loadUserTeam();
    } catch (error) {
      console.error('Failed to join team:', error);
    }
  };

  const handleLeaveTeam = async (teamId: string) => {
    try {
      await teamService.leaveTeam(teamId);
      await loadTeams();
      await loadUserTeam();
      setShowDetailsModal(false);
    } catch (error) {
      console.error('Failed to leave team:', error);
    }
  };

  const handleViewTeam = (teamId: string) => {
    const team = teams.find(t => t.id === teamId);
    if (team) {
      setSelectedTeam(team);
      setShowDetailsModal(true);
    }
  };

  const handleInvitePlayer = async (playerId: string) => {
    if (selectedTeam) {
      try {
        await teamService.invitePlayer(selectedTeam.id, playerId);
        // In a real app, you'd show a success message
        console.log('Invitation sent successfully');
      } catch (error) {
        console.error('Failed to send invitation:', error);
      }
    }
  };

  const handleOpenInviteModal = async (teamId: string) => {
    const team = teams.find(t => t.id === teamId);
    if (team) {
      setSelectedTeam(team);
      await loadAvailablePlayers();
      setShowInviteModal(true);
    }
  };

  const handleOpenManagementModal = (teamId: string) => {
    const team = teams.find(t => t.id === teamId);
    if (team) {
      setSelectedTeam(team);
      setShowManagementModal(true);
    }
  };

  const handleUpdateTeam = async (teamId: string, updates: { description: string; logo: string }) => {
    // In a real app, this would call the API
    console.log('Update team:', teamId, updates);
    await loadTeams();
    await loadUserTeam();
  };

  const handleRemoveMember = async (teamId: string, memberId: string) => {
    // In a real app, this would call the API
    console.log('Remove member:', memberId, 'from team:', teamId);
    await loadTeams();
    await loadUserTeam();
  };

  const handleTransferLeadership = async (teamId: string, newCaptainId: string) => {
    // In a real app, this would call the API
    console.log('Transfer leadership to:', newCaptainId, 'for team:', teamId);
    await loadTeams();
    await loadUserTeam();
  };

  const handleDisbandTeam = async (teamId: string) => {
    // In a real app, this would call the API
    console.log('Disband team:', teamId);
    await loadTeams();
    await loadUserTeam();
  };

  const filteredAndSortedTeams = teams
    .filter(team =>
      team.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      team.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'members':
          return b.members.length - a.members.length;
        case 'winRate':
          return b.stats.winRate - a.stats.winRate;
        case 'created':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        default:
          return 0;
      }
    });

  const teamStats = {
    totalTeams: teams.length,
    averageMembers: teams.reduce((sum, team) => sum + team.members.length, 0) / teams.length || 0,
    topWinRate: Math.max(...teams.map(team => team.stats.winRate), 0),
    totalPrizeWon: teams.reduce((sum, team) => sum + team.stats.totalPrizeWon, 0),
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Teams</h1>
          <p className="text-text-secondary">
            Join a team or create your own to compete in tournaments
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors font-medium flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Create Team</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-background-secondary border border-gray-700 rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <Users className="w-8 h-8 text-primary-orange" />
            <div>
              <div className="text-2xl font-bold text-white">{teamStats.totalTeams}</div>
              <p className="text-sm text-text-secondary">Total Teams</p>
            </div>
          </div>
        </div>
        <div className="bg-background-secondary border border-gray-700 rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <Users className="w-8 h-8 text-green-400" />
            <div>
              <div className="text-2xl font-bold text-white">{teamStats.averageMembers.toFixed(1)}</div>
              <p className="text-sm text-text-secondary">Avg Members</p>
            </div>
          </div>
        </div>
        <div className="bg-background-secondary border border-gray-700 rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <TrendingUp className="w-8 h-8 text-blue-400" />
            <div>
              <div className="text-2xl font-bold text-white">{teamStats.topWinRate.toFixed(1)}%</div>
              <p className="text-sm text-text-secondary">Top Win Rate</p>
            </div>
          </div>
        </div>
        <div className="bg-background-secondary border border-gray-700 rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <Trophy className="w-8 h-8 text-yellow-400" />
            <div>
              <div className="text-2xl font-bold text-white">${teamStats.totalPrizeWon.toLocaleString()}</div>
              <p className="text-sm text-text-secondary">Total Prizes</p>
            </div>
          </div>
        </div>
      </div>

      {/* User's Team Section */}
      {userTeam && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-white">Your Team</h2>
            {userTeam.captain === user?.id && (
              <button
                onClick={() => handleOpenManagementModal(userTeam.id)}
                className="px-4 py-2 bg-background-primary text-white rounded-lg hover:bg-gray-700 transition-colors font-medium flex items-center space-x-2"
              >
                <Users className="w-4 h-4" />
                <span>Manage Team</span>
              </button>
            )}
          </div>
          <div className="max-w-md">
            <TeamCard
              team={userTeam}
              onViewTeam={handleViewTeam}
              currentUserId={user?.id}
            />
          </div>
        </div>
      )}

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search teams..."
            className="input-field pl-10"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-text-secondary" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="input-field"
          >
            <option value="winRate">Win Rate</option>
            <option value="name">Name</option>
            <option value="members">Members</option>
            <option value="created">Newest</option>
          </select>
        </div>
      </div>

      {/* Teams Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : filteredAndSortedTeams.length === 0 ? (
        <div className="text-center py-12">
          <Users className="w-16 h-16 text-text-secondary mx-auto mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">No teams found</h3>
          <p className="text-text-secondary mb-6">
            {searchQuery ? 'Try adjusting your search terms' : 'Be the first to create a team!'}
          </p>
          {!searchQuery && (
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors font-medium"
            >
              Create Your Team
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAndSortedTeams.map((team) => (
            <TeamCard
              key={team.id}
              team={team}
              onJoinTeam={handleJoinTeam}
              onViewTeam={handleViewTeam}
              currentUserId={user?.id}
            />
          ))}
        </div>
      )}

      {/* Modals */}
      <CreateTeamModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreateTeam={handleCreateTeam}
      />

      <TeamDetailsModal
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        team={selectedTeam}
        currentUserId={user?.id}
        onJoinTeam={handleJoinTeam}
        onLeaveTeam={handleLeaveTeam}
        onInvitePlayer={handleOpenInviteModal}
      />

      <InvitePlayerModal
        isOpen={showInviteModal}
        onClose={() => setShowInviteModal(false)}
        onInvitePlayer={handleInvitePlayer}
        availablePlayers={availablePlayers}
        teamId={selectedTeam?.id || ''}
      />

      <TeamManagementModal
        isOpen={showManagementModal}
        onClose={() => setShowManagementModal(false)}
        team={selectedTeam}
        currentUserId={user?.id}
        onUpdateTeam={handleUpdateTeam}
        onRemoveMember={handleRemoveMember}
        onTransferLeadership={handleTransferLeadership}
        onDisbandTeam={handleDisbandTeam}
      />
    </div>
  );
};