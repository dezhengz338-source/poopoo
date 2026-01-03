
export enum AppTab {
  HOME = 'home',
  MAP = 'map',
  RANK = 'rank',
  PROFILE = 'profile'
}

export interface PoopMonster {
  id: string;
  name: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  description: string;
  emoji: string;
  timestamp: number;
}

export interface HistoryRecord {
  id: string;
  timestamp: number;
  durationSeconds: number;
  salary: number;
  monsterEmoji: string;
}

export interface UserStats {
  totalSalary: number;
  totalTimeSeconds: number;
  history: HistoryRecord[];
  hourlyRate: number; // User defined hourly rate
  monthlySalary?: number; // Optional monthly salary for calculation
}

export interface FriendRank {
  id: string;
  name: string;
  avatar: string;
  earnedToday: number;
  isOnline: boolean;
}
