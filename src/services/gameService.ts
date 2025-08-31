import { api } from "./api";
import { Game, Event, GameNews, GameUpdate, ApiResponse } from "../types";

// Mock data for demo purposes
const mockGameData = {
  "1": {
    id: "1",
    name: "BGMI (Battlegrounds Mobile India)",
    description:
      "India's most popular battle royale mobile game with intense 100-player matches.",
    thumbnail:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg",
    genre: "Battle Royale",
    publisher: "Krafton",
    releaseDate: new Date("2021-07-02"),
    playerCount: 2500000,
    isActive: true,
  },
  "2": {
    id: "2",
    name: "PUBG Mobile",
    description:
      "The global phenomenon battle royale game that started it all.",
    thumbnail:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg",
    genre: "Battle Royale",
    publisher: "Tencent Games",
    releaseDate: new Date("2018-03-19"),
    playerCount: 3200000,
    isActive: true,
  },
};

const mockEventsData = {
  upcoming: [
    {
      id: "1",
      title: "BGMI Winter Championship 2024",
      description:
        "The biggest BGMI tournament of the year with top teams competing.",
      game: "BGMI (Battlegrounds Mobile India)",
      startDate: new Date("2024-02-15T18:00:00"),
      endDate: new Date("2024-02-18T22:00:00"),
      prizePool: 500000,
      maxParticipants: 64,
      currentParticipants: 48,
      rules: "Standard BGMI tournament rules apply.",
      status: "upcoming" as const,
      organizer: "BGMI Esports",
      thumbnail:
        "https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg",
      participants: [],
    },
    {
      id: "2",
      title: "Mobile Masters Series",
      description: "Weekly tournament series for mobile gaming enthusiasts.",
      game: "BGMI (Battlegrounds Mobile India)",
      startDate: new Date("2024-02-10T20:00:00"),
      endDate: new Date("2024-02-10T23:00:00"),
      prizePool: 50000,
      maxParticipants: 32,
      currentParticipants: 28,
      rules: "Weekly tournament rules.",
      status: "upcoming" as const,
      organizer: "Mobile Gaming League",
      thumbnail:
        "https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg",
      participants: [],
    },
  ],
  ongoing: [
    {
      id: "3",
      title: "BGMI Pro League Season 3",
      description: "Professional league with the best BGMI teams in India.",
      game: "BGMI (Battlegrounds Mobile India)",
      startDate: new Date("2024-01-20T18:00:00"),
      endDate: new Date("2024-02-05T22:00:00"),
      prizePool: 1000000,
      maxParticipants: 16,
      currentParticipants: 16,
      rules: "Professional league rules.",
      status: "live" as const,
      organizer: "BGMI Pro League",
      thumbnail:
        "https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg",
      participants: [],
    },
  ],
  past: [
    {
      id: "4",
      title: "BGMI Championship 2023",
      description:
        "Last year's biggest tournament with record-breaking viewership.",
      game: "BGMI (Battlegrounds Mobile India)",
      startDate: new Date("2023-12-15T18:00:00"),
      endDate: new Date("2023-12-18T22:00:00"),
      prizePool: 750000,
      maxParticipants: 64,
      currentParticipants: 64,
      rules: "Championship rules.",
      status: "completed" as const,
      organizer: "BGMI Esports",
      thumbnail:
        "https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg",
      participants: [],
    },
  ],
};

const mockNewsData: GameNews[] = [
  {
    id: "1",
    title: "BGMI Season 3.0 Update: New Map and Weapons",
    content: "Full article content about the new season update...",
    summary:
      "BGMI introduces a new map called Sanhok 2.0 with enhanced graphics and new weapon additions.",
    thumbnail:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg",
    author: "BGMI Team",
    publishedAt: new Date("2024-01-20T10:00:00"),
    gameId: "1",
    category: "update",
    tags: ["season3", "newmap", "weapons"],
    readTime: 5,
  },
  {
    id: "2",
    title: "BGMI Pro League 2024 Registration Opens",
    content: "Full article content about tournament registration...",
    summary:
      "Registration for the biggest BGMI tournament of 2024 is now open with a prize pool of ₹2 crores.",
    thumbnail:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg",
    author: "Tournament Team",
    publishedAt: new Date("2024-01-18T14:30:00"),
    gameId: "1",
    category: "tournament",
    tags: ["proleague", "tournament", "registration"],
    readTime: 3,
  },
  {
    id: "3",
    title: "Community Spotlight: Top BGMI Streamers",
    content: "Full article content about community streamers...",
    summary: "Meet the content creators who are shaping the BGMI community.",
    thumbnail:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg",
    author: "Community Team",
    publishedAt: new Date("2024-01-15T12:00:00"),
    gameId: "1",
    category: "community",
    tags: ["streamers", "community", "spotlight"],
    readTime: 4,
  },
];

const mockUpdatesData: GameUpdate[] = [
  {
    id: "1",
    version: "3.0.1",
    title: "Season 3 Balance Update",
    description:
      "Major balance changes to weapons and gameplay mechanics for Season 3.",
    releaseDate: new Date("2024-01-15T12:00:00"),
    gameId: "1",
    type: "major",
    changes: [
      {
        category: "balance",
        description: "M416 damage reduced by 5% at long range",
        impact: "medium",
      },
      {
        category: "gameplay",
        description: "New vehicle spawn locations added to Sanhok",
        impact: "low",
      },
      {
        category: "bugfix",
        description: "Fixed issue where players could get stuck in buildings",
        impact: "high",
      },
    ],
  },
  {
    id: "2",
    version: "3.0.0",
    title: "Season 3 Launch Update",
    description: "Welcome to Season 3 with new maps, weapons, and game modes.",
    releaseDate: new Date("2024-01-01T00:00:00"),
    gameId: "1",
    type: "major",
    changes: [
      {
        category: "feature",
        description: "New map: Sanhok 2.0 added",
        impact: "high",
      },
      {
        category: "feature",
        description: "Added new weapon: Vector SMG",
        impact: "medium",
      },
      {
        category: "ui",
        description: "Redesigned main menu interface",
        impact: "low",
      },
    ],
  },
];

export const gameService = {
  // Get game by ID
  getGameById: async (gameId: string): Promise<Game> => {
    try {
      // In real app: const response = await api.get(`/games/${gameId}`);
      // return response.data.data;

      // Mock implementation
      const game = mockGameData[gameId as keyof typeof mockGameData];
      if (!game) {
        throw new Error("Game not found");
      }
      return game as Game;
    } catch (error) {
      console.error("Error fetching game:", error);
      throw error;
    }
  },

  // Get game events
  getGameEvents: async (
    gameId: string,
    status?: "upcoming" | "ongoing" | "past",
    limit = 20,
    page = 1
  ): Promise<{
    events: Event[];
    total: number;
    upcoming: number;
    ongoing: number;
    past: number;
  }> => {
    try {
      // In real app: const response = await api.get(`/games/${gameId}/events`, { params: { status, limit, page } });
      // return response.data.data;

      // Mock implementation
      let events: Event[] = [];
      if (status) {
        events = mockEventsData[status] || [];
      } else {
        events = [
          ...mockEventsData.upcoming,
          ...mockEventsData.ongoing,
          ...mockEventsData.past,
        ];
      }

      return {
        events,
        total: events.length,
        upcoming: mockEventsData.upcoming.length,
        ongoing: mockEventsData.ongoing.length,
        past: mockEventsData.past.length,
      };
    } catch (error) {
      console.error("Error fetching game events:", error);
      throw error;
    }
  },

  // Get game news
  getGameNews: async (
    gameId: string,
    category?: "update" | "tournament" | "patch" | "announcement" | "community",
    limit = 10,
    page = 1
  ): Promise<GameNews[]> => {
    try {
      // In real app: const response = await api.get(`/games/${gameId}/news`, { params: { category, limit, page } });
      // return response.data.data;

      // Mock implementation
      let news = mockNewsData.filter((item) => item.gameId === gameId);
      if (category) {
        news = news.filter((item) => item.category === category);
      }
      return news;
    } catch (error) {
      console.error("Error fetching game news:", error);
      throw error;
    }
  },

  // Get game updates
  getGameUpdates: async (
    gameId: string,
    type?: "major" | "minor" | "hotfix" | "balance",
    limit = 10
  ): Promise<GameUpdate[]> => {
    try {
      // In real app: const response = await api.get(`/games/${gameId}/updates`, { params: { type, limit } });
      // return response.data.data;

      // Mock implementation
      let updates = mockUpdatesData.filter((item) => item.gameId === gameId);
      if (type) {
        updates = updates.filter((item) => item.type === type);
      }
      return updates;
    } catch (error) {
      console.error("Error fetching game updates:", error);
      throw error;
    }
  },

  // Get game statistics
  getGameStats: async (gameId: string) => {
    try {
      // In real app: const response = await api.get(`/games/${gameId}/stats`);
      // return response.data.data;

      // Mock implementation
      return {
        totalEvents: 156,
        activeEvents: 8,
        totalPlayers: 2500000,
        activePlayers: 450000,
        totalPrizePool: 15000000,
        averageEventSize: 32,
        topRegions: [
          { region: "India", playerCount: 1800000 },
          { region: "Southeast Asia", playerCount: 700000 },
        ],
        monthlyGrowth: 12.5,
        eventFrequency: "weekly",
      };
    } catch (error) {
      console.error("Error fetching game stats:", error);
      throw error;
    }
  },

  // Get featured game content
  getFeaturedGameContent: async (gameId: string) => {
    try {
      // In real app: const response = await api.get(`/games/${gameId}/featured`);
      // return response.data.data;

      // Mock implementation
      return {
        featuredEvent: mockEventsData.upcoming[0],
        latestNews: mockNewsData[0],
        recentUpdate: mockUpdatesData[0],
      };
    } catch (error) {
      console.error("Error fetching featured game content:", error);
      throw error;
    }
  },
};
