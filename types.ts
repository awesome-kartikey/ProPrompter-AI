export interface TeleprompterSettings {
  speed: number;
  fontSize: number;
  isMirrored: boolean;
  isPlaying: boolean;
  isDarkMode: boolean;
}

export type ThemeMode = 'light' | 'dark';

export interface ScriptGenerationParams {
  topic: string;
  tone: string;
  length: 'short' | 'medium' | 'long';
}