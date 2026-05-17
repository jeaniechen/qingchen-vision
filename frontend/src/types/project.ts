import type { DesignElement } from './element';
import type { CanvasConfig } from './canvas';
import { DEFAULT_PALETTE } from '../config/presets';

export interface Project {
  id: string;
  name: string;
  canvas: CanvasConfig;
  elements: DesignElement[];
  palette: string[];
  createdAt: number;
  updatedAt: number;
}

export function createProject(id: string, name: string, canvas: CanvasConfig): Project {
  const now = Date.now();
  return {
    id,
    name,
    canvas,
    elements: [],
    palette: [...DEFAULT_PALETTE],
    createdAt: now,
    updatedAt: now,
  };
}
