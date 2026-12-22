import { loadFont as loadPlayfair } from '@remotion/google-fonts/PlayfairDisplay';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadCaveat } from '@remotion/google-fonts/Caveat';

export const playfair = loadPlayfair('normal', {
  weights: ['400', '600', '700'],
  subsets: ['latin'],
});

export const playfairItalic = loadPlayfair('italic', {
  weights: ['400', '600', '700'],
  subsets: ['latin'],
});

export const inter = loadInter('normal', {
  weights: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
});

export const caveat = loadCaveat('normal', {
  weights: ['500', '700'],
  subsets: ['latin'],
});

export const FONTS = {
  serif: playfair.fontFamily,
  serifItalic: playfairItalic.fontFamily,
  sans: inter.fontFamily,
  hand: caveat.fontFamily,
};

export const COLORS = {
  paperCenter: '#F4F4F0',
  paperEdge: '#D8D8D1',
  crimsonCenter: '#961220',
  crimsonEdge: '#43030A',
  matBase: '#276347',
  matDark: '#163D2B',
  dark: '#09090B',
  ink: '#171717',
  inkMuted: '#6B6B6B',
  red: '#CC1C29',
  redBright: '#E62432',
  gold: '#C9A23F',
  yellowHighlight: '#F7DC4F',
  ytBlue: '#3EA6FF',
  ytBarBlue: '#2FA4E7',
  cardBg: '#F9F8F4',
};

export const CHAPTERS = [
  { num: '01', short: 'BE THE ONLY ONE', full: 'BE THE ONLY ONE RUNNING' },
  { num: '02', short: 'REPACKAGE', full: 'REPACKAGE BEFORE YOU QUIT' },
  { num: '03', short: 'STEAL THE STRUCTURE', full: 'STEAL THE STRUCTURE' },
  { num: '04', short: 'SURVIVE THE QUIET', full: 'SURVIVE THE QUIET' },
  { num: '05', short: 'LET TIME WORK', full: 'LET TIME WORK' },
] as const;

export type SurfaceKind = 'paper' | 'crimson' | 'mat' | 'dark';
