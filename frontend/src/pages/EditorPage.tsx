import { useRef, useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { useEditorStore } from '../stores/editorStore';
import { useCanvasAutoSave, useContainerSize, useCanvasLayout } from '../hooks/useEditor';
import { useProjectInit } from '../hooks/useProjectInit';
import { useCanvasInteraction } from '../hooks/useCanvasInteraction';
import { usePinchZoom } from '../hooks/usePinchZoom';
import CanvasStage from '../components/canvas/CanvasStage';
import TopBar from '../components/layout/TopBar';
import Toolbar from '../components/layout/Toolbar';
import RightPanel from '../components/layout/RightPanel';
import MobileFloatingBar from '../components/layout/MobileFloatingBar';
import MobileSheet from '../components/layout/MobileSheet';
import ColorPicker from '../components/tools/ColorPicker';

export default function EditorPage() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const [mobileSheet, setMobileSheet] = useState<{ open: boolean; tab: 'properties' | 'layers' | 'palette' }>(
    { open: false, tab: 'properties' },
  );

  const { projectId, projectName, canvas, elements, activeTool, setActiveTool } = useEditorStore();
  const stageSize = useContainerSize(containerRef);
  const { displayScale, offsetX, offsetY } = useCanvasLayout(
    stageSize.width, stageSize.height, canvas.width, canvas.height, canvas.zoom,
  );

  useCanvasAutoSave(projectId);
  useProjectInit(id, (location.state as any)?.preset);
  usePinchZoom(containerRef);
  const handleStageClick = useCanvasInteraction(displayScale, offsetX, offsetY);

  return (
    <div className="h-full flex flex-col bg-[var(--qc-bg-canvas)] overflow-hidden">
      <TopBar projectName={projectName} onBack={() => navigate('/')} />

      <div className="flex-1 flex overflow-hidden">
        <div className="hidden md:flex">
          <Toolbar activeTool={activeTool} onToolChange={setActiveTool} />
        </div>

        <div ref={containerRef} className="flex-1 relative overflow-hidden bg-[#E8E8ED] pt-11 md:pt-0">
          <CanvasStage
            stageSize={stageSize}
            canvasWidth={canvas.width}
            canvasHeight={canvas.height}
            displayScale={displayScale}
            offsetX={offsetX}
            offsetY={offsetY}
            backgroundColor={canvas.backgroundColor}
            showGrid={canvas.showGrid}
            gridSize={canvas.gridSize}
            onClick={handleStageClick}
            onTap={handleStageClick}
          />

          {elements.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <p className="text-[var(--qc-text-dim)] text-sm hidden md:block">点击左侧工具开始创作</p>
              <p className="text-[var(--qc-text-dim)] text-sm md:hidden">点击底部工具开始创作</p>
            </div>
          )}
        </div>

        <div className="hidden md:flex">
          <RightPanel />
        </div>
      </div>

      <MobileFloatingBar onOpenSheet={(tab) => setMobileSheet({ open: true, tab })} />
      <MobileSheet
        open={mobileSheet.open}
        defaultTab={mobileSheet.tab}
        onClose={() => setMobileSheet({ open: false, tab: 'properties' })}
      />

      {activeTool === 'colorpick' && <ColorPicker onClose={() => setActiveTool('select')} />}
    </div>
  );
}
