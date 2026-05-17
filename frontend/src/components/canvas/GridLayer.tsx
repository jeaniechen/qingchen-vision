import { Layer, Line } from 'react-konva';
import { useMemo } from 'react';

interface GridLayerProps {
  offsetX: number;
  offsetY: number;
  canvasWidth: number;
  canvasHeight: number;
  gridSize: number;
  scale: number;
}

export default function GridLayer({ offsetX, offsetY, canvasWidth, canvasHeight, gridSize, scale }: GridLayerProps) {
  const lines = useMemo(() => {
    const result: number[][] = [];
    const endY = offsetY + canvasHeight * scale;
    const endX = offsetX + canvasWidth * scale;

    for (let x = 0; x <= canvasWidth; x += gridSize) {
      const px = offsetX + x * scale;
      result.push([px, offsetY, px, endY]);
    }
    for (let y = 0; y <= canvasHeight; y += gridSize) {
      const py = offsetY + y * scale;
      result.push([offsetX, py, endX, py]);
    }
    return result;
  }, [offsetX, offsetY, canvasWidth, canvasHeight, gridSize, scale]);

  return (
    <Layer listening={false}>
      {lines.map((points, i) => (
        <Line
          key={i}
          points={points}
          stroke="rgba(0,0,0,0.06)"
          strokeWidth={0.5}
          listening={false}
        />
      ))}
    </Layer>
  );
}
