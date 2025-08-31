import React, { useState } from 'react';
import { X, Settings, UserMinus, Crown, Trash2, Save } from 'lucide-react';
import { Team } from '../../types';

interface TeamManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  team: Team | null;
  currentUserId?: string;
  onUpdateTeam?: (teamId: string, updates: { description: string; logo: string }) => void;
  onRemoveMember?: (teamId: string, memberId: string) => void;
  onTransferLeadership?: (teamId: string, newCaptainId: string) => void;
  onDisbandTeam?: (teamId: string) => void;
}

export const TeamManagementModal: React.FC<TeamManagementModalProps> = ({
  isOpen,
  onClose,
  team,
  currentUserId,
  onUpdateTeam,
  onRemoveMember,
  onTransferLeadership,
  onDisbandTeam,
}) => {
  const [activeTab, setActiveTab] = useState<'details' | 'members' | 'danger'>('details');
  const [formData, setFormData] = useState({
    description: team?.description || '',
    logo: team?.logo || '',
  });
  const [showConfirmDisband, setShowConfirmDisband] = useState(false);
  const [selectedNewCaptain, setSelectedNewCaptain] = useState('');

  if (!isOpen || !team || team.captain !== currentUserId) return null;

  const handleUpdateTeam = () => {
    if (onUpdateTeam) {
      onUpdateTeam(team.id, formData);
      onClose();
    }
  };

  const handleRemoveMember = (memberId: string) => {
    if (onRemoveMember && memberId !== team.captain) {
      onRemoveMember(team.id, memberId);
    }
  };

  const handleTransferLeadership = () => {
    if (onTransferLeadership && selectedNewCaptain) {
      onTransferLeadership(team.id, selectedNewCaptain);
      onClose();
    }
  };

  const handleDisbandTeam = () => {
    if (onDisbandTeam) {
      onDisbandTeam(team.id);
      onClose();
    }
  };

  const eligibleMembers = team.members.filter(member => member.id !== team.captain);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-background-secondary border border-gray-700 rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl">
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <div className="flex items-center space-x-2">
            <Settings className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-bold text-white">Manage Team</h2>
          </div>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-700">
          <button
            onClick={() => setActiveTab('details')}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'details'
                ? 'text-primary-orange border-b-2 border-primary-orange'
                : 'text-text-secondary hover:text-white'
            }`}
          >
            Team Details
          </button>
          <button
            onClick={() => setActiveTab('members')}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'members'
                ? 'text-primary-orange border-b-2 border-primary-orange'
                : 'text-text-secondary hover:text-white'
            }`}
          >
            Members
          </button>
          <button
            onClick={() => setActiveTab('danger')}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'danger'
                ? 'text-red-400 border-b-2 border-red-400'
                : 'text-text-secondary hover:text-red-400'
            }`}
          >
            Danger Zone
          </button>
        </div>

        <div className="p-6">
          {/* Team Details Tab */}
          {activeTab === 'details' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Team Logo
                </label>
                <div className="flex items-center space-x-4">
                  <img
                    src={formData.logo}
                    alt="Team logo"
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <input
                      type="url"
                      value={formData.logo}
                      onChange={(e) => setFormData(prev => ({ ...prev, logo: e.target.value }))}
                      placeholder="Enter logo URL"
                      className="input-field"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Team Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Update team description"
                  rows={4}
                  className="input-field resize-none"
                />
                <p className="text-xs text-text-secondary mt-1">
                  {formData.description.length}/200 characters
                </p>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={handleUpdateTeam}
                  className="px-6 py-2 bg-primary-orange text-white rounded-lg hover:bg-primary-orange-dark transition-colors font-medium flex items-center space-x-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Changes</span>
                </button>
              </div>
            </div>
          )}

          {/* Members Tab */}
          {activeTab === 'members' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white mb-4">Team Members</h3>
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
                          className="w-10 h-10 rounded-full"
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
                      {member.id !== team.captain && (
                        <button
                          onClick={() => handleRemoveMember(member.id)}
                          className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium flex items-center space-x-1"
                        >
                          <UserMinus className="w-4 h-4" />
                          <span>Remove</span>
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {eligibleMembers.length > 0 && (
                <div>
                  <h3 className="text-lg font-bold text-white mb-4">Transfer Leadership</h3>
                  <div className="bg-background-primary rounded-lg p-4">
                    <p className="text-sm text-text-secondary mb-3">
                      Select a member to transfer team leadership to:
                    </p>
                    <select
                      value={selectedNewCaptain}
                      onChange={(e) => setSelectedNewCaptain(e.target.value)}
                      className="input-field mb-3"
                    >
                      <option value="">Select new captain...</option>
                      {eligibleMembers.map((member) => (
                        <option key={member.id} value={member.id}>
                          {member.username} (Level {member.level})
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={handleTransferLeadership}
                      disabled={!selectedNewCaptain}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2 ${
                        selectedNewCaptain
                          ? 'bg-yellow-600 text-white hover:bg-yellow-700'
                          : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <Crown className="w-4 h-4" />
                      <span>Transfer Leadership</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Danger Zone Tab */}
          {activeTab === 'danger' && (
            <div className="space-y-6">
              <div className="bg-red-900 bg-opacity-20 border border-red-500 rounded-lg p-6">
                <h3 className="text-lg font-bold text-red-400 mb-4 flex items-center space-x-2">
                  <Trash2 className="w-5 h-5" />
                  <span>Disband Team</span>
                </h3>
                <p className="text-text-secondary mb-4">
                  This action cannot be undone. Disbanding the team will:
                </p>
                <ul className="text-sm text-text-secondary space-y-1 mb-6">
                  <li>• Remove all team members</li>
                  <li>• Delete all team data and statistics</li>
                  <li>• Cancel any pending team invitations</li>
                  <li>• Remove the team from all tournaments</li>
                </ul>
                
                {!showConfirmDisband ? (
                  <button
                    onClick={() => setShowConfirmDisband(true)}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
                  >
                    Disband Team
                  </button>
                ) : (
                  <div className="space-y-3">
                    <p className="text-red-400 font-medium">
                      Are you sure you want to disband "{team.name}"?
                    </p>
                    <div className="flex space-x-3">
                      <button
                        onClick={handleDisbandTeam}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
                      >
                        Yes, Disband Team
                      </button>
                      <button
                        onClick={() => setShowConfirmDisband(false)}
                        className="px-4 py-2 bg-background-primary text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};