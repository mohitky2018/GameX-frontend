import React from 'react';
import { X, Users, Trophy, TrendingUp, Calendar, Crown, UserPlus, UserMinus } from 'lucide-react';
import { Team } from '../../types';

interface TeamDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  team: Team | null;
  currentUserId?: string;
  onJoinTeam?: (teamId: string) => void;
  onLeaveTeam?: (teamId: string) => void;
  onInvitePlayer?: (teamId: string) => void;
}

export const TeamDetailsModal: React.FC<TeamDetailsModalProps> = ({
  isOpen,
  onClose,
  team,
  currentUserId,
  onJoinTeam,
  onLeaveTeam,
  onInvitePlayer,
}) => {
  if (!isOpen || !team) return null;

  const isUserInTeam = team.members.some(member => member.id === currentUserId);
  const isUserCaptain = team.captain === currentUserId;
  const isTeamFull = team.members.length >= 5;
  // const captain = team.members.find(member => member.id === team.captain);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-background-secondary border border-gray-700 rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl">
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <div className="flex items-center space-x-4">
            <img
              src={team.logo}
              alt={team.name}
              className="w-16 h-16 rounded-lg object-cover"
            />
            <div>
              <h2 className="text-2xl font-bold text-white">{team.name}</h2>
              <p className="text-text-secondary">{team.description}</p>
              <div className="flex items-center space-x-2 mt-1">
                <Calendar className="w-4 h-4 text-text-secondary" />
                <span className="text-sm text-text-secondary">
                  Created {team.createdAt.toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {/* Team Stats */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="bg-background-primary rounded-lg p-4 text-center">
              <div className="flex items-center justify-center space-x-1 text-green-400 mb-1">
                <Trophy className="w-5 h-5" />
                <span className="text-xl font-bold">{team.stats.wins}</span>
              </div>
              <p className="text-sm text-text-secondary">Wins</p>
            </div>
            <div className="bg-background-primary rounded-lg p-4 text-center">
              <div className="text-xl font-bold text-red-400 mb-1">{team.stats.losses}</div>
              <p className="text-sm text-text-secondary">Losses</p>
            </div>
            <div className="bg-background-primary rounded-lg p-4 text-center">
              <div className="flex items-center justify-center space-x-1 text-primary-orange mb-1">
                <TrendingUp className="w-5 h-5" />
                <span className="text-xl font-bold">{team.stats.winRate.toFixed(1)}%</span>
              </div>
              <p className="text-sm text-text-secondary">Win Rate</p>
            </div>
            <div className="bg-background-primary rounded-lg p-4 text-center">
              <div className="text-xl font-bold text-yellow-400 mb-1">
                ${team.stats.totalPrizeWon.toLocaleString()}
              </div>
              <p className="text-sm text-text-secondary">Prize Won</p>
            </div>
          </div>

          {/* Team Members */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span>Team Members ({team.members.length}/5)</span>
              </h3>
              {isUserCaptain && !isTeamFull && (
                <button
                  onClick={() => onInvitePlayer?.(team.id)}
                  className="px-3 py-1 bg-primary-orange text-white rounded-lg hover:bg-primary-orange-dark transition-colors text-sm font-medium flex items-center space-x-1"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Invite Player</span>
                </button>
              )}
            </div>
            <div className="space-y-3">
              {team.members.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center justify-between bg-background-primary rounded-lg p-4"
                >
                  <div className="flex items-center space-x-3">
                    <img
                      src={member.avatar}
                      alt={member.username}
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="font-medium text-white">{member.username}</h4>
                        {member.id === team.captain && (
                          <div title="Team Captain">
                            <Crown className="w-4 h-4 text-yellow-400" />
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-text-secondary">
                        Level {member.level} • {member.stats?.rank || 'Unranked'}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-white">
                      {member.stats?.rankPoints || 0} RP
                    </div>
                    <div className="text-xs text-text-secondary">
                      {member.stats?.winRate?.toFixed(1) || 0}% WR
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Achievements */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-white mb-4">Recent Achievements</h3>
            <div className="bg-background-primary rounded-lg p-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-2xl font-bold text-primary">{team.stats.tournamentWins}</div>
                  <p className="text-sm text-text-secondary">Tournament Wins</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-400">{team.stats.totalMatches}</div>
                  <p className="text-sm text-text-secondary">Total Matches</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            {!isUserInTeam && !isTeamFull && (
              <button
                onClick={() => onJoinTeam?.(team.id)}
                className="flex-1 px-4 py-2 bg-primary-orange text-white rounded-lg hover:bg-primary-orange-dark transition-colors font-medium flex items-center justify-center space-x-2"
              >
                <UserPlus className="w-4 h-4" />
                <span>Join Team</span>
              </button>
            )}
            {isUserInTeam && !isUserCaptain && (
              <button
                onClick={() => onLeaveTeam?.(team.id)}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium flex items-center justify-center space-x-2"
              >
                <UserMinus className="w-4 h-4" />
                <span>Leave Team</span>
              </button>
            )}
            {isTeamFull && !isUserInTeam && (
              <div className="flex-1 px-4 py-2 bg-gray-600 text-gray-400 rounded-lg text-center font-medium">
                Team Full
              </div>
            )}
            <button
              onClick={onClose}
              className="px-6 py-2 bg-background-primary text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};