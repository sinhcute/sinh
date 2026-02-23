
export enum AppView {
  DASHBOARD = 'DASHBOARD',
  TASKS = 'TASKS',
  QUESTS = 'QUESTS',
  FOCUS = 'FOCUS',
  LUCKY_TREE = 'LUCKY_TREE',
  FUND = 'FUND',
  LEADERBOARD = 'LEADERBOARD',
  CAMPUS_EVENTS = 'CAMPUS_EVENTS',
  CERTIFICATES = 'CERTIFICATES',
  PROFILE = 'PROFILE',
  GACHA = 'GACHA',
  VAULT = 'VAULT',
  AVATAR_STUDIO = 'AVATAR_STUDIO',
  SHOP = 'SHOP',
  MINI_GAME = 'MINI_GAME',
  TIMELINE = 'TIMELINE',
  TOURNAMENT = 'TOURNAMENT',
  TEAMS = 'TEAMS',
  EXCITING_EVENTS = 'EXCITING_EVENTS'
}

export type TimelineCategory = 'ACADEMIC' | 'SOCIAL' | 'ACHIEVEMENT' | 'PERSONAL' | 'SYSTEM';

export interface TimelineItem {
  id: string;
  title: string;
  description: string;
  timestamp: Date;
  category: TimelineCategory;
  icon: string;
  color: string;
  impact?: {
    gold?: number;
    xp?: number;
    diamonds?: number;
  };
}

export type EventType = 'STUDY' | 'PERSONAL' | 'CLUB' | 'WORK' | 'MUSIC' | 'COLLAB' | 'IT_TOURNAMENT' | 'SPORTS' | 'GAME';

export interface ExcitingEvent {
  id: string;
  title: string;
  type: EventType;
  date: string;
  location: string;
  description: string;
  trainingPoints: number;
  image?: string;
}

export interface TeamTimelineItem {
  id: string;
  title: string;
  deadline: Date;
  status: 'TODO' | 'DONE';
}

export interface StudyTeam {
  id: string;
  name: string;
  members: string[];
  description: string;
  timeline: TeamTimelineItem[];
}

export interface Event {
  id: string;
  title: string;
  type: EventType;
  start: Date;
  end: Date;
  isDeadline?: boolean;
  description?: string;
}

export interface Task {
  id: string;
  title: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  status: 'TODO' | 'DOING' | 'DONE';
  progress: number;
  deadline?: Date;
}

export interface RewardItem {
  id: string;
  name: string;
  icon: string;
  type: 'VOUCHER' | 'TICKET' | 'CURRENCY' | 'ITEM';
  description: string;
  color: string;
  price: number;
}

export interface Certificate {
  id: string;
  title: string;
  date: string;
  tier: 'Gold' | 'Silver' | 'Bronze' | string;
  score: number;
}

export interface LuckyTree {
  level: number;
  growth: number;
  fruits: number;
  totalDonated: number;
}

export interface UserProfile {
  name: string;
  level: number;
  xp: number;
  rank: string;
  streak: number;
  gold: number;
  diamonds: number;
  trainingPoints: number;
  petStatus: 'HAPPY' | 'TIRED' | 'FIRE' | 'SLEEPING';
  inventory: RewardItem[];
  certificates: Certificate[];
  luckyTree: LuckyTree;
  avatarSeed: string;
  avatarOptions?: {
    mood: string;
    top: string;
    accessories: string;
  };
}

export interface GachaItem {
  id: string;
  name: string;
  rarity: 'common' | 'rare' | 'legendary' | 'mythical';
  icon: string;
  description: string;
  color: string;
  rewardType: 'GOLD' | 'DIAMONDS' | 'VOUCHER' | 'TICKET';
  value?: number;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  progress: number;
  maxProgress: number;
  completed: boolean;
  difficulty: 'easy' | 'medium' | 'hard';
  category: 'daily' | 'weekly' | 'achievement';
  reward: number;
  xpReward: number;
}

export interface FundStats {
  totalGoldRaised: number;
  studentsHelped: number;
  targetGoal: number;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  level: number;
  xp: number;
  rank: string;
  avatar: string;
  contribution: number;
  isTopProductivity?: boolean;
}
