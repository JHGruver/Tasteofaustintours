export type ThemeName = 'modern' | 'refresh' | 'luxury' | 'austin';

export interface ThemeConfig {
  name: ThemeName;
  label: string;
  description: string;
}

export const themes: ThemeConfig[] = [
  {
    name: 'modern',
    label: 'Modern',
    description: 'Clean, minimal design with warm terracotta tones',
  },
  {
    name: 'refresh',
    label: 'Refresh',
    description: 'Glassmorphism & smooth scroll animations',
  },
  {
    name: 'luxury',
    label: 'Luxury',
    description: 'Elegant reveals with gold accents & parallax',
  },
  {
    name: 'austin',
    label: 'Austin',
    description: 'Bold animations & neon vibes - Keep Austin Weird!',
  },
];
