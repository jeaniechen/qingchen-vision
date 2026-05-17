import { useCallback } from 'react';
import { useEditorStore } from '../stores/editorStore';
import type { DesignElement } from '@qingchen-vision/shared';

export function useCanvasInteraction(
  displayScale: number,
  offsetX: number,
  offsetY: number,
) {
  const { activeTool, setSelected, addElement, setActiveTool } = useEditorStore();

  const handleStageClick = useCallback((e: any) => {
    const clickedOnStage = e.target === e.target.getStage();

    if (activeTool === 'select') {
      if (clickedOnStage) setSelected(null);
      return;
    }

    const stage = e.target.getStage();
    const pos = stage.getPointerPosition();
    const x = (pos.x - offsetX) / displayScale;
    const y = (pos.y - offsetY) / displayScale;

    if (activeTool === 'text') {
      const el: DesignElement = {
        id: Date.now().toString(36),
        type: 'text',
        x, y,
        width: 200, height: 40,
        rotation: 0, opacity: 1,
        locked: false, visible: true,
        name: '文字',
        text: {
          content: '点击编辑文字',
          fontFamily: 'PingFang SC',
          fontSize: 24,
          color: '#333333',
          lineHeight: 1.5,
          align: 'left',
        },
      };
      addElement(el);
      setSelected(el.id);
      setActiveTool('select');
    } else if (activeTool === 'rect' || activeTool === 'circle' || activeTool === 'line') {
      const type = activeTool as 'rect' | 'circle' | 'line';
      const isLine = type === 'line';
      const el: DesignElement = {
        id: Date.now().toString(36),
        type,
        x, y,
        width: isLine ? 200 : 150,
        height: isLine ? 2 : 150,
        rotation: 0, opacity: 1,
        locked: false, visible: true,
        name: type === 'rect' ? '矩形' : type === 'circle' ? '圆形' : '线条',
        shape: {
          fill: isLine ? 'transparent' : '#FF5E3A',
          stroke: '#FF5E3A',
          strokeWidth: 2,
          cornerRadius: type === 'rect' ? 0 : undefined,
        },
      };
      addElement(el);
      setSelected(el.id);
      setActiveTool('select');
    }
  }, [activeTool, displayScale, offsetX, offsetY]);

  return handleStageClick;
}
