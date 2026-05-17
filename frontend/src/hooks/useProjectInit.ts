import { useEffect } from 'react';
import type { PresetSize } from '@qingchen-vision/shared';
import { useEditorStore } from '../stores/editorStore';
import { CANVAS_PRESETS } from '../config/presets';
import { loadProjects } from '../utils/storage';
import { createProject } from '../types/project';
import { DEFAULT_CANVAS } from '../types/canvas';

export function useProjectInit(id: string | undefined, presetFromLocation: string | undefined) {
  const { setProject } = useEditorStore();

  useEffect(() => {
    if (!id) return;
    const existing = loadProjects().find((p) => p.id === id);
    if (existing) {
      setProject(existing.id, existing.name);
      useEditorStore.setState({
        canvas: existing.canvas,
        elements: existing.elements,
        palette: existing.palette,
      });
    } else {
      const presetKey = presetFromLocation || 'xhs-cover';
      const preset = CANVAS_PRESETS[presetKey];
      const newProj = createProject(id, '未命名项目', {
        ...DEFAULT_CANVAS,
        width: preset.width,
        height: preset.height,
        preset: presetKey as PresetSize,
      });
      setProject(newProj.id, newProj.name);
      useEditorStore.setState({
        canvas: newProj.canvas,
        elements: [],
        palette: newProj.palette,
      });
    }
  }, [id]);
}
