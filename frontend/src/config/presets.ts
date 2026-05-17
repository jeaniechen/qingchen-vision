export interface Preset {
  width: number;
  height: number;
  label: string;
  ratio: string;
  icon: string;
}

export const CANVAS_PRESETS: Record<string, Preset> = {
  'xhs-cover':   { width: 1080, height: 1920, label: '小红书封面', ratio: '3:4', icon: '📱' },
  'xhs-square':  { width: 1080, height: 1080, label: '小红书方形', ratio: '1:1', icon: '⬜' },
  'moments':     { width: 1080, height: 1080, label: '朋友圈九宫格', ratio: '1:1', icon: '🟩' },
  'weibo':       { width: 1200, height: 900,  label: '微博配图', ratio: '4:3', icon: '📢' },
  'ecommerce':   { width: 800,  height: 800,  label: '电商主图', ratio: '1:1', icon: '🛒' },
  'custom':      { width: 1080, height: 1920, label: '自定义', ratio: '-', icon: '✏️' },
};

export const GRID_SIZES = [8, 16, 32, 64];

export const EXPORT_SCALES = [
  { label: '1x', scale: 1 },
  { label: '2x', scale: 2 },
  { label: '3x', scale: 3 },
];

export const FONT_FAMILIES = [
  'PingFang SC',
  'Noto Sans SC',
  'Songti SC',
  'KaiTi SC',
  'Heiti SC',
  'Arial',
  'Helvetica',
];

export const FONT_SIZES = [12, 14, 16, 18, 20, 24, 28, 32, 36, 48, 64, 72, 96];

export const DEFAULT_PALETTE = ['#FF5E3A', '#0066FF', '#34C759', '#FF9500', '#AF52DE', '#FF2D55', '#5AC8FA', '#FFD60A', '#8E8E93'];
