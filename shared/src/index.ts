// @qingchen-vision/shared — 前后端共用类型

// ========== 设计元素 ==========

export type ElementType = 'text' | 'rect' | 'circle' | 'line' | 'image';

export interface DesignElement {
  id: string;
  type: ElementType;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  opacity: number;
  locked: boolean;
  visible: boolean;
  name: string;
  groupId?: string;
  // 文字属性
  text?: TextProps;
  // 形状属性
  shape?: ShapeProps;
  // 图片属性
  image?: ImageProps;
}

export interface TextProps {
  content: string;
  fontFamily: string;
  fontSize: number;
  color: string;
  lineHeight: number;
  align: 'left' | 'center' | 'right';
  letterSpacing?: number;
  bold?: boolean;
  italic?: boolean;
}

export interface ShapeProps {
  fill: string;
  stroke: string;
  strokeWidth: number;
  cornerRadius?: number;
  dash?: number[];
}

export interface ImageProps {
  src: string;
  cropX?: number;
  cropY?: number;
  cropWidth?: number;
  cropHeight?: number;
}

// ========== 画布配置 ==========

export type PresetSize = 'xhs-cover' | 'xhs-square' | 'moments' | 'weibo' | 'ecommerce' | 'custom';

export type ToolType = 'select' | 'text' | 'rect' | 'circle' | 'line' | 'colorpick' | 'hand';

export interface ColorValue {
  hex: string;
  rgb: string;
  hsl: string;
}

export interface CanvasConfig {
  width: number;
  height: number;
  preset?: PresetSize;
  backgroundColor: string;
  showGrid: boolean;
  gridSize: number;
  zoom: number;
}

// ========== 项目 DTO ==========

export interface ProjectDTO {
  id: string;
  name: string;
  canvasConfig: CanvasConfig;
  elements: DesignElement[];
  palette: string[];
  createdAt: string;
  updatedAt: string;
}

// ========== 通用 API 响应 ==========

export interface ApiResponse<T = unknown> {
  code: number;
  message: string;
  data: T;
}

export interface PaginationDTO {
  page: number;
  pageSize: number;
  total: number;
}
