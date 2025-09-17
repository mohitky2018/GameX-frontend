import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { eventService } from "../services/eventService";
import { useAuth } from "../contexts/AuthContext";
import { LoginModal } from "../components/auth/LoginModal";
import RegisterModal from "../components/auth/RegisterModal";

export const EventDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated, user } = useAuth();
  const [isRegistered, setIsRegistered] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);

  const { data: event, isLoading } = useQuery({
    queryKey: ["event", id],
    queryFn: () => eventService.getEventById(id!),
    enabled: !!id,
  });

  // Check if current user is registered for this event
  useEffect(() => {
    if (event && user && user.email) {
      const userIsRegistered = event.participants.some(
        (participant) => 
          participant.email && 
          participant.email.toLowerCase() === user.email.toLowerCase()
      );
      setIsRegistered(userIsRegistered);
    }
  }, [event, user]);

  const handleRegister = async () => {
    if (!isAuthenticated || !id) return;

    setIsRegistering(true);
    try {
      if (isRegistered) {
        await eventService.unregisterFromEvent(id);
        setIsRegistered(false);
      } else {
        await eventService.registerForEvent(id);
        setIsRegistered(true);
      }
    } catch (error) {
      console.error("Registration failed:", error);
    } finally {
      setIsRegistering(false);
    }
  };

  const handleLoginClick = () => {
    setShowLoginModal(true);
  };

  const handleCloseLoginModal = () => {
    setShowLoginModal(false);
  };

  const handleSwitchToRegister = () => {
    setShowLoginModal(false);
    setShowRegisterModal(true);
  };

  const handleCloseRegisterModal = () => {
    setShowRegisterModal(false);
  };

  const handleSwitchToLogin = () => {
    setShowRegisterModal(false);
    setShowLoginModal(true);
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="h-64 bg-gray-700 rounded-xl mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="h-8 bg-gray-700 rounded mb-4" />
              <div className="h-4 bg-gray-700 rounded mb-2" />
              <div className="h-4 bg-gray-700 rounded w-2/3" />
            </div>
            <div className="h-96 bg-gray-700 rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
        <div className="text-6xl mb-4">❌</div>
        <h1 className="text-2xl font-bold text-white mb-2">Event Not Found</h1>
        <p className="text-text-secondary">
          The event you're looking for doesn't exist.
        </p>
      </div>
    );
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "live":
        return "bg-red-500";
      case "upcoming":
        return "bg-primary-orange";
      case "completed":
        return "bg-gray-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-xl overflow-hidden mb-8"
      >
        <img
          src={event.thumbnail || "/default-event.jpg"}
          alt={event.title}
          className="w-full h-64 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6">
          <div className="flex items-center space-x-4 mb-4">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${getStatusColor(
                event.status
              )}`}
            >
              {event.status.toUpperCase()}
            </span>
            <span className="text-white bg-black/50 px-3 py-1 rounded-full text-sm">
              {event.game}
            </span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">{event.title}</h1>
          <p className="text-text-secondary text-lg">{event.description}</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Event Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card"
          >
            <h2 className="text-2xl font-bold text-white mb-6">
              Event Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Start Date
                </h3>
                <p className="text-text-secondary">
                  {formatDate(event.startDate)}
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  End Date
                </h3>
                <p className="text-text-secondary">
                  {formatDate(event.endDate)}
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Prize Pool
                </h3>
                <p className="text-primary-orange font-bold text-xl">
                  ${event.prizePool.toLocaleString()}
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Participants
                </h3>
                <p className="text-text-secondary">
                  {event.currentParticipants} / {event.maxParticipants}
                </p>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white mb-2">
                Organizer
              </h3>
              <p className="text-text-secondary">{event.organizer}</p>
            </div>
          </motion.div>

          {/* Rules */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card"
          >
            <h2 className="text-2xl font-bold text-white mb-6">
              Rules & Regulations
            </h2>
            <div className="prose prose-invert max-w-none">
              <p className="text-text-secondary whitespace-pre-line">
                {event.rules || "Rules will be announced soon."}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Registration Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="card"
          >
            <h3 className="text-xl font-bold text-white mb-4">Registration</h3>

            {event.status === "completed" ? (
              <div className="text-center py-6">
                <div className="text-4xl mb-2">🏁</div>
                <p className="text-text-secondary">This event has ended</p>
              </div>
            ) : event.currentParticipants >= event.maxParticipants ? (
              <div className="text-center py-6">
                <div className="text-4xl mb-2">🚫</div>
                <p className="text-text-secondary">Event is full</p>
              </div>
            ) : !isAuthenticated ? (
              <div className="text-center py-6">
                <p className="text-text-secondary mb-4">
                  Login to register for this event
                </p>
                <button
                  onClick={handleLoginClick}
                  className="btn-primary w-full"
                >
                  Login
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-orange mb-1">
                    ${event.prizePool.toLocaleString()}
                  </div>
                  <p className="text-text-secondary text-sm">
                    Total Prize Pool
                  </p>
                </div>

                <button
                  onClick={handleRegister}
                  disabled={isRegistering}
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-all ${
                    isRegistered
                      ? "bg-red-500 hover:bg-red-600 text-white"
                      : "btn-primary"
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {isRegistering
                    ? "Processing..."
                    : isRegistered
                    ? "Unregister"
                    : "Register Now"}
                </button>

                <div className="text-center text-sm text-text-secondary">
                  {event.maxParticipants - event.currentParticipants} spots
                  remaining
                </div>
              </div>
            )}
          </motion.div>

          {/* Participants */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="card"
          >
            <h3 className="text-xl font-bold text-white mb-4">Participants</h3>

            {event.participants && event.participants.length > 0 ? (
              <div className="space-y-3">
                {event.participants.slice(0, 10).map((participant) => (
                  <div
                    key={participant.id}
                    className="flex items-center space-x-3"
                  >
                    <img
                      src={participant.avatar || "/default-avatar.png"}
                      alt={participant.username}
                      className="w-8 h-8 rounded-full"
                    />
                    <div>
                      <p className="text-white font-medium">
                        {participant.username}
                      </p>
                      <p className="text-text-secondary text-sm">
                        Level {participant.level}
                      </p>
                    </div>
                  </div>
                ))}

                {event.participants.length > 10 && (
                  <p className="text-text-secondary text-sm text-center pt-2">
                    +{event.participants.length - 10} more participants
                  </p>
                )}
              </div>
            ) : (
              <p className="text-text-secondary text-center py-4">
                No participants yet
              </p>
            )}
          </motion.div>
        </div>
      </div>

      {/* Login Modal */}
      <LoginModal
        isOpen={showLoginModal}
        onClose={handleCloseLoginModal}
        onSwitchToRegister={handleSwitchToRegister}
      />

      {/* Register Modal */}
      <RegisterModal
        isOpen={showRegisterModal}
        onClose={handleCloseRegisterModal}
        onSwitchToLogin={handleSwitchToLogin}
      />
    </div>
  );
};
