import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { HomePage } from './pages/HomePage';
import { EventsPage } from './pages/EventsPage';
import { EventDetailsPage } from './pages/EventDetailsPage';
import { GamesPage } from './pages/GamesPage';
import { LeaderboardsPage } from './pages/LeaderboardsPage';
import { ProfilePage } from './pages/ProfilePage';
import { TeamsPage } from './pages/TeamsPage';
import { SearchPage } from './pages/SearchPage';
import { GameViewPage } from './pages/GameViewPage';
import { HelpCenterPage } from './pages/HelpCenterPage';
import { ContactUsPage } from './pages/ContactUsPage';
import { CommunityGuidelinesPage } from './pages/CommunityGuidelinesPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsOfServicePage } from './pages/TermsOfServicePage';
import { CookiePolicyPage } from './pages/CookiePolicyPage';
import './index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <Router>
            <div className="min-h-screen theme-bg-primary transition-colors duration-300">
              <Navbar />
              <main className="pt-16">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/events" element={<EventsPage />} />
                  <Route path="/events/:id" element={<EventDetailsPage />} />
                  <Route path="/games" element={<GamesPage />} />
                  <Route path="/games/:id" element={<GameViewPage />} />
                  <Route path="/leaderboards" element={<LeaderboardsPage />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/teams" element={<TeamsPage />} />
                  <Route path="/search" element={<SearchPage />} />
                  <Route path="/help" element={<HelpCenterPage />} />
                  <Route path="/contact" element={<ContactUsPage />} />
                  <Route path="/community-guidelines" element={<CommunityGuidelinesPage />} />
                  <Route path="/privacy" element={<PrivacyPolicyPage />} />
                  <Route path="/terms" element={<TermsOfServicePage />} />
                  <Route path="/cookies" element={<CookiePolicyPage />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </Router>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;