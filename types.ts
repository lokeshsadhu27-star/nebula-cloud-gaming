export interface Game {
  id: string;
  title: string;
  genre: string;
  image: string;
  description: string;
  type: 'RACING' | 'SHOOTER' | 'COLLECTOR';
  minBandwidth: number; // Mbps
  tier: 'BASIC' | 'PRO' | 'ULTRA';
}

export interface NetworkStats {
  latency: number; // ms
  bandwidth: number; // Mbps
  packetLoss: number; // %
  fps: number;
  serverLoad: number; // %
}

export enum StreamQuality {
  LOW = '720p (Low)',
  MEDIUM = '1080p (Med)',
  HIGH = '1440p (High)',
  ULTRA = '4K (Ultra)',
}

export interface SessionData {
  isPlaying: boolean;
  gameId: string | null;
  startTime: number;
  score: number;
}
