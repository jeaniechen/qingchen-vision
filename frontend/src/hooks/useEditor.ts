import { useEffect, useRef, useState } from 'react';

export function useCanvasAutoSave(projectId: string, intervalMs = 2000) {
  const timerRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  useEffect(() => {
    if (!projectId) return;
    timerRef.current = setInterval(async () => {
      const { loadProjects, saveProjects } = await import('../utils/storage');
      const { useEditorStore } = await import('../stores/editorStore');
      const data = useEditorStore.getState().toJSON();
      const projects = loadProjects();
      const idx = projects.findIndex((p) => p.id === projectId);
      const updated = {
        id: projectId,
        ...data,
        updatedAt: Date.now(),
        createdAt: idx >= 0 ? projects[idx].createdAt : Date.now(),
      } as any;
      if (idx >= 0) projects[idx] = updated;
      else projects.push(updated);
      saveProjects(projects);
    }, intervalMs);
    return () => clearInterval(timerRef.current);
  }, [projectId, intervalMs]);
}

export function useContainerSize(ref: React.RefObject<HTMLElement | null>) {
  const [size, setSize] = useState({ width: 800, height: 600 });

  useEffect(() => {
    const update = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      setSize({ width: rect.width, height: rect.height });
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [ref]);

  return size;
}

export function useCanvasLayout(stageWidth: number, stageHeight: number, canvasWidth: number, canvasHeight: number, zoom: number) {
  const displayScale = Math.min(stageWidth / canvasWidth, stageHeight / canvasHeight, 1) * zoom;
  const offsetX = (stageWidth - canvasWidth * displayScale) / 2;
  const offsetY = (stageHeight - canvasHeight * displayScale) / 2;
  return { displayScale, offsetX, offsetY };
}
