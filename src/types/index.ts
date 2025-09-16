import { LucideIcon } from 'lucide-react';

export interface GameData {
  title: string;
  description: string;
  backgroundImage: string;
  characterImage: string;
  characterPosition: 'left' | 'right';
  theme: GameTheme;
  index: number;
}

export type GameTheme = 'minecraft' | 'gta' | 'roblox' | 'future';

export interface WalletState {
  account: string | null;
  provider: any;
  isConnecting: boolean;
  error: string | null;
  isConnected: boolean;
}

// Extend Window interface for ethereum
declare global {
  interface Window {
    ethereum?: any;
  }
}

export interface ThemeState {
  theme: 'dark' | 'light';
  isDark: boolean;
}

export interface FeatureItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface SocialLink {
  icon: React.ReactNode;
  href: string;
  label: string;
}

export interface NavItem {
  name: string;
  href: string;
}

export interface AnimationVariants {
  [key: string]: {
    opacity?: number;
    x?: number;
    y?: number;
    z?: number;
    scale?: number;
    rotate?: number;
    rotateX?: number;
    rotateY?: number;
    rotateZ?: number;
    transition?: {
      duration?: number;
      delay?: number;
      ease?: string | number[];
      staggerChildren?: number;
    };
  };
}

export interface ThemeColors {
  primary: string;
  accent: string;
  bg: string;
}
