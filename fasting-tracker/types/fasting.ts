export type FastingProtocol = '12:12' | '14:10' | '16:8' | '18:6' | '20:4' | '24:0';

export interface FastingRecord {
  id: string;
  startTime: string;    // ISO 8601
  endTime: string | null;
  targetDuration: number; // hours
  protocol: FastingProtocol;
  completed: boolean;
  notes?: string;
}

export interface FastingSession {
  isActive: boolean;
  startTime: string | null;  // ISO 8601
  protocol: FastingProtocol;
  targetDuration: number;    // hours
}

export interface FastingStats {
  totalFasts: number;
  totalHours: number;
  currentStreak: number;
  bestStreak: number;
  avgDuration: number;       // hours
  successRate: number;       // 0–100
}
