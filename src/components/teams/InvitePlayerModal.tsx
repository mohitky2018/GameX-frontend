import React, { useState } from 'react';
import { X, Search, UserPlus, Send } from 'lucide-react';
import { User } from '../../types';

interface InvitePlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInvitePlayer: (playerId: string) => void;
  availablePlayers: User[];
  teamId: string;
}

export const InvitePlayerModal: React.FC<InvitePlayerModalProps> = ({
  isOpen,
  onClose,
  onInvitePlayer,
  availablePlayers,
  teamId,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlayers, setSelectedPlayers] = useState<string[]>([]);

  const filteredPlayers = availablePlayers.filter(player =>
    player.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePlayerSelect = (playerId: string) => {
    setSelectedPlayers(prev => 
      prev.includes(playerId) 
        ? prev.filter(id => id !== playerId)
        : [...prev, playerId]
    );
  };

  const handleSendInvites = () => {
    selectedPlayers.forEach(playerId => {
      onInvitePlayer(playerId);
    });
    setSelectedPlayers([]);
    setSearchQuery('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-background-secondary border border-gray-700 rounded-xl w-full max-w-md max-h-[80vh] overflow-hidden shadow-xl">
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <div className="flex items-center space-x-2">
            <UserPlus className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-bold text-white">Invite Players</h2>
          </div>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search players..."
              className="input-field pl-10"
            />
          </div>

          {/* Selected Players Count */}
          {selectedPlayers.length > 0 && (
            <div className="mb-4 p-3 bg-primary-orange bg-opacity-10 border border-primary-orange rounded-lg">
              <p className="text-sm text-primary-orange">
                {selectedPlayers.length} player{selectedPlayers.length > 1 ? 's' : ''} selected
              </p>
            </div>
          )}

          {/* Players List */}
          <div className="max-h-64 overflow-y-auto space-y-2 mb-4">
            {filteredPlayers.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-text-secondary">
                  {searchQuery ? 'No players found' : 'No available players'}
                </p>
              </div>
            ) : (
              filteredPlayers.map((player) => (
                <div
                  key={player.id}
                  className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedPlayers.includes(player.id)
                      ? 'bg-primary-orange bg-opacity-20 border border-primary-orange'
                      : 'bg-background-primary hover:bg-gray-700'
                  }`}
                  onClick={() => handlePlayerSelect(player.id)}
                >
                  <div className="flex items-center space-x-3">
                    <img
                      src={player.avatar}
                      alt={player.username}
                      className="w-10 h-10 rounded-full"
                    />
                    <div>
                      <h4 className="font-medium text-white">{player.username}</h4>
                      <p className="text-sm text-text-secondary">
                        Level {player.level} • {player.stats.rank}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-white">
                      {player.stats.rankPoints} RP
                    </div>
                    <div className="text-xs text-text-secondary">
                      {player.stats.winRate.toFixed(1)}% WR
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-background-primary text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleSendInvites}
              disabled={selectedPlayers.length === 0}
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 ${
                selectedPlayers.length === 0
                  ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  : 'bg-primary-orange text-white hover:bg-primary-orange-dark'
              }`}
            >
              <Send className="w-4 h-4" />
              <span>Send Invites ({selectedPlayers.length})</span>
            </button>
          </div>
        </div>

        {/* Instructions */}
        <div className="px-6 pb-6">
          <div className="bg-background-primary rounded-lg p-3">
            <p className="text-xs text-text-secondary">
              💡 Tip: Selected players will receive team invitations. They can accept or decline the invitation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};