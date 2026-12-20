import test from 'node:test';
import assert from 'node:assert/strict';
import { coastalElevation } from '../src/game3d/coastal-terrain.ts';

test('illustrative terrain field is deterministic, bounded, and has coast-to-inland relief', () => {
  const first = coastalElevation(-42, 94);
  assert.equal(first, coastalElevation(-42, 94));
  assert.ok(first > 1.2, `northern illustrative hill should rise above the trail, got ${first}`);
  assert.ok(coastalElevation(74, 20) < 0, 'the shoreline should descend toward the sea');
  assert.ok(coastalElevation(34, -82) > coastalElevation(34, -58), 'the southern dune belt should have raised relief');
  for (const [x, z] of [[-95, -130], [0, 0], [95, 130], [225, -250]]) {
    const elevation = coastalElevation(x, z);
    assert.ok(Number.isFinite(elevation) && elevation >= -0.36 && elevation <= 4.2);
  }
});
