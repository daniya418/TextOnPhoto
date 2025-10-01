// Font utilities and configurations
export interface FontConfig {
  family: string;
  variants: string[];
  subsets: string[];
  category: 'sans-serif' | 'serif' | 'display' | 'handwriting' | 'monospace';
  rtl?: boolean;
}

export interface TextStyle {
  fontFamily: string;
  fontSize: number;
  fontWeight: string;
  fontStyle: string;
  fill: string;
  stroke: string;
  strokeWidth: number;
  shadow: {
    color: string;
    blur: number;
    offsetX: number;
    offsetY: number;
  };
  textAlign: 'left' | 'center' | 'right';
  underline: boolean;
  linethrough: boolean;
  overline: boolean;
}

export interface CanvasSettings {
  width: number;
  height: number;
  backgroundColor: string;
  backgroundImage?: string;
}

export const DEFAULT_TEXT_STYLE: TextStyle = {
  fontFamily: 'Arial',
  fontSize: 24,
  fontWeight: 'normal',
  fontStyle: 'normal',
  fill: '#000000',
  stroke: '#ffffff',
  strokeWidth: 1,
  shadow: {
    color: 'rgba(0,0,0,0.3)',
    blur: 3,
    offsetX: 2,
    offsetY: 2,
  },
  textAlign: 'left',
  underline: false,
  linethrough: false,
  overline: false,
};

export const LANGUAGE_FONTS: Record<string, FontConfig[]> = {
  english: [
    { family: 'Inter', variants: ['400', '500', '600', '700'], subsets: ['latin'], category: 'sans-serif' },
    { family: 'Poppins', variants: ['400', '500', '600', '700'], subsets: ['latin'], category: 'sans-serif' },
    { family: 'Roboto', variants: ['400', '500', '700'], subsets: ['latin'], category: 'sans-serif' },
    { family: 'Open Sans', variants: ['400', '600', '700'], subsets: ['latin'], category: 'sans-serif' },
    { family: 'Playfair Display', variants: ['400', '700'], subsets: ['latin'], category: 'serif' },
  ],
  sinhala: [
    { family: 'Noto Sans Sinhala', variants: ['400', '700'], subsets: ['sinhala'], category: 'sans-serif' },
    { family: 'Noto Serif Sinhala', variants: ['400', '700'], subsets: ['sinhala'], category: 'serif' },
  ],
  tamil: [
    { family: 'Noto Sans Tamil', variants: ['400', '700'], subsets: ['tamil'], category: 'sans-serif' },
    { family: 'Noto Serif Tamil', variants: ['400', '700'], subsets: ['tamil'], category: 'serif' },
    { family: 'Mukti', variants: ['400'], subsets: ['tamil'], category: 'sans-serif' },
  ],
  hindi: [
    { family: 'Noto Sans Devanagari', variants: ['400', '700'], subsets: ['devanagari'], category: 'sans-serif' },
    { family: 'Noto Serif Devanagari', variants: ['400', '700'], subsets: ['devanagari'], category: 'serif' },
    { family: 'Mukti', variants: ['400'], subsets: ['devanagari'], category: 'sans-serif' },
  ],
  arabic: [
    { family: 'Noto Sans Arabic', variants: ['400', '700'], subsets: ['arabic'], category: 'sans-serif', rtl: true },
    { family: 'Noto Serif Arabic', variants: ['400', '700'], subsets: ['arabic'], category: 'serif', rtl: true },
    { family: 'Amiri', variants: ['400', '700'], subsets: ['arabic'], category: 'serif', rtl: true },
  ],
};

export const detectLanguage = (text: string): string => {
  // Simple language detection based on Unicode ranges
  const sinhalaRange = /[\u0D80-\u0DFF]/;
  const tamilRange = /[\u0B80-\u0BFF]/;
  const arabicRange = /[\u0600-\u06FF\u0750-\u077F]/;
  const devanagariRange = /[\u0900-\u097F]/;
  
  if (sinhalaRange.test(text)) return 'sinhala';
  if (tamilRange.test(text)) return 'tamil';
  if (arabicRange.test(text)) return 'arabic';
  if (devanagariRange.test(text)) return 'hindi';
  
  return 'english';
};

export const isRTLLanguage = (language: string): boolean => {
  return ['arabic'].includes(language);
};