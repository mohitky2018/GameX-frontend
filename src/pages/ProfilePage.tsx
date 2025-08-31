import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { profileService } from '../services/profileService';

export const ProfilePage: React.FC = () => {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(false);
  const [editForm, setEditForm] = useState({
    username: user?.username || '',
    email: user?.email || '',
    avatar: user?.avatar || '',
  });
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [profileVisibility, setProfileVisibility] = useState('public');

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Please log in to view your profile</h1>
        </div>
      </div>
    );
  }

  const handleSaveProfile = async () => {
    if (!user) return;
    
    setIsLoading(true);
    try {
      const updatedUser = await profileService.updateProfile({
        username: editForm.username,
        email: editForm.email,
        avatar: editForm.avatar,
      });
      updateUser(updatedUser);
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to update profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancelEdit = () => {
    if (!user) return;
    setEditForm({
      username: user.username,
      email: user.email,
      avatar: user.avatar,
    });
    setIsEditing(false);
  };

  const handlePasswordChange = async () => {
    setPasswordError('');
    
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError('Passwords do not match');
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      setPasswordError('Password must be at least 6 characters long');
      return;
    }

    setIsLoading(true);
    try {
      await profileService.changePassword(
        passwordForm.currentPassword,
        passwordForm.newPassword,
        passwordForm.confirmPassword
      );
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setPasswordError('');
      setShowPasswordChange(false);
      alert('Password changed successfully');
    } catch (error: any) {
      console.error('Failed to change password:', error);
      setPasswordError(error.message || 'Failed to change password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAvatarUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !user) return;

    setIsLoading(true);
    try {
      const { avatarUrl } = await profileService.uploadAvatar(file);
      const updatedUser = { ...user, avatar: avatarUrl, updatedAt: new Date() };
      updateUser(updatedUser);
      setEditForm({ ...editForm, avatar: avatarUrl });
    } catch (error) {
      console.error('Failed to upload avatar:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getRankColor = (rank: string) => {
    switch (rank.toLowerCase()) {
      case 'master': return 'text-purple-400';
      case 'diamond': return 'text-blue-400';
      case 'platinum': return 'text-cyan-400';
      case 'gold': return 'text-yellow-400';
      case 'silver': return 'text-gray-400';
      default: return 'text-orange-400';
    }
  };

  const getRankIcon = (rank: string) => {
    switch (rank.toLowerCase()) {
      case 'master': return '👑';
      case 'diamond': return '💎';
      case 'platinum': return '🏆';
      case 'gold': return '🥇';
      case 'silver': return '🥈';
      default: return '🏅';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Profile Header */}
        <div className="bg-surface-dark rounded-xl p-6 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="relative">
              <img
                src={user.avatar}
                alt={user.username}
                className="w-24 h-24 rounded-full object-cover border-4 border-primary"
              />
              <div className="absolute -bottom-2 -right-2 bg-primary text-white text-sm font-bold px-2 py-1 rounded-full">
                {user.level}
              </div>
              {isEditing && (
                <label className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-full cursor-pointer hover:bg-opacity-70 transition-colors">
                  <span className="text-white text-sm">📷</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>
            
            <div className="flex-1">
              {isEditing ? (
                <form onSubmit={(e) => { e.preventDefault(); handleSaveProfile(); }} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Username
                    </label>
                    <input
                      type="text"
                      value={editForm.username}
                      onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                      className="input-field"
                      placeholder="Enter your username"
                      required
                      minLength={3}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={editForm.email}
                      onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                      className="input-field"
                      placeholder="Enter your email address"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Avatar URL
                    </label>
                    <input
                      type="url"
                      value={editForm.avatar}
                      onChange={(e) => setEditForm({ ...editForm, avatar: e.target.value })}
                      className="input-field"
                      placeholder="Enter avatar image URL"
                    />
                  </div>
                  <div className="flex gap-3 mt-6">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? 'Saving...' : 'Save Changes'}
                    </button>
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      disabled={isLoading}
                      className="px-4 py-3 border border-gray-700 text-text-secondary rounded-lg hover:border-primary-orange hover:text-white transition-colors disabled:opacity-50"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div>
                  <div className="flex items-center gap-4 mb-2">
                    <h1 className="text-3xl font-bold text-white">{user.username}</h1>
                    <span className={`text-lg font-semibold ${getRankColor(user.stats.rank)}`}>
                      {getRankIcon(user.stats.rank)} {user.stats.rank}
                    </span>
                  </div>
                  <p className="text-text-secondary mb-4">{user.email}</p>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-sm text-text-secondary">
                      <span className="text-primary font-semibold">{user.xp.toLocaleString()}</span> XP
                    </div>
                    <div className="text-sm text-text-secondary">
                      <span className="text-primary font-semibold">{user.stats.rankPoints.toLocaleString()}</span> Rank Points
                    </div>
                    <div className="text-sm text-text-secondary">
                      Member since <span className="text-white">{user.createdAt.toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setIsEditing(true)}
                      className="btn-primary"
                    >
                      Edit Profile
                    </button>
                    <button
                      onClick={() => setShowPasswordChange(true)}
                      className="px-4 py-3 border border-gray-700 text-text-secondary rounded-lg hover:border-primary-orange hover:text-white transition-colors"
                    >
                      Change Password
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="bg-surface-dark rounded-xl p-6 mb-8">
          <div className="flex flex-wrap gap-2 mb-6">
            {[
              { id: 'overview', label: 'Overview', icon: '📊' },
              { id: 'stats', label: 'Statistics', icon: '📈' },
              { id: 'achievements', label: 'Achievements', icon: '🏆' },
              { id: 'games', label: 'Games', icon: '🎮' },
              { id: 'settings', label: 'Settings', icon: '⚙️' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-orange-gradient text-white shadow-orange-glow transform scale-105'
                    : 'bg-surface-light text-text-secondary hover:text-white hover:bg-gray-600 hover:border-primary-orange'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div>
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-surface-light rounded-xl p-6">
                  <div className="text-2xl font-bold text-primary mb-2">{user.stats.totalGames}</div>
                  <div className="text-text-secondary">Total Games</div>
                </div>
                <div className="bg-surface-light rounded-xl p-6">
                  <div className="text-2xl font-bold text-green-400 mb-2">{user.stats.wins}</div>
                  <div className="text-text-secondary">Wins</div>
                </div>
                <div className="bg-surface-light rounded-xl p-6">
                  <div className="text-2xl font-bold text-red-400 mb-2">{user.stats.losses}</div>
                  <div className="text-text-secondary">Losses</div>
                </div>
                <div className="bg-surface-light rounded-xl p-6">
                  <div className="text-2xl font-bold text-blue-400 mb-2">{user.stats.winRate.toFixed(1)}%</div>
                  <div className="text-text-secondary">Win Rate</div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-surface-light rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-surface-dark rounded-lg">
                    <div className="text-2xl">🏆</div>
                    <div className="flex-1">
                      <div className="text-white font-medium">Won CS2 Tournament Match</div>
                      <div className="text-text-secondary text-sm">2 hours ago</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-surface-dark rounded-lg">
                    <div className="text-2xl">🎯</div>
                    <div className="flex-1">
                      <div className="text-white font-medium">Unlocked "Headshot Master" Achievement</div>
                      <div className="text-text-secondary text-sm">1 day ago</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-surface-dark rounded-lg">
                    <div className="text-2xl">📈</div>
                    <div className="flex-1">
                      <div className="text-white font-medium">Rank Points Increased (+50)</div>
                      <div className="text-text-secondary text-sm">2 days ago</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'stats' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-surface-light rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">Performance Stats</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Average Score</span>
                    <span className="text-white font-semibold">{user.stats.averageScore.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Hours Played</span>
                    <span className="text-white font-semibold">{user.stats.hoursPlayed.toLocaleString()}h</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Current Rank</span>
                    <span className={`font-semibold ${getRankColor(user.stats.rank)}`}>
                      {getRankIcon(user.stats.rank)} {user.stats.rank}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Rank Points</span>
                    <span className="text-white font-semibold">{user.stats.rankPoints.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="bg-surface-light rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">Account Info</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Player Level</span>
                    <span className="text-primary font-semibold">Level {user.level}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Experience Points</span>
                    <span className="text-white font-semibold">{user.xp.toLocaleString()} XP</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Games Played</span>
                    <span className="text-white font-semibold">{user.gamesPlayed.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Achievements</span>
                    <span className="text-white font-semibold">{user.achievements.length}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'achievements' && (
            <div>
              {user.achievements.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {user.achievements.map((achievement) => (
                    <div key={achievement.id} className="flex items-center gap-3 p-4 bg-surface-light rounded-lg">
                      <div className="text-2xl">{achievement.icon}</div>
                      <div className="flex-1">
                        <div className="text-white font-semibold">{achievement.title}</div>
                        <div className="text-text-secondary text-sm">{achievement.description}</div>
                        <div className={`text-xs mt-1 capitalize ${
                          achievement.rarity === 'legendary' ? 'text-yellow-400' :
                          achievement.rarity === 'epic' ? 'text-purple-400' :
                          achievement.rarity === 'rare' ? 'text-blue-400' : 'text-gray-400'
                        }`}>
                          {achievement.rarity}
                          {achievement.unlockedAt && (
                            <span className="text-text-secondary ml-2">
                              • {achievement.unlockedAt.toLocaleDateString()}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-4xl mb-4">🏆</div>
                  <h3 className="text-xl font-bold text-white mb-2">No Achievements Yet</h3>
                  <p className="text-text-secondary">Start playing tournaments to unlock achievements!</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'games' && (
            <div>
              {user.gamesPlayed.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {user.gamesPlayed.map((game) => (
                    <div key={game.id} className="flex items-center gap-3 p-3 bg-surface-light rounded-lg">
                      <img
                        src={game.thumbnail}
                        alt={game.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div>
                        <div className="text-white font-semibold">{game.name}</div>
                        <div className="text-text-secondary text-sm">{game.genre}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-4xl mb-4">🎮</div>
                  <h3 className="text-xl font-bold text-white mb-2">No Games Played</h3>
                  <p className="text-text-secondary">Join tournaments to start building your gaming profile!</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div className="bg-surface-light rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Account Settings</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-white font-medium">Email Notifications</div>
                      <div className="text-text-secondary text-sm">Receive updates about tournaments and achievements</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="toggle-switch peer"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-white font-medium">Profile Visibility</div>
                      <div className="text-text-secondary text-sm">Control who can see your profile</div>
                    </div>
                    <select 
                      className="select-field min-w-[140px]"
                      value={profileVisibility}
                      onChange={(e) => setProfileVisibility(e.target.value)}
                    >
                      <option value="public">Public</option>
                      <option value="friends">Friends Only</option>
                      <option value="private">Private</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="bg-surface-light rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Danger Zone</h3>
                <div className="space-y-3">
                  <button
                    onClick={() => setShowPasswordChange(true)}
                    className="w-full px-4 py-3 bg-yellow-600 text-white font-semibold rounded-lg hover:bg-yellow-700 transition-all duration-300 transform hover:scale-105"
                  >
                    Change Password
                  </button>
                  <button className="w-full px-4 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-all duration-300 transform hover:scale-105">
                    Delete Account
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Password Change Modal */}
        <AnimatePresence>
          {showPasswordChange && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => {
                setShowPasswordChange(false);
                setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
              }}
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-background-secondary border border-gray-700 rounded-xl p-6 w-full max-w-md shadow-xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Change Password</h2>
                <button
                  onClick={() => {
                    setShowPasswordChange(false);
                    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
                    setPasswordError('');
                  }}
                  className="text-text-secondary hover:text-white transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); handlePasswordChange(); }} className="space-y-4">
                {passwordError && (
                  <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-red-400 text-sm">
                    {passwordError}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Current Password
                  </label>
                  <input
                    type="password"
                    value={passwordForm.currentPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                    className="input-field"
                    placeholder="Enter your current password"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    New Password
                  </label>
                  <input
                    type="password"
                    value={passwordForm.newPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                    className="input-field"
                    placeholder="Enter your new password"
                    minLength={6}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                    className="input-field"
                    placeholder="Confirm your new password"
                    minLength={6}
                    required
                  />
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? 'Changing...' : 'Change Password'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowPasswordChange(false);
                      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
                      setPasswordError('');
                    }}
                    disabled={isLoading}
                    className="flex-1 px-4 py-3 border border-gray-700 text-text-secondary rounded-lg hover:border-primary-orange hover:text-white transition-colors disabled:opacity-50"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
          )}
        </AnimatePresence>


      </motion.div>
    </div>
  );
};