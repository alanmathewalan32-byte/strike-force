export interface Attachment {
  id: string;
  name: string;
  type: 'scope' | 'muzzle' | 'magazine' | 'underbarrel';
  stats: {
    damage?: number;
    range?: number;
    accuracy?: number;
    fireRate?: number;
  };
  description: string;
}

export interface Weapon {
  id: string;
  name: string;
  type: string;
  baseStats: {
    damage: number; // 0 to 100
    range: number;  // 0 to 100
    accuracy: number; // 0 to 100
    fireRate: number; // 0 to 100
  };
  attachments: {
    scope: Attachment | null;
    muzzle: Attachment | null;
    magazine: Attachment | null;
    underbarrel: Attachment | null;
  };
  description: string;
  imageUrl: string;
}

export interface MissionLog {
  id: string;
  sector: string;
  timestamp: string;
  severity: 'CRITICAL' | 'WARNING' | 'SECURE';
  description: string;
  reconstructedTelemetry: {
    frame: number;
    alliesOnline: number;
    enemiesDefeated: number;
    signalIntegrity: number;
    logs: string[];
  }[];
}

export interface UserProfile {
  callsign: string;
  email: string;
  role: 'RECON' | 'HEAVY' | 'SPECTRE' | 'DEMO';
  level: number;
  xp: number;
  unlockedBadges: string[];
  isRegistered: boolean;
}
