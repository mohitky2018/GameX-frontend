import React from 'react';
import { Team } from '../../types';
import { Users, Trophy, TrendingUp, Calendar } from 'lucide-react';

interface TeamCardProps {
  team: Team;
  onJoinTeam?: (teamId: string) => void;
  onViewTeam?: (teamId: string) => void;
  currentUserId?: string;
}

export const TeamCard: React.FC<TeamCardProps> = ({ 
  team, 
  onJoinTeam, 
  onViewTeam,
  currentUserId 
}) => {
  const isUserInTeam = team.members.some(member => member.id === currentUserId);
  const isTeamFull = team.members.length >= 5; // Assuming max 5 members per team

  return (
    <div className="bg-background-secondary border border-gray-700 rounded-lg p-6 hover:border-primary-orange transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <img
            src={team.logo}
            alt={team.name}
            className="w-16 h-16 rounded-lg object-cover"
          />
          <div>
            <h3 className="text-xl font-bold text-white">{team.name}</h3>
            <p className="text-text-secondary text-sm">{team.description}</p>
            <div className="flex items-center space-x-2 mt-1">
              <Calendar className="w-4 h-4 text-text-secondary" />
              <span className="text-xs text-text-secondary">
                Created {team.createdAt.toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="flex items-center space-x-1 text-primary-orange">
            <Users className="w-4 h-4" />
            <span className="text-sm font-medium">{team.members.length}/5</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 text-green-400">
            <Trophy className="w-4 h-4" />
            <span className="text-lg font-bold">{team.stats.wins}</span>
          </div>
          <p className="text-xs text-text-secondary">Wins</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 text-primary-orange">
            <TrendingUp className="w-4 h-4" />
            <span className="text-lg font-bold">{team.stats.winRate.toFixed(1)}%</span>
          </div>
          <p className="text-xs text-text-secondary">Win Rate</p>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-yellow-400">
            ${team.stats.totalPrizeWon.toLocaleString()}
          </div>
          <p className="text-xs text-text-secondary">Prize Won</p>
        </div>
      </div>

      <div className="flex items-center space-x-2 mb-4">
        <span className="text-sm text-text-secondary">Members:</span>
        <div className="flex -space-x-2">
          {team.members.slice(0, 4).map((member) => (
            <img
              key={member.id}
              src={member.avatar}
              alt={member.username}
              className="w-8 h-8 rounded-full border-2 border-surface-dark"
              title={member.username}
            />
          ))}
          {team.members.length > 4 && (
            <div className="w-8 h-8 rounded-full bg-background-primary border-2 border-background-secondary flex items-center justify-center">
              <span className="text-xs text-white">+{team.members.length - 4}</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex space-x-2">
        <button
          onClick={() => onViewTeam?.(team.id)}
          className="flex-1 px-4 py-2 bg-background-primary text-white rounded-lg hover:bg-gray-700 transition-colors text-sm font-medium"
        >
          View Details
        </button>
        {!isUserInTeam && (
          <button
            onClick={() => onJoinTeam?.(team.id)}
            disabled={isTeamFull}
            className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              isTeamFull
                ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                : 'bg-primary-orange text-white hover:bg-primary-orange-dark'
            }`}
          >
            {isTeamFull ? 'Team Full' : 'Join Team'}
          </button>
        )}
      </div>
    </div>
  );
};