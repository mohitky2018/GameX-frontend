import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export const HeroSection: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background-light-primary via-background-light-secondary to-background-light-primary dark:from-background-primary dark:via-background-secondary dark:to-background-primary">
        <div className="absolute inset-0 bg-gradient-to-t from-background-light-primary/80 dark:from-background-primary/80 to-transparent" />
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary-orange rounded-full opacity-20"
            animate={{
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 100 - 50],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold theme-text-primary mb-6">
            Welcome to{' '}
            <span className="bg-orange-gradient bg-clip-text text-transparent">
              EsportsHub
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl theme-text-secondary mb-8 max-w-3xl mx-auto">
            The ultimate platform for competitive gaming. Discover tournaments, 
            connect with players, and showcase your skills in the world of esports.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {!isAuthenticated ? (
              <>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary text-lg px-8 py-4"
                >
                  Get Started
                </motion.button>
                <Link
                  to="/events"
                  className="btn-secondary text-lg px-8 py-4"
                >
                  Browse Events
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/events"
                  className="btn-primary text-lg px-8 py-4"
                >
                  Find Events
                </Link>
                <Link
                  to="/profile"
                  className="btn-secondary text-lg px-8 py-4"
                >
                  View Profile
                </Link>
              </>
            )}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary-orange mb-2">
              10K+
            </div>
            <div className="theme-text-secondary">Active Players</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary-orange mb-2">
              500+
            </div>
            <div className="theme-text-secondary">Tournaments</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary-orange mb-2">
              $2M+
            </div>
            <div className="theme-text-secondary">Prize Pool</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary-orange mb-2">
              15
            </div>
            <div className="theme-text-secondary">Games</div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-primary-orange rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary-orange rounded-full mt-2" />
        </div>
      </motion.div>
    </section>
  );
};