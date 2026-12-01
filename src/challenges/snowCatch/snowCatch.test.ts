import { createRandom } from '../../core/random.ts';
import { SNOW_CATCH_LEVEL } from './snowCatchLevel.ts';
import { fallProgress, planFlakes, swayedX } from './snowCatchLogic.ts';

describe('snow catch', () => {
  it('lets every flake land before the time is up, so the target is reachable', () => {
    for (let seed = 1; seed <= 50; seed += 1) {
      const flakes = planFlakes(SNOW_CATCH_LEVEL, createRandom(seed));
      expect(flakes).toHaveLength(SNOW_CATCH_LEVEL.flakeCount);
      flakes.forEach((flake) => {
        expect(flake.spawnAt).toBeGreaterThanOrEqual(0);
        expect(flake.spawnAt + flake.fallMs).toBeLessThanOrEqual(SNOW_CATCH_LEVEL.durationMs);
      });
    }
    expect(SNOW_CATCH_LEVEL.target).toBeLessThan(SNOW_CATCH_LEVEL.flakeCount);
  });

  it('keeps flakes inside the field and falls faster towards the end', () => {
    const flakes = planFlakes(SNOW_CATCH_LEVEL, createRandom(7));
    flakes.forEach((flake) => {
      expect(swayedX(flake, 0.25)).toBeGreaterThan(0);
      expect(swayedX(flake, 0.25)).toBeLessThan(1);
    });
    expect(flakes[0]?.fallMs).toBeGreaterThan(flakes[flakes.length - 1]?.fallMs ?? 0);
  });

  it('knows when a flake is in the air', () => {
    const flake = { id: 0, x: 0.5, spawnAt: 1000, fallMs: 2000, scale: 1, sway: 0 };
    expect(fallProgress(flake, 500)).toBeNull();
    expect(fallProgress(flake, 2000)).toBe(0.5);
    expect(fallProgress(flake, 3000)).toBeNull();
  });
});
