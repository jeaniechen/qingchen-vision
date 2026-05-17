import { useRef } from 'react';
import { Stage, Layer, Rect, Transformer } from 'react-konva';
import { useEditorStore } from '../../stores/editorStore';
import GridLayer from './GridLayer';

interface CanvasStageProps {
  stageSize: { width: number; height: number };
  canvasWidth: number;
  canvasHeight: number;
  displayScale: number;
  offsetX: number;
  offsetY: number;
  backgroundColor: string;
  showGrid: boolean;
  gridSize: number;
  onClick: (e: any) => void;
  onTap: (e: any) => void;
}

export default function CanvasStage({
  stageSize, canvasWidth, canvasHeight,
  displayScale, offsetX, offsetY,
  backgroundColor, showGrid, gridSize,
  onClick, onTap,
}: CanvasStageProps) {
  const stageRef = useRef<any>(null);
  const { elements, selectedId, activeTool, updateElement, setSelected } = useEditorStore();

  return (
    <Stage
      ref={stageRef}
      width={stageSize.width}
      height={stageSize.height}
      onClick={onClick}
      onTap={onTap}
    >
      {/* 背景 */}
      <Layer>
        <Rect
          x={offsetX}
          y={offsetY}
          width={canvasWidth * displayScale}
          height={canvasHeight * displayScale}
          fill={backgroundColor}
          shadowColor="rgba(0,0,0,0.08)"
          shadowBlur={12}
          shadowOffset={{ x: 0, y: 2 }}
        />
      </Layer>

      {/* 网格 */}
      {showGrid && (
        <GridLayer
          offsetX={offsetX}
          offsetY={offsetY}
          canvasWidth={canvasWidth}
          canvasHeight={canvasHeight}
          gridSize={gridSize}
          scale={displayScale}
        />
      )}

      {/* 元素 */}
      <Layer>
        {elements
          .filter((el) => el.visible)
          .map((el) => (
            <Rect
              key={el.id}
              id={el.id}
              x={offsetX + el.x * displayScale}
              y={offsetY + el.y * displayScale}
              width={el.width * displayScale}
              height={el.height * displayScale}
              fill={el.type === 'rect' || el.type === 'circle' ? (el.shape?.fill || '#ccc') : el.type === 'text' ? 'transparent' : '#eee'}
              stroke={el.type !== 'text' ? '#D1D1D6' : 'transparent'}
              strokeWidth={1}
              rotation={el.rotation}
              opacity={el.opacity}
              draggable={activeTool === 'select' && !el.locked}
              onClick={() => { if (activeTool === 'select') setSelected(el.id); }}
              onTap={() => { if (activeTool === 'select') setSelected(el.id); }}
              onDragEnd={(e: any) => {
                updateElement(el.id, {
                  x: (e.target.x() - offsetX) / displayScale,
                  y: (e.target.y() - offsetY) / displayScale,
                });
              }}
              onTransformEnd={(e: any) => {
                const node = e.target;
                updateElement(el.id, {
                  x: (node.x() - offsetX) / displayScale,
                  y: (node.y() - offsetY) / displayScale,
                  width: node.width() / displayScale,
                  height: node.height() / displayScale,
                  rotation: node.rotation(),
                });
              }}
            />
          ))}
        {selectedId && (
          <Transformer
            boundBoxFunc={(oldBox, newBox) => {
              if (newBox.width < 10 || newBox.height < 10) return oldBox;
              return newBox;
            }}
          />
        )}
      </Layer>
    </Stage>
  );
}
