export type QualityLevel = 'economic' | 'low' | 'medium' | 'high' | 'ultra';
export type QualityMode = QualityLevel | 'auto';

export interface GraphicsPreset {
  label: string;
  hardwareScale: number;
  shadows: boolean;
  waterReflections: boolean;
  fxaa: boolean;
  bloom: boolean;
}

export const graphicsPresets: Record<QualityLevel, GraphicsPreset> = {
  economic: { label: 'Econômico', hardwareScale: 1.45, shadows: false, waterReflections: false, fxaa: false, bloom: false },
  low: { label: 'Baixo', hardwareScale: 1.15, shadows: true, waterReflections: false, fxaa: true, bloom: false },
  medium: { label: 'Médio', hardwareScale: 1, shadows: true, waterReflections: true, fxaa: true, bloom: false },
  high: { label: 'Alto', hardwareScale: 0.9, shadows: true, waterReflections: true, fxaa: true, bloom: true },
  ultra: { label: 'Ultra', hardwareScale: 0.8, shadows: true, waterReflections: true, fxaa: true, bloom: true },
};

const order: QualityLevel[] = ['economic', 'low', 'medium', 'high', 'ultra'];

export function clampQuality(level: QualityLevel, minimum: QualityLevel, maximum: QualityLevel): QualityLevel {
  const index = order.indexOf(level);
  return order[Math.max(order.indexOf(minimum), Math.min(order.indexOf(maximum), index))];
}

export function stepQuality(level: QualityLevel, direction: -1 | 1, minimum: QualityLevel, maximum: QualityLevel): QualityLevel {
  const next = order[Math.max(0, Math.min(order.length - 1, order.indexOf(level) + direction))];
  return clampQuality(next, minimum, maximum);
}
