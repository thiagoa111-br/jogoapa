export type QualityLevel = 'economic' | 'low' | 'medium' | 'high' | 'ultra';
export type QualityMode = QualityLevel | 'auto';

export interface GraphicsPreset {
  label: string;
  hardwareScale: number;
  shadows: boolean;
  shadowBlur: number;
  waterReflections: boolean;
  waterWind: number;
  waveHeight: number;
  bumpHeight: number;
  vegetationTrees: number;
  vegetationShrubs: number;
  fogDensity: number;
  environmentIntensity: number;
  fxaa: boolean;
  bloom: boolean;
}

export const graphicsPresets: Record<QualityLevel, GraphicsPreset> = {
  economic: { label: 'Econômico', hardwareScale: 1.45, shadows: false, shadowBlur: 0, waterReflections: false, waterWind: 0.32, waveHeight: 0.022, bumpHeight: 0.07, vegetationTrees: 6, vegetationShrubs: 8, fogDensity: 0.0011, environmentIntensity: 0, fxaa: false, bloom: false },
  low: { label: 'Baixo', hardwareScale: 1.15, shadows: true, shadowBlur: 8, waterReflections: false, waterWind: 0.5, waveHeight: 0.032, bumpHeight: 0.09, vegetationTrees: 10, vegetationShrubs: 14, fogDensity: 0.0009, environmentIntensity: 0.14, fxaa: true, bloom: false },
  medium: { label: 'Médio', hardwareScale: 1, shadows: true, shadowBlur: 14, waterReflections: true, waterWind: 0.68, waveHeight: 0.045, bumpHeight: 0.11, vegetationTrees: 16, vegetationShrubs: 24, fogDensity: 0.0007, environmentIntensity: 0.42, fxaa: true, bloom: false },
  high: { label: 'Alto', hardwareScale: 0.9, shadows: true, shadowBlur: 20, waterReflections: true, waterWind: 0.9, waveHeight: 0.06, bumpHeight: 0.15, vegetationTrees: 24, vegetationShrubs: 36, fogDensity: 0.00055, environmentIntensity: 0.55, fxaa: true, bloom: true },
  ultra: { label: 'Ultra', hardwareScale: 0.8, shadows: true, shadowBlur: 28, waterReflections: true, waterWind: 1.05, waveHeight: 0.075, bumpHeight: 0.19, vegetationTrees: 36, vegetationShrubs: 57, fogDensity: 0.0004, environmentIntensity: 0.65, fxaa: true, bloom: true },
};

const order: QualityLevel[] = ['economic', 'low', 'medium', 'high', 'ultra'];

export function recommendedQuality(isLowPowerDevice: boolean): QualityLevel {
  return isLowPowerDevice ? 'medium' : 'high';
}

export function clampQuality(level: QualityLevel, minimum: QualityLevel, maximum: QualityLevel): QualityLevel {
  const index = order.indexOf(level);
  return order[Math.max(order.indexOf(minimum), Math.min(order.indexOf(maximum), index))];
}

export function stepQuality(level: QualityLevel, direction: -1 | 1, minimum: QualityLevel, maximum: QualityLevel): QualityLevel {
  const next = order[Math.max(0, Math.min(order.length - 1, order.indexOf(level) + direction))];
  return clampQuality(next, minimum, maximum);
}
