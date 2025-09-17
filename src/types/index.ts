export interface User {
  id: string;
  username: string;
  email: string;
  avatar: string;
  level: number;
  xp: number;
  gamesPlayed: Game[];
  achievements: Achievement[];
  team?: Team;
  stats: UserStats;
  createdAt: Date;
  updatedAt: Date;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  game: string;
  gameId?: number;
  startDate: Date;
  endDate: Date;
  prizePool: number;
  maxParticipants: number;
  currentParticipants: number;
  rules: string;
  status: "upcoming" | "live" | "completed" | "string";
  organizer: string;
  thumbnail: string;
  registrationDeadline?: Date;
  isFeatured?: boolean;
  participants: User[];
  brackets?: TournamentBracket;
}

export interface EventsApiResponse {
  isSuccess: boolean;
  message: string;
  statusCode: number;
  data: {
    events: Event[];
    total: number;
    currentPage: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

export interface Game {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  genre: string;
  publisher: string;
  releaseDate: Date;
  playerCount: number;
  isActive: boolean;
  platform?: string;
  isTrending?: boolean;
  trendingRank?: number | null;
  events?: Event[];
  stats?: GameStats;
  recentNews?: GameNews[];
  recentUpdates?: GameUpdate[];
}

export interface GameStats {
  totalEvents: number;
  activeEvents: number;
  totalPrizePool: number;
  monthlyGrowth: number;
  activePlayers?: number;
}

export interface GamesApiResponse {
  isSuccess: boolean;
  message: string;
  statusCode: number;
  data: Game[];
}

export interface GameApiResponse {
  isSuccess: boolean;
  message: string;
  statusCode: number;
  data: Game;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  rarity: "common" | "rare" | "epic" | "legendary";
  unlockedAt?: Date;
}

export interface Team {
  id: string;
  name: string;
  description: string;
  logo: string;
  members: User[];
  captain: string;
  createdAt: Date;
  stats: TeamStats;
}

export interface UserStats {
  totalGames: number;
  wins: number;
  losses: number;
  winRate: number;
  averageScore: number;
  hoursPlayed: number;
  rank: string;
  rankPoints: number;
}

export interface TeamStats {
  totalMatches: number;
  wins: number;
  losses: number;
  winRate: number;
  tournamentWins: number;
  totalPrizeWon: number;
}

export interface TournamentBracket {
  id: string;
  eventId: string;
  rounds: BracketRound[];
  winner?: User | Team;
}

export interface BracketRound {
  id: string;
  roundNumber: number;
  matches: BracketMatch[];
}

export interface BracketMatch {
  id: string;
  participant1: User | Team;
  participant2: User | Team;
  winner?: User | Team;
  score?: string;
  scheduledTime: Date;
  status: "scheduled" | "live" | "completed";
}

export interface SearchResult {
  id: string;
  type: "event" | "user" | "team" | "game";
  title: string;
  description: string;
  thumbnail?: string;
  relevanceScore: number;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
  terms?: boolean;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
  errors?: string[];
}

export interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToLogin: () => void;
}
export interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToRegister: () => void;
}

export interface GameNews {
  id: string;
  title: string;
  content: string;
  summary: string;
  thumbnail: string;
  author: string;
  publishedAt: Date;
  gameId: string;
  category: "update" | "tournament" | "patch" | "announcement" | "community";
  tags: string[];
  readTime: number;
}

export interface GameUpdate {
  id: string;
  version: string;
  title: string;
  description: string;
  releaseDate: Date;
  gameId: string;
  type: "major" | "minor" | "hotfix" | "balance";
  changes: GameUpdateChange[];
}

export interface GameUpdateChange {
  category: "gameplay" | "balance" | "bugfix" | "feature" | "ui";
  description: string;
  impact: "high" | "medium" | "low";
}

export interface LeaderboardEntry {
  rank: number;
  user?: User;
  team?: Team;
  stats: {
    rankPoints: number;
    wins: number;
    winRate: number;
    totalPrizeWon?: number;
    tournamentWins?: number;
  };
  change: string; // Position change from last period (+2, -1, 0, NEW)
}

export interface LeaderboardFilters {
  game?: string;
  type: "users" | "teams";
  period: "weekly" | "monthly" | "all-time";
  limit?: number;
}

export interface EventLeaderboard {
  event: Event;
  leaderboard: LeaderboardEntry[];
  lastUpdated: Date;
}

export interface Match {
  id: string;
  event: {
    id: string;
    title: string;
    game: string;
  };
  opponent: {
    id: string;
    username: string;
    avatar: string;
    level: number;
  };
  result: "win" | "loss" | "draw";
  score: string;
  userScore: number;
  opponentScore: number;
  duration: number;
  playedAt: Date;
  gameMode: string;
  map?: string;
}

export interface UserPreferences {
  theme: "light" | "dark";
  language: string;
  timezone: string;
  notifications: {
    email: boolean;
    push: boolean;
    tournaments: boolean;
    teamInvites: boolean;
    achievements: boolean;
    marketing: boolean;
  };
  privacy: {
    profileVisibility: "public" | "friends" | "private";
    showStats: boolean;
    showAchievements: boolean;
    showMatchHistory: boolean;
    showFriends: boolean;
  };
  gameSettings: {
    preferredGames: string[];
    skillLevel: "beginner" | "intermediate" | "advanced" | "professional";
    availableHours: string;
    lookingForTeam: boolean;
    competitiveMode: boolean;
  };
}

export interface ProfileActivity {
  id: string;
  type: "match" | "achievement" | "tournament" | "team" | "rank";
  title: string;
  description: string;
  icon: string;
  timestamp: Date;
  data: any;
}
