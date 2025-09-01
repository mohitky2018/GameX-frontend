// Environment configuration
export const environment = {
  production: process.env.NODE_ENV === "production",
  apiUrl: process.env.REACT_APP_API_URL || "http://192.168.1.80:5105/api",
  awsKendraIndexId: process.env.REACT_APP_AWS_KENDRA_INDEX_ID || "",
  awsRegion: process.env.REACT_APP_AWS_REGION || "us-east-1",
  env: process.env.REACT_APP_ENV || "development",
};

// API endpoints based on your Postman collection
export const apiEndpoints = {
  // Account endpoints
  account: {
    signup: "/Account/Signup",
    login: "/Account/Login",
    forgotPassword: "/Account/ForgotPassword",
    resetPassword: "/Account/ResetPassword",
    verifyCode: "/Account/VerifyCode",
    getProfile: "/Account/GetProfile",
    refreshToken: "/Account/RefreshToken",
  },

  // Games endpoints
  games: {
    getGames: "/Games/GetGames",
    getGame: (id: string) => `/Games/GetGame/${id}`,
    getTrendingGames: "/Games/GetTrendingGames/trending",
    getGamesByPlatform: (platform: string) =>
      `/Games/GetGamesByPlatform/platform/${platform}`,
    getGameStats: (id: string) => `/Games/GetGameStats/${id}/stats`,
    getGameNews: (id: string) => `/Games/GetGameNews/${id}/news`,
    getGameUpdates: (id: string) => `/Games/GetGameUpdates/${id}/updates`,
  },

  // Events endpoints
  events: {
    getEvents: "/Events/GetEvents",
    getEvent: (id: string) => `/Events/GetEvent/${id}`,
    getFeaturedEvents: "/Events/GetFeaturedEvents/featured",
    getUpcomingEvents: "/Events/GetUpcomingEvents/upcoming",
    getLiveEvents: "/Events/GetLiveEvents/live",
    registerForEvent: (id: string) => `/Events/RegisterForEvent/${id}/register`,
    unregisterFromEvent: (id: string) =>
      `/Events/UnregisterFromEvent/${id}/register`,
    getUserEvents: (userId: string) => `/Events/GetUserEvents/user/${userId}`,
    createEvent: "/Events/CreateEvent",
    updateEvent: (id: string) => `/Events/UpdateEvent/${id}`,
    deleteEvent: (id: string) => `/Events/DeleteEvent/${id}`,
    isUserRegistered: (id: string) =>
      `/Events/IsUserRegistered/${id}/registration-status`,
  },

  // Teams endpoints
  teams: {
    getTeams: "/Teams/GetTeams",
    getTeam: (id: string) => `/Teams/GetTeam/${id}`,
    createTeam: "/Teams/CreateTeam",
    updateTeam: (id: string) => `/Teams/UpdateTeam/${id}`,
    deleteTeam: (id: string) => `/Teams/DeleteTeam/${id}`,
    joinTeam: (id: string) => `/Teams/JoinTeam/${id}/join`,
    leaveTeam: (id: string) => `/Teams/LeaveTeam/${id}/leave`,
    getUserTeams: (userId: string) => `/Teams/GetUserTeams/user/${userId}`,
  },

  // Search endpoints
  search: {
    globalSearch: "/Search/GlobalSearch",
    getSearchSuggestions: "/Search/GetSearchSuggestions/suggestions",
  },

  // Notifications endpoints
  notifications: {
    getNotifications: "/Notifications/GetNotifications",
    markAsRead: (id: string) => `/Notifications/MarkAsRead/${id}/mark-read`,
    markAllAsRead: "/Notifications/MarkAllAsRead/mark-all-read",
    deleteNotification: (id: string) =>
      `/Notifications/DeleteNotification/${id}`,
    createNotification: "/Notifications/CreateNotification",
    updateNotificationPreferences:
      "/Notifications/UpdateNotificationPreferences/preferences",
    getUnreadCount: "/Notifications/GetUnreadCount/unread-count",
  },
};
