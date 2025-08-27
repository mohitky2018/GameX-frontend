import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { FeaturedEvents } from '../components/home/FeaturedEvents';
import { UpcomingTournaments } from '../components/home/UpcomingTournaments';
import { LiveMatches } from '../components/home/LiveMatches';
import { UserStats } from '../components/home/UserStats';
import { RecentActivity } from '../components/home/RecentActivity';
import { useAuth } from '../contexts/AuthContext';

export const HomePage: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen">
      <HeroSection />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {isAuthenticated ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <FeaturedEvents />
              <UpcomingTournaments />
              <LiveMatches />
            </div>
            <div className="space-y-8">
              <UserStats />
              <RecentActivity />
            </div>
          </div>
        ) : (
          <div className="space-y-12">
            <FeaturedEvents />
            <UpcomingTournaments />
            <LiveMatches />
          </div>
        )}
      </div>
    </div>
  );
};