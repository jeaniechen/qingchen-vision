import { create } from 'zustand';
import type { DesignElement, ToolType } from '../types/element';
import type { CanvasConfig, Command } from '../types/canvas';
import { DEFAULT_CANVAS } from '../types/canvas';
import { DEFAULT_PALETTE } from '../config/presets';

interface EditorState {
  projectId: string;
  projectName: string;
  canvas: CanvasConfig;
  elements: DesignElement[];
  selectedId: string | null;
  activeTool: ToolType;
  palette: string[];

  // History state
  undoStack: Command[];
  redoStack: Command[];

  // Actions
  setProject: (id: string, name: string) => void;
  setSelected: (id: string | null) => void;
  setActiveTool: (tool: ToolType) => void;
  addElement: (el: DesignElement) => void;
  updateElement: (id: string, props: Partial<DesignElement>) => void;
  removeElement: (id: string) => void;
  moveLayer: (id: string, direction: 'up' | 'down') => void;
  setCanvas: (config: Partial<CanvasConfig>) => void;
  addPaletteColor: (hex: string) => void;
  removePaletteColor: (hex: string) => void;
  selectElementAt: (x: number, y: number) => DesignElement | null;
  toJSON: () => { canvas: CanvasConfig; elements: DesignElement[]; palette: string[]; name: string };
  undo: () => void;
  redo: () => void;
}

export const useEditorStore = create<EditorState>((set, get) => {
  function pushCommand(cmd: Command) {
    set((s) => ({
      undoStack: [...s.undoStack.slice(-49), cmd],
      redoStack: [],
    }));
  }

  return {
  projectId: '',
  projectName: '未命名项目',
  canvas: { ...DEFAULT_CANVAS },
  elements: [],
  selectedId: null,
  activeTool: 'select',
  palette: DEFAULT_PALETTE,
  undoStack: [],
  redoStack: [],

  setProject: (id, name) => set({ projectId: id, projectName: name }),

  setSelected: (id) => set({ selectedId: id }),

  setActiveTool: (tool) => set({ activeTool: tool, selectedId: null }),

  addElement: (el) => {
    pushCommand({
      label: `添加${el.type}`,
      execute: () => set((s) => ({ elements: [...s.elements, el] })),
      undo: () => set((s) => ({ elements: s.elements.filter((e) => e.id !== el.id) })),
    });
    set((s) => ({ elements: [...s.elements, el] }));
  },

  updateElement: (id, props) => {
    const prev = get().elements.find((e) => e.id === id);
    if (!prev) return;
    const next = { ...prev, ...props };
    pushCommand({
      label: '修改元素',
      execute: () => set((s) => ({ elements: s.elements.map((e) => (e.id === id ? next : e)) })),
      undo: () => set((s) => ({ elements: s.elements.map((e) => (e.id === id ? prev : e)) })),
    });
    set((s) => ({
      elements: s.elements.map((e) => (e.id === id ? next : e)),
    }));
  },

  removeElement: (id) => {
    const el = get().elements.find((e) => e.id === id);
    if (!el) return;
    pushCommand({
      label: '删除元素',
      execute: () => set((s) => ({ elements: s.elements.filter((e) => e.id !== id) })),
      undo: () => set((s) => ({ elements: [...s.elements, el] })),
    });
    set((s) => ({
      elements: s.elements.filter((e) => e.id !== id),
      selectedId: s.selectedId === id ? null : s.selectedId,
    }));
  },

  moveLayer: (id, direction) => {
    const prevElements = get().elements;
    const elements = [...prevElements];
    const idx = elements.findIndex((e) => e.id === id);
    if (idx === -1) return;
    const newIdx = direction === 'up' ? idx + 1 : idx - 1;
    if (newIdx < 0 || newIdx >= elements.length) return;
    [elements[idx], elements[newIdx]] = [elements[newIdx], elements[idx]];
    pushCommand({
      label: '移动图层',
      execute: () => set({ elements }),
      undo: () => set({ elements: prevElements }),
    });
    set({ elements });
  },

  setCanvas: (config) => {
    set((s) => ({ canvas: { ...s.canvas, ...config } }));
  },

  addPaletteColor: (hex) => {
    set((s) => {
      if (s.palette.includes(hex)) return {};
      return { palette: [...s.palette, hex] };
    });
  },

  removePaletteColor: (hex) => {
    set((s) => ({ palette: s.palette.filter((c) => c !== hex) }));
  },

  selectElementAt: (x, y) => {
    const { elements } = get();
    for (let i = elements.length - 1; i >= 0; i--) {
      const el = elements[i];
      if (!el.visible || el.locked) continue;
      if (x >= el.x && x <= el.x + el.width && y >= el.y && y <= el.y + el.height) {
        return el;
      }
    }
    return null;
  },

  toJSON: () => {
    const { canvas, elements, palette, projectName } = get();
    return { canvas, elements, palette, name: projectName };
  },

  undo: () => {
    const { undoStack } = get();
    if (undoStack.length === 0) return;
    const cmd = undoStack[undoStack.length - 1];
    cmd.undo();
    set((s) => ({
      undoStack: s.undoStack.slice(0, -1),
      redoStack: [...s.redoStack, cmd],
    }));
  },

  redo: () => {
    const { redoStack } = get();
    if (redoStack.length === 0) return;
    const cmd = redoStack[redoStack.length - 1];
    cmd.execute();
    set((s) => ({
      redoStack: s.redoStack.slice(0, -1),
      undoStack: [...s.undoStack, cmd],
    }));
  },
}});
