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
  startDate: Date;
  endDate: Date;
  prizePool: number;
  maxParticipants: number;
  currentParticipants: number;
  rules: string;
  status: 'upcoming' | 'live' | 'completed';
  organizer: string;
  thumbnail: string;
  participants: User[];
  brackets?: TournamentBracket;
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
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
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
  matches: Match[];
}

export interface Match {
  id: string;
  participant1: User | Team;
  participant2: User | Team;
  winner?: User | Team;
  score?: string;
  scheduledTime: Date;
  status: 'scheduled' | 'live' | 'completed';
}

export interface SearchResult {
  id: string;
  type: 'event' | 'user' | 'team' | 'game';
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
  terms: boolean;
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


