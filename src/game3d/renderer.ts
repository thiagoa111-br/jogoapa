import { Engine } from '@babylonjs/core/Engines/engine.js';
import type { AbstractEngine } from '@babylonjs/core/Engines/abstractEngine.js';

export type RendererBackend = 'WebGPU' | 'WebGL 2';

export async function createRenderer(canvas: HTMLCanvasElement): Promise<{ engine: AbstractEngine; backend: RendererBackend }> {
  const requestedBackend = typeof location === 'undefined' ? 'auto' : new URLSearchParams(location.search).get('renderer');
  if (requestedBackend !== 'webgl' && typeof navigator !== 'undefined' && 'gpu' in navigator) {
    let webgpu: import('@babylonjs/core/Engines/webgpuEngine.js').WebGPUEngine | undefined;
    try {
      const { WebGPUEngine } = await import('@babylonjs/core/Engines/webgpuEngine.js');
      webgpu = new WebGPUEngine(canvas, {
        antialias: true,
        powerPreference: 'high-performance',
        adaptToDeviceRatio: true,
      });
      await webgpu.initAsync();
      return { engine: webgpu, backend: 'WebGPU' };
    } catch (error) {
      webgpu?.dispose();
      console.info('WebGPU indisponível para esta execução; usando WebGL 2.', error);
    }
  }

  return {
    engine: new Engine(canvas, true, {
      preserveDrawingBuffer: false,
      stencil: true,
      antialias: true,
      powerPreference: 'high-performance',
    }, true),
    backend: 'WebGL 2',
  };
}
