import { colord } from 'colord';
import type { ColorValue } from '../types/element';

export function rgbaToColorValue(r: number, g: number, b: number, a: number): ColorValue {
  const c = colord({ r, g, b, a: a / 255 });
  return {
    hex: c.toHex(),
    rgb: c.toRgbString(),
    hsl: c.toHslString(),
  };
}

export function isValidHex(hex: string): boolean {
  return colord(hex).isValid();
}

export function hexToRgb(hex: string): string {
  return colord(hex).toRgbString();
}

export function hexToHsl(hex: string): string {
  return colord(hex).toHslString();
}

export function colorToHex(color: string): string {
  return colord(color).toHex();
}
