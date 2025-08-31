import React, { useState } from 'react';
import { X, Users } from 'lucide-react';

interface CreateTeamModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateTeam: (teamData: {
    name: string;
    description: string;
    logo: string;
  }) => void;
}

export const CreateTeamModal: React.FC<CreateTeamModalProps> = ({
  isOpen,
  onClose,
  onCreateTeam,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    logo: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=100&h=100&fit=crop&crop=face',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Team name is required';
    } else if (formData.name.length < 3) {
      newErrors.name = 'Team name must be at least 3 characters';
    } else if (formData.name.length > 30) {
      newErrors.name = 'Team name must be less than 30 characters';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Team description is required';
    } else if (formData.description.length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    } else if (formData.description.length > 200) {
      newErrors.description = 'Description must be less than 200 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onCreateTeam(formData);
      setFormData({
        name: '',
        description: '',
        logo: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=100&h=100&fit=crop&crop=face',
      });
      setErrors({});
      onClose();
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-background-secondary border border-gray-700 rounded-xl w-full max-w-md shadow-xl">
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <div className="flex items-center space-x-2">
            <Users className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-bold text-white">Create New Team</h2>
          </div>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Team Logo
            </label>
            <div className="flex items-center space-x-4">
              <img
                src={formData.logo}
                alt="Team logo preview"
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div className="flex-1">
                <input
                  type="url"
                  value={formData.logo}
                  onChange={(e) => handleInputChange('logo', e.target.value)}
                  placeholder="Enter logo URL"
                  className="input-field text-sm"
                />
                <p className="text-xs text-text-secondary mt-1">
                  Enter a URL for your team logo
                </p>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Team Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Enter team name"
              className={`input-field ${
                errors.name ? 'border-red-500' : ''
              }`}
            />
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">{errors.name}</p>
            )}
            <p className="text-xs text-text-secondary mt-1">
              {formData.name.length}/30 characters
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Team Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Describe your team's goals and playstyle"
              rows={3}
              className={`input-field resize-none ${
                errors.description ? 'border-red-500' : ''
              }`}
            />
            {errors.description && (
              <p className="text-red-500 text-xs mt-1">{errors.description}</p>
            )}
            <p className="text-xs text-text-secondary mt-1">
              {formData.description.length}/200 characters
            </p>
          </div>

          <div className="bg-background-primary rounded-lg p-4">
            <h4 className="text-sm font-medium text-white mb-2">Team Guidelines</h4>
            <ul className="text-xs text-text-secondary space-y-1">
              <li>• You will be the team captain</li>
              <li>• Teams can have up to 5 members</li>
              <li>• You can invite players or they can request to join</li>
              <li>• Team name cannot be changed later</li>
            </ul>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-background-primary text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-primary-orange text-white rounded-lg hover:bg-primary-orange-dark transition-colors font-medium"
            >
              Create Team
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};