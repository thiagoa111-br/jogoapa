import test from 'node:test';
import assert from 'node:assert/strict';
import { clampQuality, graphicsPresets, recommendedQuality, stepQuality, type QualityLevel } from '../src/game3d/graphics.ts';

test('presets define five ordered levels with progressively greater render detail', () => {
  const levels: QualityLevel[] = ['economic', 'low', 'medium', 'high', 'ultra'];
  assert.equal(levels.length, 5);
  assert.ok(levels.every((level) => graphicsPresets[level].hardwareScale > 0));
  assert.deepEqual(levels.map((level) => graphicsPresets[level].hardwareScale), [1.45, 1.15, 1, 0.9, 0.8]);
  assert.equal(graphicsPresets.economic.shadows, false);
  assert.equal(graphicsPresets.economic.waterReflections, false);
  assert.equal(graphicsPresets.medium.waterReflections, true);
  assert.equal(graphicsPresets.ultra.bloom, true);
  assert.deepEqual(levels.map((level) => graphicsPresets[level].vegetationTrees), [6, 10, 16, 24, 36]);
  assert.deepEqual(levels.map((level) => graphicsPresets[level].vegetationShrubs), [8, 14, 24, 36, 57]);
  assert.ok(levels.every((level) => graphicsPresets[level].waterWind > 0));
  assert.equal(graphicsPresets.economic.environmentIntensity, 0);
  assert.ok(graphicsPresets.ultra.environmentIntensity > graphicsPresets.high.environmentIntensity);
});

test('quality adaptation respects device limits and cannot step beyond either endpoint', () => {
  assert.equal(clampQuality('ultra', 'economic', 'medium'), 'medium');
  assert.equal(clampQuality('economic', 'low', 'ultra'), 'low');
  assert.equal(stepQuality('medium', 1, 'economic', 'medium'), 'medium');
  assert.equal(stepQuality('low', -1, 'low', 'ultra'), 'low');
  assert.equal(stepQuality('medium', -1, 'economic', 'ultra'), 'low');
});

test('new players start with visible detail without making the economy profile the default', () => {
  assert.equal(recommendedQuality(false), 'high');
  assert.equal(recommendedQuality(true), 'medium');
});
