import type { CanvasConfig as SharedCanvasConfig } from '@qingchen-vision/shared';

export interface Command {
  label: string;
  execute: () => void;
  undo: () => void;
}

export type CanvasConfig = SharedCanvasConfig;

export const DEFAULT_CANVAS: CanvasConfig = {
  width: 1080,
  height: 1920,
  preset: 'xhs-cover',
  backgroundColor: '#ffffff',
  showGrid: true,
  gridSize: 16,
  zoom: 1,
};
